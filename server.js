import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const dbPath = join(root, "data", "rooms.json");
let rooms = await loadRooms();

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8"
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://localhost:${port}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }

    const requested = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = normalize(join(root, requested));

    if (!filePath.startsWith(root)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    const body = await readFile(filePath);
    res.writeHead(200, { "Content-Type": types[extname(filePath)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}).listen(port, () => {
  console.log(`Pax Historia running at http://localhost:${port}`);
});

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true, rooms: Object.keys(rooms).length });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/rooms") {
    const body = await readJson(req);
    const code = makeCode();
    const hostId = crypto.randomUUID();
    rooms[code] = {
      code,
      hostId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      world: body.world || null,
      players: [{
        id: hostId,
        name: body.hostName || "Host",
        nationId: body.nationId || body.world?.playerId || "",
        host: true,
        ready: false
      }],
      orders: []
    };
    await saveRooms();
    sendJson(res, 201, { code, playerId: hostId, room: publicRoom(rooms[code]) });
    return;
  }

  const match = url.pathname.match(/^\/api\/rooms\/([A-Z0-9]{5,8})(?:\/(join|orders|world))?$/);
  if (!match) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  const code = match[1];
  const action = match[2] || "view";
  const room = rooms[code];
  if (!room) {
    sendJson(res, 404, { error: "Room not found" });
    return;
  }

  if (req.method === "GET" && action === "view") {
    sendJson(res, 200, { room: publicRoom(room) });
    return;
  }

  if (req.method === "POST" && action === "join") {
    const body = await readJson(req);
    const playerId = crypto.randomUUID();
    room.players.push({
      id: playerId,
      name: body.name || "Player",
      nationId: body.nationId || "",
      host: false,
      ready: false
    });
    room.updatedAt = new Date().toISOString();
    await saveRooms();
    sendJson(res, 200, { playerId, room: publicRoom(room) });
    return;
  }

  if (req.method === "POST" && action === "orders") {
    const body = await readJson(req);
    const player = room.players.find((item) => item.id === body.playerId);
    if (!player) {
      sendJson(res, 403, { error: "Unknown player" });
      return;
    }
    player.ready = true;
    player.nationId = body.nationId || player.nationId;
    room.orders = room.orders.filter((item) => item.playerId !== player.id);
    room.orders.push({
      playerId: player.id,
      playerName: player.name,
      nationId: player.nationId,
      order: body.order || "",
      timeJumpId: body.timeJumpId || "month",
      submittedAt: new Date().toISOString()
    });
    room.updatedAt = new Date().toISOString();
    await saveRooms();
    sendJson(res, 200, { room: publicRoom(room) });
    return;
  }

  if (req.method === "POST" && action === "world") {
    const body = await readJson(req);
    if (body.playerId !== room.hostId) {
      sendJson(res, 403, { error: "Only the host can publish world state" });
      return;
    }
    room.world = body.world || room.world;
    room.orders = [];
    room.players = room.players.map((player) => ({ ...player, ready: false }));
    room.updatedAt = new Date().toISOString();
    await saveRooms();
    sendJson(res, 200, { room: publicRoom(room) });
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(body));
}

function publicRoom(room) {
  return {
    code: room.code,
    createdAt: room.createdAt,
    updatedAt: room.updatedAt,
    world: room.world,
    players: room.players,
    orders: room.orders
  };
}

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  do {
    code = "";
    for (let i = 0; i < 6; i += 1) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  } while (rooms[code]);
  return code;
}

async function loadRooms() {
  try {
    return JSON.parse(await readFile(dbPath, "utf8"));
  } catch {
    return {};
  }
}

async function saveRooms() {
  await mkdir(dirname(dbPath), { recursive: true });
  await writeFile(dbPath, JSON.stringify(rooms, null, 2));
}

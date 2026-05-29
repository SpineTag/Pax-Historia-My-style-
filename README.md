# Pax Historia

A complete browser-playable geopolitical strategy sandbox.

## Run

```powershell
npm.cmd start
```

Then open `http://localhost:4173`.

The game autosaves to `localStorage`. Use the save controls in the top bar for manual save, load, export, import, or wiping a run.

## Online Multiplayer

The app now includes a small room-code backend:

- `POST /api/rooms` creates a room.
- `GET /api/rooms/:code` loads a room.
- `POST /api/rooms/:code/join` joins a room.
- `POST /api/rooms/:code/orders` submits a player's order.
- `POST /api/rooms/:code/world` lets the host publish the updated world.

To let friends access it online, deploy this folder to a Node host such as Render, Railway, Fly.io, or a VPS.

Recommended first setup:

1. Push this project to GitHub.
2. Create a new Web Service on Render or Railway.
3. Use `npm start` as the start command.
4. After deployment, open the public URL.
5. Start a scenario, go to Multiplayer, create an online room, and send the generated link to friends.

The current multiplayer model is asynchronous: each player submits an order, the host simulates the turn, then publishes the new world state.

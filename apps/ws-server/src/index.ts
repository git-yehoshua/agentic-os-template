import { WebSocketServer } from "ws";

const rawPort = process.env.WS_SERVER_PORT ?? "4000";
const port = Number.parseInt(rawPort, 10);

if (Number.isNaN(port)) {
  throw new Error("WS_SERVER_PORT must be numeric when provided.");
}

const server = new WebSocketServer({ port });

server.on("listening", () => {
  console.info(`[ws-server] listening on ws://localhost:${port}`);
});

server.on("connection", (socket) => {
  console.info("[ws-server] client connected");

  socket.on("message", () => {
    // TODO_DECISION_003 and TODO_DECISION_006:
    // WebSocket wire contracts and workflow event behavior are intentionally unresolved.
  });

  socket.on("close", () => {
    console.info("[ws-server] client disconnected");
  });
});

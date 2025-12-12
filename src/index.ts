import http from "node:http";
// import { notes } from "./notes.js";
const notes = [
  { id: 1, content: "Hacer la cama" },
  { id: 2, content: "Lavar los platos" },
  { id: 3, content: "Estudiar JavaScript" },
  { id: 4, content: "Hacer las compras" },
  { id: 5, content: "Limpiar mi habitación" },
  { id: 6, content: "Almorzar a tiempo" },
];

const requestListener: http.RequestListener = (req, res) => {
  const url = req.url || "/";

  // "/"
  if (url === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    return res.end("Bienvenido a Notas");
  }
  // res.end("Hola Codeable");

  // "/notes"
  if (url === "/notes") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(notes));
  }

  // "/notes/:id"
  if (url.startsWith("/notes/")) {
    const parts = url.split("/"); // ["", "notes", "4"]
    const id = Number(parts[2]);

    const note = notes.find((n) => n.id === id);

    if (!note) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Not found" }));
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(note));
  }

  // cualquier otra ruta
  res.writeHead(404, { "Content-Type": "text/plain" });
  return res.end("Ruta no encontrada");
};

const server = http.createServer(requestListener);
server.listen(5500);
console.log("Node.js + TypeScript");

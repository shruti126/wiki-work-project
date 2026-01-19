let io;

const initSocket = (server) => {
  io = require("socket.io")(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    socket.on("join-document", (docId) => {
      socket.join(docId);
    });
  });
};

const getIO = () => io;

export default { initSocket, getIO };

let users = {}; 

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    
    socket.on("register", (userId) => {
      users[userId] = socket.id;
    });

    
    socket.on("send_message", (data) => {
      io.emit("receive_message", data);
    });

    
    socket.on("send_notification", ({ userId, message }) => {
      const targetSocket = users[userId];
      if (targetSocket) {
        io.to(targetSocket).emit("receive_notification", message);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};
// pages/api/chat.js
import { Server } from "socket.io";
import Message from "../../models/Message";  // Message model for MongoDB

export const config = {
  api: {
    bodyParser: false,
  },
};

let io;

const handler = (req, res) => {
  if (req.method === "GET") {
    res.status(200).json({ message: "Socket.io chat route" });
  }
};

handler.io = (server) => {
  io = new Server(server);
  io.on("connection", (socket) => {
    console.log("A user connected");

    // Handle sending messages
    socket.on("send_direct_message", async (messageData) => {
      const { sender, receiver, content } = messageData;

      // Store the message in MongoDB
      const newMessage = new Message({
        sender,
        receiver,
        content,
        timestamp: new Date(),
      });

      await newMessage.save();

      // Emit the message to the receiver
      socket.to(receiver).emit("receive_message", messageData);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};

export default handler;
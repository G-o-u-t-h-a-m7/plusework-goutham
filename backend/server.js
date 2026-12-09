import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import {createServer} from "node:http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT;

const httpServer = createServer(app);


const io = new Server(httpServer, {
    cors: {origin:process.env.CLIENT_URL || "http://localhost:5173",credentials: true}
});

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("New User connected:", socket.id);
    socket.on("disconnect", () => {
        console.log("User is Disconnected");});
});


const startServer = async () => {
    try {
        await connectDB();

        httpServer.listen(PORT, "0.0.0.0",() => {
            console.log(`Server running on port ${PORT}`);
        });

        httpServer.on("error", (error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

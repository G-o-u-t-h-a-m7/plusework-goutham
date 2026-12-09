import {io} from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_API_URL || "http://localhost:5000", {withCredentials: true,autoConnect:false});

socket.on("connect", () => {
    console.log("Connected to server with id:", socket.id);
});

socket.on("connect_error", (error) => {
    console.log("Connection error:", error.message);
});

export default socket;

import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      return next(new Error("Authentication is not configured"));
    }

    const cookieHeader = socket.handshake.headers.cookie || "";
    const token = cookieHeader
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("token="))
      ?.slice("token=".length);

    if (!token) {
      return next(new Error("Authentication error"));
    }

    const decoded = jwt.verify(
      decodeURIComponent(token),
      process.env.JWT_SECRET
    );
    socket.user = decoded;
    next();
  } catch (error) {
    return next(error);
  }
};

export default socketAuth;

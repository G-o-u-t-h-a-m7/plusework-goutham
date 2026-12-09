import jwt from 'jsonwebtoken'

const socketAuth = (socket, next) => {
    try{
        const cookieHeader = socket.handshake.headers.cookie || "";
        const token = cookieHeader.split(";")
        .find((item)=>item.trim()
        .startsWith("token="))?.split("=")[1];
        if(!token){return next(new Error("Authentication error"));}
        const decoded = jwt.verify(decodeURIComponent(token),process.env.JWT_SECRET)
        socket.user=decoded
        next()
    }catch(error){return next(error)}
}
export default socketAuth
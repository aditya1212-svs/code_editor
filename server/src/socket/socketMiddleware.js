import jwt from "jsonwebtoken";
import AppError from "../utils/appError.js";


const socketAuth = async(socket, next) => {
    try{
        const token = socket.handshake.auth.token;
     
        if(!token){
            throw new AppError("Authentication required", 407)
        }

        const decoded = jwt. verify(
            token, 
            process.env.JWT_SECRET
        );

        socket.data= {
           id: decoded.sub
        };
       
        next();

    }catch(error){
        return next(error);

    }
}

export {socketAuth};

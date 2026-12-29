
import { success } from "zod";
import { io } from "../app";

import { changeDocumentHandler, joinDocumentHandler } from "./documentHandler.js";
import { socketAuth } from "./socketMiddleware.js";


io.use(socketAuth);
io.on("connection", (socket)=>{
    console.log("a user connected");

    socket.on("join-document",(data, callback)=>{
        if( !data || typeof data !== "object" || Array.isArray(data)){
            if( typeof callback === "function"){
                callback({
                    success: false,
                    message: "Invalid payload"
                })
            }
            return;
        }
        const {documentId} = data;
      
        joinDocumentHandler(socket, socket.data.id, documentId, callback);
    });

    socket.on("document-change", (data, callback) =>{
        
        if( !data || typeof data !== "object" || Array.isArray(data)){
            if (typeof callback === "function"){
                callback({
                    success: false,
                    message: "Invalid payload"
                })
            }
            return;
        }
        const {documentId, content} = data;
        changeDocumentHandler(socket, socket.data.id, documentId, content, callback);
    })

    socket.on("disconnect",()=>{
        console.log("User disconnected");
    })
})

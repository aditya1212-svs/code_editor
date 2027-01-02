

import { io } from "../app";
import { handleYjsUpdate , handleSyncRequest } from "./yjsHandler.js";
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

    socket.on("yjs_update", async( data, callback) =>{
        try {
            if( !data || typeof data !== "object"){
                return callback?.({
                    success: false,
                    message: "Invalid payload"
                });
            }
            const {documentId, update} = data;

            if(typeof documentId !== "string" || !documentId.trim() ){
                return callback?.({
                    success: false,
                    message: "Invalid document update"
                });
            }

            if(!socket.rooms.has(documentId)){
                return callback?.({
                    success: false,
                    message: "Join document first"
                });
            }
            if (!(data.update instanceof Uint8Array)) {
    return callback?.({
        success: false,
        message: "Invalid Yjs update"
    });
}

if (data.update.byteLength > 1024 * 1024) {
    return callback?.({
        success: false,
        message: "Yjs update is too large"
    });
}
            await handleYjsUpdate(documentId,socket.data.id, update, socket);

            return callback?.({
                success: true,
                message: "Yjs update received"
            });

        
            
        } catch (error) {
            console.error("Yjs update error:", error);
            return callback?.({
                success: false,
                message: "Failed to updated document"
            })
            
        }
    })

    socket.on("yjs-sync-request", async(data, callback) =>{
        const respond = typeof callback === "function" ? callback: ()=>{};
        try{
            if( !data || typeof data !== "object" || Array.isArray(data)){
                return respond({
                    success: false,
                    message: "Invalid payload"
                });
                
            }
            if (!(stateVector instanceof Uint8Array)) {
    return respond({
        success: false,
        message: "Invalid state vector"
    });
}
            const {documentId, stateVector} = data;

        if( typeof documentId !== "string" || !documentId.trim() ){
            return respond({
                success: false,
                message: "invalid data"
            });
        }

        if(!socket.rooms.has(documentId)){
            return respond({
                success: false,
                message: "Join document first"
            });
        }

        await handleSyncRequest(
            documentId,
            socket.data.id,
            stateVector,
            socket
        );
        return respond({
            success: true,
            message: "Synchronization completed"
        });

    }catch(erorr){
        console.error("Yjs synchronization error:", erorr);

        return respond({
            success: false,
            message: "Synchronization failed"
        });
    }
    });
    socket.on("disconnect",()=>{
        console.log("User disconnected");
    })
})

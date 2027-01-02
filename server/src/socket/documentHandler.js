

import { updateDocumentByIdService, getUserRoleService  } from "../services/document.service.js";
import { sendDocumentState } from "./yjsHandler.js";

const saveTimers = new Map();
const saveQueues = new Map();


const scheduleSave = (documentId, content, UserId, socket) =>{
    if(saveTimers.has(documentId)){
        clearTimeout(saveTimers.get(documentId));
    }
    const timer = setTimeout( async () => {
        saveTimers.delete(documentId);
        try{
            const updateddata = await enqueueSave(documentId,content,UserId);
            
            console.log("Saved successfully");

        }catch (error) {
            console.error("failed",error);
        }

    },2000);
    saveTimers.set(documentId, timer);
    
}

const enqueueSave = async(documentId, content, userId) =>{

    const previouseSave = saveQueues.get(documentId) || Promise.resolve();

    const currentSave = previouseSave
    .catch(() => {

    })
   .then(() => {
        return updateDocumentByIdService( documentId, null, content, userId);
   });
   saveQueues.set(documentId, currentSave);

   try{
    return await currentSave;
   } finally{
    if( saveQueues.get(documentId) === currentSave) {
        saveQueues.delete(documentId);

    }
   }
}


const joinDocumentHandler = async(socket, userId, documentId, callback) =>{
    const respond = typeof callback === "function" ? callback : () => {};

    try{

        // validate docId
        if( typeof documentId !== "string" || !documentId.trim()){
            return respond({
                success: false,
                message: "Invalid documentId"
            })
        }

    const role = await getUserRoleService( documentId, userId);
           
        if(!role) return respond({
            success: false,
            message: "You don't have access to this document"
        });

        
       
   
        await socket.join(documentId);

        sendDocumentState(documentId,userId, socket);
       return respond({
            success: true,
            message: "Joined document successfully",
            role: role
        });
    }catch(error){
       return respond({
            success: false,
            message: "Unable to join document",

        })

}

    
}

const changeDocumentHandler = async(socket, userId, documentId, content, callback) =>{
    const respond = typeof callback === "function" ? callback: () =>{};

    try{
         // validate docId and content
        if( typeof documentId !== "string" || !documentId.trim() || typeof content !== "string"){
            return respond({
                success: false,
                message: "Invalid document content"
            })
        }
        const role = await getUserRoleService( documentId, userId);

        if(!role || (role !== "Editor" && role != "Owner")) return respond({
            success: false,
            message: "You are not authorized to do this operation"
        });
        scheduleSave(documentId, content, userId);
        socket.to(documentId).emit("updated", content);
        return respond({
            success: true,
            message: "Updated successfully",
            documentId
        })

    }catch(error){
        return respond({
            success: false,
            message: "You are not authorized to do this"
        })
    }
}

export {joinDocumentHandler, changeDocumentHandler}
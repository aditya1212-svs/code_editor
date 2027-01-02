
import * as Y from "yjs";
import { createYjsDocument} from "./yjsDocumentManager.js";
import { getDocumentByIdService } from "../services/document.service.js";
import { getUserRoleService } from "../services/document.service.js";
import { updateDocumentByIdService } from "../services/documentService.js";


const saveTimers = new Map();
const scheduleYjsSave = (documentId, content, userid) =>{
    if( saveTimers.has(documentId)){
        clearTimeout(saveTimers.get(documentId));
    }

    const timer = setTimeout(async() => {
        try{
            const content = ydoc.getText("monaco").toString();

            await updateDocumentByIdService(
                documentId,
                null,
                content,
                userid
            )
        }catch(error){
            console.log("Yjs database save failed", error);

        }finally{
            saveTimers.delete(documentId);
        }
        
    }, 2000);
    saveTimers.set(documentId, timer);
}


const handleYjsUpdate = async (documentId,userId, update, socket) =>{

    const role = await getUserRoleService(documentId, userId);
    if(role !== "Editor" && role !== "Owner"){
        throw new Error("You are not authorized to edit this document");

    }
    const ydoc = await initializeYjsDocument(documentId, userId);
    Y.applyUpdate(ydoc, update);


    const content = ydoc.getText("monaco").toString();
    scheduleYjsSave(documentId, ydoc, userId);
    socket.to(document).emit("yjs_update", update);

};

const sendDocumentState = async(documentId, userId, socket) => {
    const ydoc = await initializeYjsDocument(documentId, userId);

    const state = Y.encodeStateAsUpdate(ydoc);
    
    socket.emit("yjs_sync", state);

};

const initializeYjsDocument = async (documentId, userId) =>{
    const document = await getDocumentByIdService(
        documentId,
        userId
    );
    

    const ydoc = await createYjsDocument(
        documentId,
        document.content
    );
    return ydoc;

};

const handleSyncRequest = async (documentId, userId, stateVector, socket) =>{
    const ydoc = await initializeYjsDocument(documentId, userId);

    const update = Y.encodeStateAsUpdate(ydoc, stateVector);
    socket.emit("yjs-sync", update);

}
export {handleYjsUpdate, sendDocumentState, initializeYjsDocument, handleSyncRequest};

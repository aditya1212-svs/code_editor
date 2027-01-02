import * as Y from "yjs";

const yjsDocuments  = new Map();

const getYjsDocument = (documentId) =>{
    return yjsDocuments.get(documentId);
}

const createYjsDocument = async (documentId, content) =>{
   
    if( !yjsDocuments.has(documentId)){
        const ydoc = new Y.Doc();

        const ytext = ydoc.getText("monaco");

        ytext.insert(0, content || "");
    
        yjsDocuments.set(documentId, ydoc);

    }
    return yjsDocuments.get(documentId);
};

export {getYjsDocument, createYjsDocument};




 const createDocumentController = async(req, res, next) =>{
    try{
        const documentData = {
            title: req.title,
            content: req.content,
            ownerId: req.user.id
        }

        const document = await createDocumentService(documentData);
        return res.status(201).json({
            success: true,
            message: "Document created successfully",
            document: document

        })
    }catch(error){
        return next(error);

    }
}

const getUserDocumentsController = async(req, res, next) =>{
    try{
        const userId = req.user.id;
        const documents = await getUserDocumentsService(userId);
        return res.status(200).json({
            success: true,
            message: "Documents retrived successfully",
            documents: documents
        })
    }catch(error){
        return next(error);
    }
}

 const getDocumentByIdController = async(req, res, next) =>{
    try{
        const docId = req.params.documentId;
        const document = await getDocumentByIdService(docId);
        return res.status(200).json({
            success: true,
            message: "Document retrived successfully",
            document: document
        })
    }catch(error){
        return next(error);

    }
}

const deleteDocumentByIdController = async(req, res, next) =>{
    try{
        const docId = req.params.documentId;
        const document = await deleteDocumentByIdService(docId);
        return res.status(200).json({
            success: true,
            message: "Document deleted successfully",
            document: document
        })
    }catch(error){
        return next(error)
    }
}
const updateDocumentByIdController = async(req, res, next) =>{
    try {
        const {title, content} = req.body;
        const document = await updateDocumentService(title, content, req.user.id);
        return res.status(200).json({
            success: true,
            message: "Document updated successfully",
            document: document
        });
        
    } catch (error) {
       return next(error);
    }
}


export {createDocumentController, getUserDocumentsController, getDocumentByIdController, deleteDocumentByIdController, updateDocumentByIdController};
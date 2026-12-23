import { success } from "zod";




export const createDocumentController = async(req, res, next) =>{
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

export const getUserDocumentsController = async(req, res, next) =>{
    try{
        const userId = req.user.id;
        const documents = await getUserDocumentService(userId);
        return res.status(200).json({
            success: true,
            message: "Documents retrived successfully",
            documents: documents
        })
    }catch(error){
        return next(error);
    }
}
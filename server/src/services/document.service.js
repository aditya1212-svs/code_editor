import AppError from "../utils/appError.js";
import {prisma} from "../config/prisma.js";


const createDocumentService = async (documentData) =>{

    const {title, content, ownerId} = documentData;

    const document = await prisma.document.create({
        data:{
            title,
            content,
            ownerId
        }
    });
    return document;

    
}
const getUserDocumentsService = async(UserId) => {
    
    const document = await prisma.document.findMany({
        where:{
            ownerId: UserId
        }
    })
}

export {createDocumentService};
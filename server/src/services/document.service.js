import {prisma} from "../config/prisma.js";
import AppError from "../utils/appError.js";


const createDocumentService = async (documentData) =>{

    const {title, content, ownerId} = documentData;

    if(!title || !content) throw new AppError("missing content", 400);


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
    
    const documents = await prisma.document.findMany({
        where:{
            OR:[{ownerId: UserId},
                {accesses: {some: {userId: UserId}}}
            ]
        }
    });
    return documents;
}

const getDocumentByIdService = async(documentId, UserId) =>{
    const role = await getUserRoleService(documentId, UserId);

    if( role !== "Editor" && role != "Owner" && role != "Viewer") throw new AppError("You are not authorize to view this document",403 )
    const document = await prisma.document.findFirst({
        where:{
            
            id: documentId
        }
    });
    return document;
}

const deleteDocumentByIdService = async(documentId, userId) => {

    const role = await getUserRoleService(documentId, userId);

    if(role != "Owner") throw new AppError("You are not Authorized to do this operation", 403);

    const document = await prisma.document.delete({
        where: {
            
            id: documentId
        }
    })
    return document;
}

const updateDocumentByIdService = async( documentId, title, content, UserId) =>{
    const UpdateData = {};
    if( title !== undefined ) UpdateData.title = title;
    if( content !== undefined) UpdateData.content = content;

    const role = await getUserRoleService(documentId, UserId);

    if( role !== "Owner" && role !== "Editor") throw new AppError("You are not authorized to do this operation", 403);

    const document = await prisma.document.update({
        where: {
            id: documentId,
          
        },
        data: UpdateData
    })
    return document;

}

const getUserRoleService  = async( documentId, UserId) =>{
    
    const document = await prisma.document.findFirst({
        where:{
            id: documentId
        },
        select:{
            ownerId: true,
            accesses: {where: {userId: UserId}, select: {role: true}},

        }
    });

    if(!document)  throw new AppError("No permission", 404);
    if(document.ownerId === UserId) return "Owner";
    return document.accesses[0]?.role ?? null;


}

const shareAccessService = async ( documentId, UserId, email, role) => {
   if( role !== "Editor" && role !== "Viewer") throw new AppError("Incorrect Role",400);
  
    const document = await prisma.document.findFirst({
        where:{
            id: documentId
        },
    
    });
    const secondUser = await prisma.user.findFirst({
        where:{
            email: email
        }
    });

    if (!document) {
    throw new AppError("Document not found",404);
}
if(document.ownerId != UserId) throw new AppError( "Only owner can grant access",403);
if (!secondUser) {
    throw new AppError("User not found",404);
}
    if( document.ownerId == secondUser.id) throw new AppError( "Owner already has access to this document",400);

    
    const secondUserId = secondUser.id;

    const documentAccess = await prisma.documentAccess.upsert({
        where:{
            userId_documentId:{
                userId:secondUserId,
                documentId
            }
        },
        update:{
            role: role
        },
        create:{
           userId: secondUserId,
            documentId,
            role: role
        }
    })
    return documentAccess;

}
export {createDocumentService, getDocumentByIdService ,getUserDocumentsService, deleteDocumentByIdService, updateDocumentByIdService, getUserRoleService, shareAccessService };
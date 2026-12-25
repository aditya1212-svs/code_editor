import {Router} from "express";
import {authMiddleware} from "../middleware/auth.middleware.js";
import {createDocumentController,getDocumentByIdController,getUserDocumentsController,updateDocumentByIdController, deleteDocumentByIdController } from "../controller/document.controller.js";


const docRouter = Router();


docRouter
    .route("/document")
    .post(authMiddleware,createDocumentController);

docRouter
    .route("/documents")
    .get(authMiddleware, getUserDocumentsController);

docRouter
    .route("/document/:documentId")
    .get(authMiddleware, getDocumentByIdController)
    .delete(authMiddleware, deleteDocumentByIdController)
    .put(authMiddleware, updateDocumentByIdController);




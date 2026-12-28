import { useId } from "react";
import {
  createDocumentService,
  getDocumentByIdService,
  getUserDocumentsService,
  deleteDocumentByIdService,
  updateDocumentByIdService,
  shareAccessService,
} from "../services/document.service.js";
import { json } from "express";

const createDocumentController = async (req, res, next) => {
  try {
    const documentData = {
      title: req.body.title,
      content: req.body.content,
      ownerId: req.user.sub,
    };

    const document = await createDocumentService(documentData);
    return res.status(201).json({
      success: true,
      message: "Document created successfully",
      document: document,
    });
  } catch (error) {
    return next(error);
  }
};

const getUserDocumentsController = async (req, res, next) => {
  try {
    const userId = req.user.sub;
    const documents = await getUserDocumentsService(userId);
    return res.status(200).json({
      success: true,
      message: "Documents retrived successfully",
      documents: documents,
    });
  } catch (error) {
    return next(error);
  }
};

const getDocumentByIdController = async (req, res, next) => {
  try {
    const documentId = req.params.documentId;
    const document = await getDocumentByIdService(documentId, req.user.sub);
    return res.status(200).json({
      success: true,
      message: "Document retrived successfully",
      document: document,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteDocumentByIdController = async (req, res, next) => {
  try {
    const docId = req.params.documentId;
    const document = await deleteDocumentByIdService(docId, req.user.sub);
    return res.status(200).json({
      success: true,
      message: "Document deleted successfully",
      document: document,
    });
  } catch (error) {
    return next(error);
  }
};
const updateDocumentByIdController = async (req, res, next) => {
  try {
    const documentId = req.params.documentId;
    const { title, content } = req.body;

    const document = await updateDocumentByIdService(
      documentId,
      title,
      content,
      req.user.sub,
    );
    return res.status(200).json({
      success: true,
      message: "Document updated successfully",
      document: document,
    });
  } catch (error) {
    return next(error);
  }
};

const shareAccessController = async(req, res, next) =>{
   try{
  const userId = req.user.sub;
  const documentId = req.params.id;
  const role = req.body.role;
  const email = req.body.sEmail;

  const access = await shareAccessService(documentId, userId, email, role);
  return res.status(200).json({
    success: true,
    message: "Document Shared Successfully",
    access
  })
   }catch(error){
    return next(error);

   }
}

export {
  createDocumentController,
  getUserDocumentsController,
  getDocumentByIdController,
  deleteDocumentByIdController,
  updateDocumentByIdController,
  shareAccessController
};


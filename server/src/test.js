// test-service.js

import "dotenv/config";
import { addaccess, getUserRole } from "./services/document.service.js";


const test = async () => {
    try {
        // const documentId = "3351a3cd-6c1c-4dae-b263-700ed69c9e27";
        // const ownerId = "5ad290a9-5d07-4d5c-a81a-9d6c1c0afc05";
        // //const result = await addaccess(documentId, ownerId,"aditya1@gmail.com","Editor" );
        
        // const result = await getUserRole(documentId, "373d3b07-3e3e-4e76-b7f0-321b20a43af0")


      
    } catch (error) {
        console.error("Error:", error);
    }
};

test();
import { io } from "socket.io-client";

const socket = io("http://localhost:8090", {
    auth: {
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1YWQyOTBhOS01ZDA3LTRkNWMtYTgxYS05ZDZjMWMwYWZjMDUiLCJpYXQiOjE3OTg1MTkxMzgsImV4cCI6MTc5ODYwNTUzOH0.WBjxsLAsWfExoZVA722p9USwzBVmi7CWC8TXvFbi-Ro"
    }
});

// Successful connection
socket.on("connect", () => {
    console.log("Connected:", socket.id);

    // socket.emit("join-document", {
    //     documentId: "3351a3cd-6c1c-4dae-b263-700ed69c9e27"
    // }, (response) => {
    //     console.log("Server response:", response);
    // });
    socket.emit("document-change",{documentId: "3351a3cd-6c1c-4dae-b263-700ed69c9e27", content:"Heello"},(response) =>{
        console.log("Server response: ",response);
    } )

});

// Connection error
socket.on("connect_error", (err) => {
    console.log("Connection error:", err.message);
    console.log("Error data:", err.data);
});

// Disconnection
socket.on("updated",(content) =>{
    console.log("received event");
    console.log(content);

})
socket.on("disconnect", (reason) => {
    console.log("Disconnected:", reason);
});
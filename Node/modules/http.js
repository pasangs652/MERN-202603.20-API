// http module is used to create server and handle http request and response

import http from "http";
import fs from "fs";

const server= http.createServer((request, response)=>{
    console.log(request.method);

    response.writeHead(200, {"Content-Type": "text/html"}); // it is used to give status code and content type
    // response.end("Hello World"); // it is used to send response to client
    // console.log("Request is received");
    // response.writeHead(200, {"content-type": "application/json"}); // it is used to give status code and content type
    // response.end(JSON.stringify({ status: "OK"}));

    // reading html file and sending it as response
    const htmlContent = fs.readFileSync("data/index.html", "utf8");
    response.end(htmlContent);
});

server.listen(8000, ()=>{
    console.log("Server is running on port 8000");
});


// Reading full html file
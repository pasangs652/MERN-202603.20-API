/**
 * fs: file system module of node js, used for file operations
 * like create, read, update, delete
 * synchronous: blocking operation- first it will read file & execute next line of code
 * asynchronous: non-blocking operation- if time consuming then it will execute next line of code without waiting for the file to be read & if thread is free then it will execute the callback function/ code
 */

import fs from "fs";

// 1. Synchromous method

// Read file
// const result = fs.readFileSync("data/data.txt", "utf8");
// console.log(result);

// const image = fs.readFileSync("data/flower.jpg","base64");
// console.log(image);


// Write file - it will completly overwrite the existing file
// fs.writeFileSync("data/file.txt", "This is a newly created file.");
// fs.writeFileSync("data/data.txt", "Hello World data is updated.");
// fs.writeFileSync("data/data.json", JSON.stringify({ name: "John", age: 30, city: "New York" }));


// Update file
// fs.appendFileSync("data/file.txt", "This is newly appended.");


// Delete file
// fs.rmSync("data/word.txt");
// mkdirSync("data/newFolder");


// 2. Asynchronous Method

// Read file
// console.log("File before reading");
// fs.readFile("data/data.txt", "utf8", (error, data) => {
//     if (error) {
//         console.log(error);
//     } else {
//     console.log(data);
//     }
// });
// console.log("File after reading");


// Write file
// fs.writeFile("data/jsdata.json", JSON.stringify({name: "Hari", age: 25}),()=>{
//     console.log("File is written successfully");
// })


// Update file
// fs.appendFile("data/jsdata.json", JSON.stringify({ city: "dharan "}),()=>{
//     console.log("File is written successfully");
// })


// Delete File
// fs.rm("data/jsdata.json",()=>{
//     console.log("File is deleted successfully");
// });
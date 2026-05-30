// Here the code  having blocking operation or heavier which is reading file will run at last. 

// const fs = require("fs");

// const name = "shyam";

// console.log(name);

// fs.readFile("data.txt", "utf-8", (error, data) => {
//     if (error) {
//         console.log(error);
//         return;
//     }
//     console.log(data);
// });

// console.log("End");

/*----------------CommonJS Type/ Module JS Type for 
export/import----------------------------*/

     /*-------CommonJS Type------------------*/
// const fs = require("fs");

// const {sum} = require("./utils.js"); /*for importing object if package.json have common.js type*/

// const result = sum(5,10);
// console.log(result);



 /*-------ModuleJS Type------------------*/

// import fs from "fs"; /*for importing module if package.json have module type*/

// import { sum } from "./utils.js"; /*for importing object if package.json have module type*/

// const result = sum(5, 10);
// console.log(result);



/*--------------Default export- when exporing fileby deafult which function should take -----------------------------*/
import fs from "fs";

import greet, { sum , square } from "./utils.js"; // here object greet is default export and sum is named export

console.log(greet());
console.log(square(5))
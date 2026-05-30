// Promise: it will promise that in future it will return the value or error. Prmise is async programming, promise is a future value.

// 3 cases in promises = pending-> fulfilled or rejected
import fs from "fs/promises";

fs.readFile("data/file1.txt", "utf-8")
  .then((data) => {
    // promise is fulfilled
    console.log(data);
  })
  .catch((error) => {
    // promise is rejected / error will be catched in catch block
    console.log(error);
  })
  .finally(() => {
    // it will execute in both cases fulfilled or rejected
    console.log("Promise is completed");
  });

/*--Screnario: Read file1 => Read file2 => Read file3 & print it & cath the error in all file, here return command forward the file to then command similar to how it works in synchronous programming ---*/

fs.readFile("data/file1.txt", "utf8")
  .then((data1) => {
    console.log(data1);
    return fs.readFile("data/file2.txt", "utf8");
  })
  .then((data2) => {
    console.log(data2);
    return fs.readFile("data/file3.txt", "utf8");
  })
  .then((data3) => {
    console.log(data3);
  })
  .catch((error) => {
    console.log(error);
  });

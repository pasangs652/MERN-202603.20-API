/* Async/ Awaait is a promise based syntax that allows us to write asynchronous code in a more synchronous way.
Unlike promise.js, if we require file1 data from file3 or access any file from any file location then we require Asyc/ Await.
-With the help of Async/ Await Asynchronus programming can become synchronus. Async/ Await is a type of promises.
*/
// Note: while coding we mostly use Async/ Await

import { error } from "console";
import fs from "fs/promises"; // promises modules given bu nodejs

/*
async function readData() {
  try {
    const data = await fs.readFile("data/data.txt", "utf-8");
    console.log(data);
  } catch (error) {
    console.log("Error reading file");
  } finally {
    console.log("finally");
  }
}
readData();
*/

/*-----------Arrow Function of same above code--async/ await-----------------*/
const readMultpileData = async () => {
  try {
    const data1 = await fs.readFile("data/file1.txt", "utf8");
    const data2 = await fs.readFile("data/file2.txt", "utf8");
    const data3 = await fs.readFile("data/file3.txt", "utf8");

    console.log(data1);
    console.log(data2);
    console.log(data3);
  } catch (error) {
    console.log("error reading file");
  } finally {
    console.log("reading file completed");
  }
};
readMultpileData();

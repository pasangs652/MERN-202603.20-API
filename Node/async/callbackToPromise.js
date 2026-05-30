// Normal file system- callback

import fs from "fs";
/*
fs.readFile("data/data.txt", "utf8", (error, data) => {
  if (error) {
    return error;
  } else {
    return data;
  }
});
*/

// coverting above callback type of async to promise based async
// creating object name promise
const fetchData = () =>
  new Promise((resolve, reject) => {
    fs.readFile("data/file1.txt", "utf8", (error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve(data);
      }
    });
  });
// fetchData.then((data) => {
//   console.log(data);
// });

// calling above same code using async/await
async function myFetchData() {
  const data = await fetchData();
  console.log(data);
}
myFetchData();

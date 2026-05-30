/* when we send certain fucntion as a parameter to another function, that is called callback function. Callback function is a function which is passed as an argument to another function and is executed after some operation is completed.
Function used as a parameter in another function */
// Higher order function: function that accept another function as parameter.

// Below function is an example.
/*
function text(){
}
function hello(){
}
test(hello);
*/

// Why it's called callback function. Example below:
/*
function test(hello){
    hello();
}
test(() =>  {
    console.log("Hello, world!");
});
*/

/*-----------------------------------*/
import fs from "fs";

// here inside readFile funtion we are passing callback function- (error, data) as another function having parameter as error, data which will be executed after reading the file is completed. If there is an error in reading file then it will print the error otherwise it will print the data of the file. This is an example of callback function.
/*
fs.readFile("data/data.txt", "utf-8", (error, data) => {
    if (error) {
        console.log(error);
    } else {
        console.log(data);
    }
});
*/

// Read file 1 => Success => Read file 2 => Success => Read file 3
// Callback hell: multiple callback within callback
fs.readFile("data/file1.txt", "utf-8", (error1, data1) => {
  if (error1) {
    console.log(error1);
  } else {
    fs.readFile("data/file2.txt", "utf-8", (error2, data2) => {
      if (error2) {
        console.log(error2);
      } else {
        fs.readFile("data/file3.txt", "utf-8", (error3, data3) => {
          if (error3) {
            console.log(error3);
          } else {
            console.log(data1);
            console.log(data2);
            console.log(data3);
          }
        });
      }
    });
  }
});

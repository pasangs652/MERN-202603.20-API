// Promise based asynchronous code example using fetch API

/*
fetch("https://jsonplaceholder.typicode.com/todos") // data fetched from API
  .then((response) => response.json()) // converting to json data
  .then((data) => console.log(data))
  .catch((error) => console.log(error));
*/

/*-------------------------------------------------*/

/* ALWAYS USE ASYNC/ AWAIT
  Promise based lai async/ await tarikle lekheko. Async/Await based asynchronous code example using fetch API */

async function fetchData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("error found when getting data from server");
  }
}

fetchData();

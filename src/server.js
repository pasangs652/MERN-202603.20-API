import express from "express"; // for importing we need to have type: module in package.json

const app = express(); // initilze express app

app.get("/", (request, response) => {
  response.send("Home page");
});

app.get("/about", (req, res) => {
  res.send("About page");
});

// browser only send get request so use postman for check
app.post("/contact", (req, res) => {
  res.send("Contact form submitted");
});

app.listen(8000, () => {
  console.log("Server running");
});

import express from "express"; // import
const app = express(); // create an instance of express(app is used here to create an instance of express)

const PORT = 8888; // anything can be used as port number but 3000 is the most common one and its just 4 to 5 numbers max.

const students = [
  { name: "Chukwuemeka Emmanuel", age: 23 },
  { name: "John Doe", age: 25 },
  { name: "Mick james", age: 24 },
  { name: "Chukwudi Samuel", age: 20 },
];

app.get("/students", (req, res) => {
  res.status(200).json({
    message: "List of students",
    data: students,
  });
});

app.get("/", (req, res) => {
  // req is used to get the request from the user and res is used to send the response to the user. and "/" is the root url of the server and it will be called when the user visits the root url of the server.
  res.send("Hello, World!");
}); // this is the default route of the server and it will be called when the user visits the root url of the server.

app.get("/home", (request, response) => {
  console.log("hi");
  response.send("Welcome to the homePage!...This is...CHUKWUEMEKA EMMANUEL");
});

app.get("/about", (req, res) => {
  res.send(
    "This is a test server i just created to check and experiment on things i can run",
  );
});

app.listen(PORT, () => {
  // this is used to start the server and it will listen to the port number specified in the PORT variable and it will call the callback function when the server is started successfully.
  console.log(`Server is running on http://localhost:${PORT}`); // this is used to print the message in the console when the server is started successfully and it will print the url of the server in the console.
});

const express = require("express");

const userRouter= require("./routes/user"); //  ./Refers to the current directory where the script is running.

const {connectMongoDB} = require("./connection");
const {logReqRes} = require("./middleware/index");

const app= express(); 
const PORT =8000;



//connection for mongodb
connectMongoDB("mongodb://127.0.0.1:27017/rest_api_project").then(()=>
  {console.log("connected to mongodb")}
);

//middleware to log request and response
app.use(logReqRes("log.txt")); // Log requests to log.txt


//post request or add a user
app.use(express.json()); // Middleware to parse JSON

// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: false }));


//routes
app.use("/api/users", userRouter); // Use the user router for all /api/users routes






app.listen(PORT ,()=> console.log(`server started at port ${PORT}`));


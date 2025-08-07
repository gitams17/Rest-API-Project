const express = require("express");
const  router = express.Router();
// Importing the controller functions
const {handleGetAllUsers} = require("../controllers/user");
const {handleGetUserById} = require("../controllers/user");
const {handleUpdateUserById} = require("../controllers/user");
const {handleDeleteUserById} = require("../controllers/user");
const {handleCreateUser} = require("../controllers/user");




//get all users in json format
router.get("/", handleGetAllUsers);


//for particular user id
router.get("/:id", handleGetUserById);

//create/post request or add a user
router.post("/", handleCreateUser);

//patch request or update
router.patch("/:id", handleUpdateUserById);


//delete reqest
router.delete("/:id", handleDeleteUserById);

module.exports = router;

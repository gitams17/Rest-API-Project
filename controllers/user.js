const User = require("../model/user");

async function handleGetAllUsers(req, res) {
     const allUsers = await User.find();
  res.json(allUsers);
}


async function handleGetUserById(req, res) {
const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
}

async function handleUpdateUserById(req, res) {
const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // return updated user
    runValidators: true,
  });

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User updated successfully", user: updatedUser });
}

async function handleDeleteUserById(req, res) {
    await User.findByIdAndDelete(req.params.id);
    return res.status(204).json({ message: "User deleted successfully" });
}

async function handleCreateUser(req, res) {
    const newUser= req.body; //req data from postman
if (!newUser ||
  !newUser.first_name ||
   !newUser.last_name || 
   !newUser.email ||
    !newUser.gender ||
    !newUser.job_title ){
return res.status(400).json({ message: "all feilds are required" });
    }

    const result=await User.create({
      first_name: newUser.first_name,
      last_name: newUser.last_name,
      email:newUser.email,
      gender:newUser.gender,
      job_title:newUser.job_title,
     });
console.log(result);
     return res.status(201).json({ message: "User added successfully", user: newUser });
}

// Exporting the controller functions
module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateUser
}
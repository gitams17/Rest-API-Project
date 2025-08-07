const express = require("express");

const mongoose = require("mongoose");

const app= express(); 
const PORT =8000;

//connection for mongodb
mongoose
.connect("mongodb://127.0.0.1:27017/rest_api_project")
.then(()=>{
    console.log("connected to mongodb");
})
.catch((err)=>{
    console.log("error connecting to mongodb", err);
});

//schema of moongoose: that how the data will be stored in mongodb
const userSchema = new mongoose.Schema({
  
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  job_title: { type: String, required: true }
},
{ timestamps: true }
);
// Create model
const User = mongoose.model('User', userSchema);





//if we need html data only browser
app.get("/users",(req,res)=>{

    const html= `
    <ul>
      ${users.map((user)=>`<li>${user.first_name}</li>`).join("")}
    </ul>
    `;

    res.send(html);

});

//REST API concept
app.get("/api/users", (req,res)=>{
return res.json(users);
});

//for particular user id
app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  const user = users.find(u => u.id === userId);

  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

//post request or add a user
app.use(express.json()); // Middleware to parse JSON

app.post("/api/users",async(req,res)=>{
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
});

//patch request or update
app.patch("/api/users/:id", (req, res) =>{
const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Update user fields with data from req.body
  Object.assign(user, req.body);

  fs.writeFile('./MOCK_DATA.json',JSON.stringify(users), (err,data)=>{
res.json({ message: "User added", user });
});
});

//delete reqest
app.delete("/api/users/:id", (req, res) =>{
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deleted = users[index];
  users.splice(index, 1);

fs.writeFile('./MOCK_DATA.json',JSON.stringify(users), (err,data)=>{
res.json({ message: "User added", user: deleted });
});
});

app.listen(PORT ,()=> console.log(`server started at port ${PORT}`));


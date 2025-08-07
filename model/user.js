const mongoose = require("mongoose");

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

module.exports = User;
const mongoose = require("mongoose");
const User = new mongoose.Schema({
  email: {
    type: String,
  },
  name: {
    type: String,
  },
  age: {
    type: Number,
  },
});

module.exports = mongoose.model("User", User);

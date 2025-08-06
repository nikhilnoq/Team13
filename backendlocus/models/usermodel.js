const mongoose = require('mongoose');

const usermodel = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['user', 'organizer'], default: 'user' }
});

module.exports = mongoose.model('User', usermodel);

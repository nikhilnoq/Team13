const User = require('../models/usermodel.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed, role });
  try{
     res.json({ message: "User registered" });
  }catch(err){
      res.json({
message:"eror occured in registration",
         error: err 
        });
  }
 
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);
   try{
     res.json({ message: "User registered" ,
      token:  token
     });
  }catch(err){
      res.json({
message:"eror occured in registration",
         error: err 
        });
  }

};

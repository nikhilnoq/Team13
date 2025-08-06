const Registration = require('../models/regismodel');
const Event = require('../models/eventmodel');
const dotenv = require('dotenv');


dotenv.config();
exports.registerUser = async (req, res) => {
  const { eventId } = req.params;
  const exists = await Registration.findOne({ user: req.user.userId, event: eventId });
  if (exists) return res.status(400).json({ message: "Already registered" });

  await Registration.create({ user: req.user.userId, event: eventId });
  const event = await Event.findByIdAndUpdate(eventId, { $inc: { registrations: 1 } }, { new: true });

  // Real-time update
  // req.io.emit("registrationUpdate", { eventId, count: event.registrations });

  res.json({ message: "Registered", registrations: event.registrations });
};

exports.getRegistrations = async (req, res) => {
  const { id } = req.params;
  const event = await Event.findById(id);
  res.json({ registrations: event.registrations });
};

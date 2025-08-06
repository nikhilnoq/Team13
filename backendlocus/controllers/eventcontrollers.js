const Event = require('../models/eventmodel');
const dotenv = require('dotenv');
dotenv.config();
exports.createEvent = async (req, res) => {
  const { title, description, date, location } = req.body;
  const event = await Event.create({ title, description, date, location, createdBy: req.user.userId });
  res.json(event);
};

exports.getAllEvents = async (req, res) => {
  const events = await Event.find();
  res.json(events);
};

exports.updateEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(event);
};

exports.deleteEvent = async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
};

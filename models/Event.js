const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required']
  },
  description: {
    type: String,
    required: [true, 'Event description is required']
  },
  location: {
    type: String,
    required: [true, 'Event location is required']
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  organizerName: {
    type: String,
    required: [true, 'Organizer name is required']
  },
  contactNumber: {
    type: String,
    required: [true, 'Contact number is required']
  }
});

module.exports = mongoose.model('Event', eventSchema);
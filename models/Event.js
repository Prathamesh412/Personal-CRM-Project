const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
  type: String,
  title: String,
  eventDate: Date,
  notes: String
}, { timestamps: true });
module.exports = mongoose.model('Event', eventSchema);

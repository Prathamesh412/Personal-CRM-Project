const mongoose = require('mongoose');
const meetingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
  title: String,
  agenda: String,
  location: String,
  meetingDate: Date,
  outcome: String,
  actionItems: [String],
  participants: [String]
}, { timestamps: true });
module.exports = mongoose.model('Meeting', meetingSchema);

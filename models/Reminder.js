const mongoose = require('mongoose');
const reminderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
  title: String,
  type: { type: String, default: 'follow-up' },
  dueDate: Date,
  repeat: String,
  status: { type: String, default: 'pending' },
  notes: String
}, { timestamps: true });
module.exports = mongoose.model('Reminder', reminderSchema);

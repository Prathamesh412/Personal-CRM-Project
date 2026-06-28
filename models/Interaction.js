const mongoose = require('mongoose');
const interactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
  type: String,
  summary: String,
  details: String,
  duration: Number,
  location: String,
  mood: String,
  rating: Number,
  attachments: [String],
  nextAction: String
}, { timestamps: true });
module.exports = mongoose.model('Interaction', interactionSchema);

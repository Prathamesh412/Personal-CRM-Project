const mongoose = require('mongoose');
const journalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  content: String,
  mood: String,
  tags: [String]
}, { timestamps: true });
module.exports = mongoose.model('Journal', journalSchema);

const mongoose = require('mongoose');
const attachmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
  filename: String,
  path: String,
  mimetype: String,
  size: Number
}, { timestamps: true });
module.exports = mongoose.model('Attachment', attachmentSchema);

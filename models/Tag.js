const mongoose = require('mongoose');
const tagSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  color: { type: String, default: '#0d6efd' }
}, { timestamps: true });
module.exports = mongoose.model('Tag', tagSchema);

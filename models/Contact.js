const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  firstName: String,
  lastName: String,
  nickname: String,
  company: String,
  jobTitle: String,
  email: String,
  phone: String,
  linkedin: String,
  github: String,
  twitter: String,
  website: String,
  city: String,
  country: String,
  birthday: Date,
  relationshipType: String,
  importance: { type: Number, default: 3 },
  favoriteTopics: [String],
  tags: [String],
  notes: String,
  lastContactDate: Date,
  nextFollowUp: Date,
  relationshipScore: { type: Number, default: 0 },
  status: { type: String, default: 'active' },
  customFields: { type: Object, default: {} },
  favorite: { type: Boolean, default: false },
  pinned: { type: Boolean, default: false },
  archived: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);

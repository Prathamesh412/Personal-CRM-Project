const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Contact = require('../models/Contact');
const Interaction = require('../models/Interaction');
const Reminder = require('../models/Reminder');
const Journal = require('../models/Journal');
const Event = require('../models/Event');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');
dotenv.config();
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  await Contact.deleteMany({});
  await Interaction.deleteMany({});
  await Reminder.deleteMany({});
  await Journal.deleteMany({});
  await Event.deleteMany({});
  await Notification.deleteMany({});
  await ActivityLog.deleteMany({});
  const user = await User.create({ name: 'Alex', email: 'alex@example.com', password: 'password123', darkMode: true });
  const contacts = await Contact.create([
    { userId: user._id, firstName: 'Jamie', lastName: 'K', company: 'Northwind', importance: 5, favorite: true, pinned: true, relationshipScore: 92, status: 'active' },
    { userId: user._id, firstName: 'Taylor', lastName: 'R', company: 'Acme', importance: 3, relationshipScore: 72, status: 'warm' },
    { userId: user._id, firstName: 'Morgan', lastName: 'P', company: 'Blue Sky', importance: 4, favorite: false, relationshipScore: 81, status: 'active' }
  ]);
  await Interaction.create([
    { userId: user._id, contactId: contacts[0]._id, type: 'call', summary: 'Intro call', details: 'Discussed partnership opportunities', mood: 'positive', rating: 5 },
    { userId: user._id, contactId: contacts[1]._id, type: 'email', summary: 'Follow-up', details: 'Shared proposal deck', mood: 'neutral', rating: 4 }
  ]);
  await Reminder.create([
    { userId: user._id, contactId: contacts[0]._id, title: 'Follow up with Jamie', dueDate: new Date(), status: 'pending' },
    { userId: user._id, contactId: contacts[1]._id, title: 'Review Acme proposal', dueDate: new Date(Date.now() - 86400000), status: 'overdue' }
  ]);
  await Journal.create([{ userId: user._id, title: 'Reflection', content: 'Great day', mood: 'happy' }]);
  await Event.create([{ userId: user._id, title: 'Quarterly planning', type: 'meeting', eventDate: new Date(Date.now() + 86400000) }]);
  await Notification.create([{ userId: user._id, title: 'Reminder', message: 'You have an overdue follow-up', read: false }]);
  await ActivityLog.create([{ userId: user._id, action: 'created_contact', entityType: 'Contact', metadata: { source: 'seed' } }]);
  console.log('Seed complete');
  process.exit();
})();

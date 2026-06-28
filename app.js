const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const passport = require('passport');
const methodOverride = require('method-override');
const dotenv = require('dotenv');
const cron = require('node-cron');
const { reminderService } = require('./services/reminderService');
const { upload } = require('./middleware/upload');

dotenv.config();
require('./config/passport');
const connectDB = require('./config/db');
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'crm-secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI })
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());
app.use(require('./middleware/globals'));

app.use('/', require('./routes/dashboardRoutes'));
app.use('/auth', require('./routes/authRoutes'));
app.use('/contacts', require('./routes/contactRoutes'));
app.use('/interactions', require('./routes/interactionRoutes'));
app.use('/reminders', require('./routes/reminderRoutes'));
app.use('/meetings', require('./routes/meetingRoutes'));
app.use('/events', require('./routes/eventRoutes'));
app.use('/journals', require('./routes/journalRoutes'));
app.use('/notifications', require('./routes/notificationRoutes'));
app.use('/analytics', require('./routes/analyticsRoutes'));
app.use('/profile', require('./routes/profileRoutes'));
app.use('/settings', require('./routes/settingsRoutes'));
app.use('/api', require('./routes/apiRoutes'));
app.use('/calendar', require('./routes/calendarRoutes'));
app.use('/team', require('./routes/teamRoutes'));

cron.schedule('0 * * * *', () => reminderService.processDueReminders());

app.use((req, res) => res.status(404).render('errors/404', { title: 'Not Found' }));
app.use(require('./middleware/errorHandler'));

app.listen(PORT, () => console.log(`CRM running on http://localhost:${PORT}`));

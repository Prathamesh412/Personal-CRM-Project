const passport = require('passport');
const User = require('../models/User');

exports.loginGet = (req, res) => res.render('layouts/main', { page: 'auth/login', title: 'Sign In' });

exports.loginPost = passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/auth/login',
  failureFlash: true
});

exports.registerGet = (req, res) => res.render('layouts/main', { page: 'auth/register', title: 'Create Account' });

exports.registerPost = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    req.login(user, (err) => {
      if (err) return next(err);
      req.flash('success', 'Registration complete');
      res.redirect('/');
    });
  } catch (error) {
    next(error);
  }
};

exports.logout = (req, res) => {
  req.logout(() => res.redirect('/auth/login'));
};

const TeamMember = require('../models/TeamMember');

exports.index = async (req, res, next) => {
  try {
    const members = await TeamMember.find({ userId: req.user._id });
    res.render('layouts/main', { page: 'team/index', title: 'Team', members });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    await TeamMember.create({ ...req.body, userId: req.user._id });
    req.flash('success', 'Team member added');
    res.redirect('/team');
  } catch (error) {
    next(error);
  }
};

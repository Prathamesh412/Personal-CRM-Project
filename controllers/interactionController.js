const Interaction = require('../models/Interaction');

exports.index = async (req, res, next) => {
  try {
    const interactions = await Interaction.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.render('layouts/main', { page: 'interactions/index', title: 'Interactions', interactions });
  } catch (error) {
    next(error);
  }
};

exports.show = async (req, res, next) => {
  try {
    const interaction = await Interaction.findOne({ _id: req.params.id, userId: req.user._id });
    res.render('layouts/main', { page: 'interactions/show', title: 'Interaction', interaction });
  } catch (error) {
    next(error);
  }
};

exports.new = (req, res) => res.render('layouts/main', { page: 'interactions/new', title: 'New Interaction' });

exports.create = async (req, res, next) => {
  try {
    await Interaction.create({ ...req.body, userId: req.user._id });
    req.flash('success', 'Interaction created');
    res.redirect('/interactions');
  } catch (error) {
    next(error);
  }
};

exports.edit = async (req, res, next) => {
  try {
    const interaction = await Interaction.findOne({ _id: req.params.id, userId: req.user._id });
    res.render('layouts/main', { page: 'interactions/edit', title: 'Edit Interaction', interaction });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    await Interaction.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true });
    req.flash('success', 'Interaction updated');
    res.redirect('/interactions');
  } catch (error) {
    next(error);
  }
};

exports.destroy = async (req, res, next) => {
  try {
    await Interaction.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    req.flash('success', 'Interaction removed');
    res.redirect('/interactions');
  } catch (error) {
    next(error);
  }
};

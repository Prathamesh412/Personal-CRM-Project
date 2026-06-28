const Meeting = require('../models/Meeting');

exports.index = async (req, res, next) => {
  try {
    const meetings = await Meeting.find({ userId: req.user._id }).sort({ meetingDate: 1 });
    res.render('layouts/main', { page: 'meetings/index', title: 'Meetings', meetings });
  } catch (error) {
    next(error);
  }
};

exports.show = async (req, res, next) => {
  try {
    const meeting = await Meeting.findOne({ _id: req.params.id, userId: req.user._id });
    res.render('layouts/main', { page: 'meetings/show', title: 'Meeting', meeting });
  } catch (error) {
    next(error);
  }
};

exports.new = (req,res) => res.render('layouts/main', { page: 'meetings/new', title: 'New Meeting' });
exports.create = async (req,res,next)=>{ try { await Meeting.create({ ...req.body, userId:req.user._id }); req.flash('success','Meeting created'); res.redirect('/meetings'); } catch(error){ next(error); }};
exports.edit = async (req,res,next)=>{ try { const meeting=await Meeting.findOne({_id:req.params.id,userId:req.user._id}); res.render('layouts/main',{page:'meetings/edit',title:'Edit Meeting',meeting}); } catch(error){ next(error); }};
exports.update = async (req,res,next)=>{ try { await Meeting.findOneAndUpdate({_id:req.params.id,userId:req.user._id},req.body,{new:true}); req.flash('success','Meeting updated'); res.redirect('/meetings'); } catch(error){ next(error); }};
exports.destroy = async (req,res,next)=>{ try { await Meeting.findOneAndDelete({_id:req.params.id,userId:req.user._id}); req.flash('success','Meeting removed'); res.redirect('/meetings'); } catch(error){ next(error); }};

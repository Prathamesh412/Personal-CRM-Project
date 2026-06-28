const Event = require('../models/Event');
exports.index = async (req,res,next)=>{ try { const events=await Event.find({userId:req.user._id}).sort({eventDate:1}); res.render('layouts/main',{page:'events/index',title:'Events',events}); } catch(error){ next(error); }};
exports.new = (req,res)=>res.render('layouts/main',{page:'events/new',title:'New Event'});
exports.create = async (req,res,next)=>{ try { await Event.create({...req.body,userId:req.user._id}); req.flash('success','Event created'); res.redirect('/events'); } catch(error){ next(error); }};
exports.edit = async (req,res,next)=>{ try { const event=await Event.findOne({_id:req.params.id,userId:req.user._id}); res.render('layouts/main',{page:'events/edit',title:'Edit Event',event}); } catch(error){ next(error); }};
exports.update = async (req,res,next)=>{ try { await Event.findOneAndUpdate({_id:req.params.id,userId:req.user._id},req.body,{new:true}); req.flash('success','Event updated'); res.redirect('/events'); } catch(error){ next(error); }};
exports.destroy = async (req,res,next)=>{ try { await Event.findOneAndDelete({_id:req.params.id,userId:req.user._id}); req.flash('success','Event removed'); res.redirect('/events'); } catch(error){ next(error); }};

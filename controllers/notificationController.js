const Notification = require('../models/Notification');
exports.index = async (req,res,next)=>{ try { const notifications=await Notification.find({userId:req.user._id}).sort({createdAt:-1}); res.render('layouts/main',{page:'notifications/index',title:'Notifications',notifications}); } catch(error){ next(error); }};
exports.markAllRead = async (req,res,next)=>{ try { await Notification.updateMany({userId:req.user._id}, {read:true}); req.flash('success','Notifications updated'); res.redirect('/notifications'); } catch(error){ next(error); }};

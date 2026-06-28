const User = require('../models/User');
exports.index = async (req,res,next)=>{ try { const user=await User.findById(req.user._id); res.render('layouts/main',{page:'settings/index',title:'Settings',user}); } catch(error){ next(error); }};
exports.update = async (req,res,next)=>{ try { const payload = { ...req.body, darkMode: req.body.darkMode === 'on' }; await User.findByIdAndUpdate(req.user._id, payload); req.flash('success','Settings updated'); res.redirect('/settings'); } catch(error){ next(error); }};

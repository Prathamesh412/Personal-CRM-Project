const User = require('../models/User');
exports.show = async (req,res,next)=>{ try { const user=await User.findById(req.user._id); res.render('layouts/main',{page:'profile/show',title:'Profile',user}); } catch(error){ next(error); }};
exports.edit = async (req,res,next)=>{ try { const user=await User.findById(req.user._id); res.render('layouts/main',{page:'profile/edit',title:'Edit Profile',user}); } catch(error){ next(error); }};
exports.update = async (req,res,next)=>{ try { await User.findByIdAndUpdate(req.user._id, req.body); req.flash('success','Profile updated'); res.redirect('/profile'); } catch(error){ next(error); }};

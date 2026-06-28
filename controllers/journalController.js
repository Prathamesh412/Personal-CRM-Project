const Journal = require('../models/Journal');
exports.index = async (req,res,next)=>{ try { const journals=await Journal.find({userId:req.user._id}).sort({createdAt:-1}); res.render('layouts/main',{page:'journals/index',title:'Journals',journals}); } catch(error){ next(error); }};
exports.show = async (req,res,next)=>{ try { const journal=await Journal.findOne({_id:req.params.id,userId:req.user._id}); res.render('layouts/main',{page:'journals/show',title:'Journal',journal}); } catch(error){ next(error); }};
exports.new = (req,res)=>res.render('layouts/main',{page:'journals/new',title:'New Journal'});
exports.create = async (req,res,next)=>{ try { await Journal.create({...req.body,userId:req.user._id}); req.flash('success','Journal created'); res.redirect('/journals'); } catch(error){ next(error); }};
exports.edit = async (req,res,next)=>{ try { const journal=await Journal.findOne({_id:req.params.id,userId:req.user._id}); res.render('layouts/main',{page:'journals/edit',title:'Edit Journal',journal}); } catch(error){ next(error); }};
exports.update = async (req,res,next)=>{ try { await Journal.findOneAndUpdate({_id:req.params.id,userId:req.user._id},req.body,{new:true}); req.flash('success','Journal updated'); res.redirect('/journals'); } catch(error){ next(error); }};
exports.destroy = async (req,res,next)=>{ try { await Journal.findOneAndDelete({_id:req.params.id,userId:req.user._id}); req.flash('success','Journal removed'); res.redirect('/journals'); } catch(error){ next(error); }};

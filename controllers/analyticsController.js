const { analyticsService } = require('../services/analyticsService');
exports.index = async (req,res,next)=>{ try { const analytics=await analyticsService.getOverview(req.user._id); res.render('layouts/main',{page:'analytics/index',title:'Analytics',analytics}); } catch(error){ next(error); }};

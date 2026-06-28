module.exports = (Model, paramName = 'id') => async (req, res, next) => {
  try {
    const item = await Model.findOne({ _id: req.params[paramName], userId: req.user._id });
    if (!item) return res.status(404).render('errors/404', { title: 'Not Found' });
    req.resource = item;
    next();
  } catch (error) {
    next(error);
  }
};

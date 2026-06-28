const Contact = require('../models/Contact');
const Interaction = require('../models/Interaction');
const Attachment = require('../models/Attachment');
const { relationshipService } = require('../services/relationshipService');
const { searchService } = require('../services/searchService');
const { activityService } = require('../services/activityService');

exports.index = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const query = { userId: req.user._id };
    if (req.query.search) query.$or = searchService.buildContactQuery(req.query.search);
    if (req.query.status) query.status = req.query.status;
    if (req.query.favorite) query.favorite = req.query.favorite === 'true';
    const sortField = req.query.sort || 'createdAt';
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const contacts = await Contact.find(query).sort({ [sortField]: sortOrder }).skip((page - 1) * limit).limit(limit);
    const count = await Contact.countDocuments(query);
    res.render('layouts/main', { page: 'contacts/index', title: 'Contacts', contacts, page, pages: Math.ceil(count / limit), query: req.query });
  } catch (error) {
    next(error);
  }
};

exports.show = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, userId: req.user._id });
    const interactions = await Interaction.find({ contactId: contact._id, userId: req.user._id }).sort({ createdAt: -1 });
    const attachments = await Attachment.find({ contactId: contact._id, userId: req.user._id });
    res.render('layouts/main', { page: 'contacts/show', title: 'Contact Details', contact, interactions, attachments });
  } catch (error) {
    next(error);
  }
};

exports.new = (req, res) => res.render('layouts/main', { page: 'contacts/new', title: 'New Contact' });

exports.create = async (req, res, next) => {
  try {
    const payload = { ...req.body, userId: req.user._id };
    payload.relationshipScore = relationshipService.calculate(payload);
    payload.favorite = req.body.favorite === 'on';
    payload.pinned = req.body.pinned === 'on';
    const contact = await Contact.create(payload);
    await activityService.log(req.user._id, 'created', 'Contact', contact._id, { name: `${contact.firstName} ${contact.lastName}` });
    req.flash('success', 'Contact created');
    res.redirect('/contacts');
  } catch (error) {
    next(error);
  }
};

exports.edit = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, userId: req.user._id });
    res.render('layouts/main', { page: 'contacts/edit', title: 'Edit Contact', contact });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    payload.relationshipScore = relationshipService.calculate(payload);
    payload.favorite = req.body.favorite === 'on';
    payload.pinned = req.body.pinned === 'on';
    const contact = await Contact.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, payload, { new: true });
    await activityService.log(req.user._id, 'updated', 'Contact', contact._id, { name: `${contact.firstName} ${contact.lastName}` });
    req.flash('success', 'Contact updated');
    res.redirect('/contacts');
  } catch (error) {
    next(error);
  }
};

exports.destroy = async (req, res, next) => {
  try {
    const contact = await Contact.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    await activityService.log(req.user._id, 'deleted', 'Contact', contact._id);
    req.flash('success', 'Contact removed');
    res.redirect('/contacts');
  } catch (error) {
    next(error);
  }
};

exports.uploadAttachment = async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) {
      req.flash('error', 'No file uploaded');
      return res.redirect('back');
    }
    const attachment = await Attachment.create({
      userId: req.user._id,
      contactId: req.params.id,
      filename: file.filename,
      path: `/uploads/${file.filename}`,
      mimetype: file.mimetype,
      size: file.size
    });
    await activityService.log(req.user._id, 'uploaded_attachment', 'Contact', req.params.id, { attachmentId: attachment._id });
    req.flash('success', 'Attachment uploaded');
    res.redirect(`/contacts/${req.params.id}`);
  } catch (error) {
    next(error);
  }
};

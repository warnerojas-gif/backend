const Category = require('../models/Category');
const { validationResult } = require('express-validator');

exports.create = async (req, res, next) => {
  try {
    const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, description } = req.body;
    const exists = await Category.findOne({ name });
    if (exists) return res.status(400).json({ msg: 'Categoría ya existe' });
    const cat = await Category.create({ name, description });
    res.status(201).json(cat);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const cats = await Category.find();
    res.json(cats);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cat) return res.status(404).json({ msg: 'No encontrado' });
    res.json(cat);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Eliminado' });
  } catch (err) { next(err); }
};

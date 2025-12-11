const Product = require('../models/Product');
const { validationResult } = require('express-validator');

exports.create = async (req, res, next) => {
  try {
    const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice, q, page = 1, perPage = 20 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (minPrice) filter.price = { ...(filter.price||{}), $gte: Number(minPrice) };
    if (maxPrice) filter.price = { ...(filter.price||{}), $lte: Number(maxPrice) };
    if (q) filter.title = { $regex: q, $options: 'i' };
    const skip = (Number(page)-1) * Number(perPage);
    const products = await Product.find(filter).populate('category').skip(skip).limit(Number(perPage));
    const total = await Product.countDocuments(filter);
    res.json({ total, page: Number(page), perPage: Number(perPage), products });
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('category');
    if (!product) return res.status(404).json({ msg: 'No encontrado' });
    res.json(product);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(!product) return res.status(404).json({ msg: 'No encontrado' });
    res.json(product);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Eliminado' });
  } catch (err) { next(err); }
};

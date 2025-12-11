const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const productCtrl = require('../controllers/product.controller');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');

router.get('/', productCtrl.list);
router.get('/:id', productCtrl.get);
router.post('/', auth, role(['admin']), [
  body('title').notEmpty(),
  body('price').isFloat({ gt: 0 }),
  body('stock').isInt({ min: 0 })
], productCtrl.create);
router.put('/:id', auth, role(['admin']), productCtrl.update);
router.delete('/:id', auth, role(['admin']), productCtrl.remove);

module.exports = router;

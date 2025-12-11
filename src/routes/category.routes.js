const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const categoryCtrl = require('../controllers/category.controller');
const auth = require('../middlewares/auth.middleware'); // ya deberías tenerlo
const role = require('../middlewares/role.middleware');

router.get('/', categoryCtrl.list);
router.post('/', auth, role(['admin']), [ body('name').notEmpty().withMessage('Nombre requerido') ], categoryCtrl.create);
router.put('/:id', auth, role(['admin']), categoryCtrl.update);
router.delete('/:id', auth, role(['admin']), categoryCtrl.remove);

module.exports = router;

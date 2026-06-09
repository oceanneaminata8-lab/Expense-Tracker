// src/routes/category.routes.js
const router = require('express').Router();
const auth   = require('../middleware/auth');
const ctrl   = require('../controllers/category.controller');

router.use(auth); // all category routes require auth

router.get('/',    ctrl.list);
router.post('/',   ctrl.create);
router.get('/:id', ctrl.getOne);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;

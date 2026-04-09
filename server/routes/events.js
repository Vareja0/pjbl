const express = require('express');
const router = express.Router();
const controller = require('../controllers/eventsController');
const { validateEvent } = require('../middleware/validate');

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', validateEvent, controller.create);
router.put('/:id', validateEvent, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;

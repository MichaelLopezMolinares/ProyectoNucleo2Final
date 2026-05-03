const express = require('express');
const router = express.Router();
const taskController = require('../controller/GrupoController');

// CRUD Routes
router.post('/', taskController.create);

router.get('/consultarUsuarios', taskController.getAll);

module.exports = router;
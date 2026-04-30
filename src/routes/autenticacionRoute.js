const router = require('express').Router();
const { loginController } = require('../controllers/autenticacionController');

router.post('/login', loginController);

module.exports = router;
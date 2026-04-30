const router = require('express').Router();
const controller = require('../controllers/usuarioController');
const { verificarToken, soloAdmin } = require('../middleware/autenticacion');

router.get('/me', verificarToken, controller.getId);                        
router.get('/', verificarToken, soloAdmin, controller.getTodos);              
router.post('/', verificarToken, soloAdmin, controller.crearUsuario);             
router.put('/:id', verificarToken, soloAdmin, controller.actualizarUsuario);           
router.delete('/:id', verificarToken, soloAdmin, controller.eliminarUsuario);        

module.exports = router;
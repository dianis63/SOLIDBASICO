const svc = require('../services/usuarioService');

async function getTodos(req, res) {
  try {
    res.json(await svc.obtenerTodos());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getId(req, res) {
  try {
    res.json(await svc.obtenerPorId(req.usuario.id));
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

async function crearUsuario(req, res) {
  try {
    const { nombre, email, password, rol } = req.body;
    if (!nombre || !email || !password)
      return res.status(400).json({ error: 'Nombre, email y contraseña son requeridos' });

    res.status(201).json(await svc.crear(nombre, email, password, rol));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function actualizarUsuario(req, res) {
  try {
    const { nombre, email, password, rol,activo } = req.body;
    const campos = {};
    if (nombre) campos.nombre = nombre;
    if (email) campos.email = email;
    if (password) campos.password = password;
    if (rol) campos.rol = rol;
    if (activo !== undefined) campos.activo = activo; 
    res.json(await svc.actualizar(req.params.id, campos));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function eliminarUsuario(req, res) {
  try {
    await svc.eliminar(req.params.id);
    res.json({ mensaje: 'Usuario eliminado correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { getTodos, getId,crearUsuario,actualizarUsuario,eliminarUsuario};
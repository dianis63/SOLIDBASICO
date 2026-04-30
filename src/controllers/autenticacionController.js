const jwt = require('jsonwebtoken');
const { login } = require('../services/autenticacionService');

async function loginController(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });

    const usuario = await login(email, password);

    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, usuario });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}

module.exports = { loginController };
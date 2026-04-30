require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' })); 
app.use(express.json());

app.use('/api/autenticacion', require('./routes/autenticacionRoute'));
app.use('/api/usuarios', require('./routes/usuariosRoute'));

app.get('/', (req, res) => res.json({ ok: true, mensaje: 'API funcionando' }));

app.listen(process.env.PORT || 3000, () =>
  console.log(`API corriendo en http://localhost:${process.env.PORT || 3000}`)
);

const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

router.post('/login', async (req, res) => {
  try {
    const { email, cedula } = req.body;
    if (!email || !cedula) {
      return res.status(400).json({ ok: false, message: 'Email y cédula son obligatorios.' });
    }
    const usuario = await Usuario.findOne({ email, cedula });
    if (!usuario) {
      return res.status(401).json({ ok: false, message: 'Credenciales inválidas.' });
    }
    return res.json({
      ok: true,
      user: { nombre: usuario.nombre, email: usuario.email }
    });
  } catch (err) {
    console.error('Error en /api/login:', err);
    return res.status(500).json({ ok: false, message: 'Error del servidor.' });
  }
});

module.exports = router;

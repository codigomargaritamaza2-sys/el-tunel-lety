import express from 'express';

const app = express();
app.use(express.json());
app.use(express.static('public'));
// let usuarios = [];

import pool from './db.js';

app.post('/registro', async (req, res) => {
  const { nombre, correo, contraseña } = req.body;

  if (!nombre || !correo || !contraseña) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  try {
    const resultado = await pool.query(
      'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING id, nombre',
      [nombre, correo, contraseña]
    );
    res.status(201).json({ mensaje: `¡Bienvenido, ${resultado.rows[0].nombre}!` });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Ese correo ya está registrado' });
    }
    res.status(500).json({ error: 'Error del servidor' });
  }
});

app.post('/login', async (req, res) => {
  const { correo, contraseña } = req.body;

  const resultado = await pool.query(
    'SELECT * FROM usuarios WHERE correo = $1',
    [correo]
  );
  const usuario = resultado.rows[0];

  if (!usuario || usuario.contraseña !== contraseña) {
    return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
  }

  res.json({ mensaje: `Bienvenido de vuelta, ${usuario.nombre}` });
});

app.listen(3000, () => console.log('El Túnel en http://localhost:3000'));
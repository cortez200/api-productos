const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');

// CREAR
router.post('/', async (req, res) => {
  try {
    const producto = new Producto(req.body);
    await producto.save();
    res.status(201).json(producto);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear producto' });
  }
});

// LISTAR
router.get('/', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// OBTENER POR ID
router.get('/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.status(404).json({ error: 'No encontrado' });
    res.json(producto);
  } catch {
    res.status(400).json({ error: 'ID inválido' });
  }
});

// ACTUALIZAR
router.put('/:id', async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!producto) return res.status(404).json({ error: 'No encontrado' });
    res.json(producto);
  } catch {
    res.status(400).json({ error: 'Error al actualizar' });
  }
});

// ELIMINAR
router.delete('/:id', async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);
    if (!producto) return res.status(404).json({ error: 'No encontrado' });
    res.json({ mensaje: 'Eliminado correctamente' });
  } catch {
    res.status(400).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;
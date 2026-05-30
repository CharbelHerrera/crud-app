const express = require('express');
const router = express.Router();
const db = require('../database');

// GET todos
router.get('/', (req, res) => {
    try {
        const productos = db.prepare(
            'SELECT * FROM productos ORDER BY id DESC'
        ).all();

        res.json(productos);

    } catch (err) {
        res.status(500).json({
            error: 'Error al obtener productos'
        });
    }
});

// POST crear
router.post('/', (req, res) => {

    const {
        nombre,
        precio,
        categoria,
        stock
    } = req.body;

    if (!nombre || !precio || !categoria) {
        return res.status(400).json({
            error: 'Campos obligatorios'
        });
    }

    try {

        const r = db.prepare(
            `
            INSERT INTO productos
            (nombre, precio, categoria, stock)
            VALUES (?, ?, ?, ?)
            `
        ).run(
            nombre,
            precio,
            categoria,
            stock || 0
        );

        const nuevo = db.prepare(
            'SELECT * FROM productos WHERE id=?'
        ).get(r.lastInsertRowid);

        res.status(201).json(nuevo);

    } catch (err) {

        res.status(500).json({
            error: 'Error al crear'
        });

    }

});

// PUT actualizar
router.put('/:id', (req, res) => {

    const {
        nombre,
        precio,
        categoria,
        stock
    } = req.body;

    try {

        db.prepare(
            `
            UPDATE productos
            SET nombre=?, precio=?, categoria=?, stock=?
            WHERE id=?
            `
        ).run(
            nombre,
            precio,
            categoria,
            stock,
            req.params.id
        );

        const actualizado = db.prepare(
            'SELECT * FROM productos WHERE id=?'
        ).get(req.params.id);

        res.json(actualizado);

    } catch (err) {

        res.status(500).json({
            error: 'Error al actualizar'
        });

    }

});

// DELETE eliminar
router.delete('/:id', (req, res) => {

    try {

        db.prepare(
            'DELETE FROM productos WHERE id=?'
        ).run(req.params.id);

        res.json({
            mensaje: 'Producto eliminado'
        });

    } catch (err) {

        res.status(500).json({
            error: 'Error al eliminar'
        });

    }

});

module.exports = router;
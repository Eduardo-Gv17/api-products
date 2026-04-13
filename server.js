const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3000;

app.use(express.json());


const db = new sqlite3.Database('./almacen.db', (err) => {
    if (err) console.error(err.message);
    console.log('Base de datos conectada.');
});

db.run(`CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    precio REAL
)`);


app.get('/productos', (req, res) => {
    db.all("SELECT * FROM productos", [], (err, rows) => {
        res.json(rows);
    });
});

app.post('/productos', (req, res) => {
    const { nombre, precio } = req.body;
    db.run(`INSERT INTO productos (nombre, precio) VALUES (?, ?)`, [nombre, precio], function(err) {
        res.send(`Producto creado con ID: ${this.lastID}`);
    });
});

app.delete('/productos/:id', (req, res) => {
    db.run(`DELETE FROM productos WHERE id = ?`, req.params.id, function(err) {
        res.send(`Producto eliminado`);
    });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor Node corriendo en puerto ${port}`);
});
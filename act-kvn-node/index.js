const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./api/routes/usuarios');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        message: '¡Hola desde Express!',
        version: '1.0.0',
        endpoints: {
            usuarios: '/api/usuarios'
        }
    });
});

// Rutas de la API
app.use('/api/usuarios', usuariosRoutes);

// Mantenemos las rutas originales para compatibilidad con las pruebas anteriores
app.post('/usuarios', (req, res) => {
    const usuario = req.body;
    res.status(201).json({ 
        mensaje: 'Usuario creado',
        usuario 
    });
});

app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const datos = req.body;
    res.json({ 
        mensaje: `Usuario ${id} actualizado`,
        datos 
    });
});

app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    res.json({ mensaje: `Usuario ${id} eliminado` });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

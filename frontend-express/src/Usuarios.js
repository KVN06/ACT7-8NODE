import { useEffect, useState } from 'react';
import axios from 'axios';

function Usuarios() {
    const [mensaje, setMensaje] = useState('');
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Obtener mensaje de bienvenida del servidor
        axios.get('http://localhost:3000/')
            .then(res => {
                setMensaje(res.data.message);
            })
            .catch(err => {
                console.error('Error obteniendo mensaje:', err);
                setError('Error conectando con el servidor');
            });

        // Obtener lista de usuarios
        axios.get('http://localhost:3000/api/usuarios')
            .then(res => {
                setUsuarios(res.data.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error obteniendo usuarios:', err);
                setError('Error obteniendo usuarios');
                setLoading(false);
            });
    }, []);

    if (error) {
        return (
            <div style={{ padding: '20px', color: 'red' }}>
                <h2>Error:</h2>
                <p>{error}</p>
                <p>Asegúrate de que el servidor Express esté ejecutándose en http://localhost:3000</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Conexión Frontend-Backend</h1>
            <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
                <h3>Mensaje del servidor:</h3>
                <p><strong>{mensaje || 'Cargando...'}</strong></p>
            </div>

            <div>
                <h3>Lista de Usuarios:</h3>
                {loading ? (
                    <p>Cargando usuarios...</p>
                ) : (
                    <div>
                        {usuarios.length > 0 ? (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {usuarios.map(usuario => (
                                    <li key={usuario.id} style={{ 
                                        padding: '10px', 
                                        margin: '5px 0', 
                                        backgroundColor: '#e8f4fd', 
                                        borderRadius: '5px',
                                        border: '1px solid #d1ecf1'
                                    }}>
                                        <strong>ID:</strong> {usuario.id} | 
                                        <strong> Nombre:</strong> {usuario.nombre} | 
                                        <strong> Email:</strong> {usuario.email}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No hay usuarios disponibles</p>
                        )}
                    </div>
                )}
            </div>

            <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#d4edda', borderRadius: '5px' }}>
                <h4>✅ Conexión exitosa entre React y Express</h4>
                <p>El frontend React se está comunicando correctamente con el backend Express.</p>
                <p><strong>Backend:</strong> http://localhost:3000</p>
                <p><strong>Frontend:</strong> http://localhost:3001 (React Dev Server)</p>
            </div>
        </div>
    );
}

export default Usuarios;

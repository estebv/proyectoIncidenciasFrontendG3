import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!nombre.trim() || !rol.trim()) {
      setError('Debe ingresar un nombre y un rol.');
      return;
    }
    const user = { nombre: nombre.trim(), rol: rol.trim() };
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/dashboard');
  };

  return (
    <div className="page-container">
      <div className="card auth-card">
        <h1>Iniciar sesión</h1>
        <p>Ingresa tu nombre y rol para acceder al panel.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Nombre
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Ana" />
          </label>
          <label>
            Rol
            <input value={rol} onChange={(e) => setRol(e.target.value)} placeholder="Ej: Administrador" />
          </label>
          {error && <p className="alert error">{error}</p>}
          <button type="submit" className="button button-primary">Ingresar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;

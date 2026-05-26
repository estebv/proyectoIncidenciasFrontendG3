import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import IncidenceForm from '../components/IncidenceForm';
import { crearIncidencia, eliminarIncidencia, obtenerIncidencias, actualizarIncidencia } from '../services/api';

function getUser() {
  const saved = localStorage.getItem('user');
  return saved ? JSON.parse(saved) : null;
}

function Dashboard() {
  const navigate = useNavigate();
  const [incidencias, setIncidencias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedIncidencia, setSelectedIncidencia] = useState(null);

  const user = useMemo(() => getUser(), []);

  const cargarIncidencias = async () => {
    setLoading(true);
    setFetchError('');
    try {
      const data = await obtenerIncidencias();
      setIncidencias(data);
    } catch (error) {
      setFetchError('No se pudieron cargar las incidencias. Intenta de nuevo más tarde.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    cargarIncidencias();
  }, [navigate, user]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleEdit = (incidencia) => {
    setSelectedIncidencia(incidencia);
    setShowForm(true);
  };

  const handleDelete = async (incidencia) => {
    const result = await Swal.fire({
      title: '¿Eliminar incidencia?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        await eliminarIncidencia(incidencia.id);
        setIncidencias((current) => current.filter((item) => item.id !== incidencia.id));
        Swal.fire('Eliminada', 'La incidencia fue eliminada correctamente.', 'success');
      } catch (error) {
        Swal.fire('Error', 'No se pudo eliminar la incidencia.', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSave = async (data) => {
    setSaving(true);
    try {
      if (selectedIncidencia) {
        const updated = await actualizarIncidencia(selectedIncidencia.id, data);
        setIncidencias((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        Swal.fire('Actualizado', 'La incidencia fue actualizada.', 'success');
      } else {
        const created = await crearIncidencia(data);
        setIncidencias((current) => [created, ...current]);
        Swal.fire('Creada', 'La incidencia fue creada correctamente.', 'success');
      }
      setShowForm(false);
      setSelectedIncidencia(null);
    } catch (error) {
      Swal.fire('Error', 'No se pudo guardar la incidencia. Intenta más tarde.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-container">
      <div className="header-row">
        <div>
          <h1>Panel de incidencias</h1>
          <p>Bienvenido{user ? `, ${user.nombre} (${user.rol})` : ''}.</p>
        </div>
        <div className="header-actions">
          <button className="button button-secondary" onClick={() => { setSelectedIncidencia(null); setShowForm(true); }}>
            Nueva incidencia
          </button>
          <button className="button button-ghost" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>

      {fetchError && <p className="alert error">{fetchError}</p>}
      {loading && <div className="loader">Cargando incidencias...</div>}

      {!loading && incidencias.length === 0 && (
        <div className="empty-state card">
          <p>No hay incidencias registradas aún. Crea una nueva para comenzar.</p>
        </div>
      )}

      {!loading && incidencias.length > 0 && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Estado</th>
                <th>Prioridad</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {incidencias.map((incidencia) => (
                <tr key={incidencia.id}>
                  <td>{incidencia.titulo}</td>
                  <td>{incidencia.estado}</td>
                  <td>{incidencia.prioridad}</td>
                  <td>{incidencia.descripcion}</td>
                  <td className="actions-cell">
                    <button className="button button-small" onClick={() => handleEdit(incidencia)}>
                      Editar
                    </button>
                    <button className="button button-small button-danger" onClick={() => handleDelete(incidencia)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <IncidenceForm
          incidencia={selectedIncidencia}
          onCancel={() => { setShowForm(false); setSelectedIncidencia(null); }}
          onSave={handleSave}
          saving={saving}
        />
      )}
    </div>
  );
}

export default Dashboard;

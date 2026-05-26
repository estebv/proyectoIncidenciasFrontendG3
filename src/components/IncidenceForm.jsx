import { useState } from 'react';

const estados = ['Pendiente', 'En Progreso', 'Resuelto'];
const prioridades = ['Baja', 'Media', 'Alta'];

function IncidenceForm({ incidencia, onCancel, onSave, saving }) {
  const [titulo, setTitulo] = useState(incidencia?.titulo ?? '');
  const [descripcion, setDescripcion] = useState(incidencia?.descripcion ?? '');
  const [estado, setEstado] = useState(incidencia?.estado ?? 'Pendiente');
  const [prioridad, setPrioridad] = useState(incidencia?.prioridad ?? 'Media');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!titulo.trim() || !descripcion.trim()) {
      setError('Titulo y descripcion son obligatorios.');
      return;
    }
    setError('');
    onSave({ titulo: titulo.trim(), descripcion: descripcion.trim(), estado, prioridad });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>{incidencia ? 'Editar incidencia' : 'Nueva incidencia'}</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Título
            <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
          </label>
          <label>
            Descripción
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={4} />
          </label>
          <label>
            Estado
            <select value={estado} onChange={(e) => setEstado(e.target.value)}>
              {estados.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Prioridad
            <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
              {prioridades.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          {error && <p className="alert error">{error}</p>}
          <div className="actions-row">
            <button type="button" className="button" onClick={onCancel} disabled={saving}>Cancelar</button>
            <button type="submit" className="button button-primary" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default IncidenceForm;

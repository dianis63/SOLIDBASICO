import { createSignal } from 'solid-js';
import { token } from '../store/autenticacion';

const API = 'http://localhost:3000/api';

interface Props {
  onClose: () => void;
  onGuardado: () => void;
}

export default function ModalCrear(props: Props) {
  const [nombre, setNombre] = createSignal<string>('');
  const [email, setEmail] = createSignal<string>('');
  const [password, setPassword] = createSignal<string>('');
  const [rol, setRol] = createSignal<string>('usuario');
  const [error, setError] = createSignal<string>('');
  const [cargando, setCargando] = createSignal<boolean>(false);

  async function handleSubmit(e: Event) {
    e.preventDefault();
    setError('');

    if (!nombre()) return setError('Nombre requerido');
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre())) return setError('El nombre solo puede contener letras');
    if (!email()) return setError('Email requerido');
    if (!/\S+@\S+\.\S+/.test(email())) return setError('Email inválido');
    if (!password()) return setError('Contraseña requerida');
    if (password().length < 6) return setError('Mínimo 6 caracteres');

    setCargando(true);
    try {
      const res = await fetch(`${API}/usuarios`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token()}`
        },
        body: JSON.stringify({ nombre: nombre(), email: email(), password: password(), rol: rol() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      props.onGuardado();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div class="modal-overlay" onClick={props.onClose}>
      <div class="modal-box" onClick={e => e.stopPropagation()}>
        <h3>Nuevo Usuario</h3>
        <form onSubmit={handleSubmit}>
          <div class="form-group">
            <label>Nombre</label>
            <input
              value={nombre()}
              onInput={e => setNombre(e.currentTarget.value)}
              placeholder="Nombre completo"
            />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input
              value={email()}
              onInput={e => setEmail(e.currentTarget.value)}
              placeholder="correo@ejemplo.com"
            />
          </div>
          <div class="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={password()}
              onInput={e => setPassword(e.currentTarget.value)}
              placeholder="••••••••"
            />
          </div>
          <div class="form-group">
            <label>Rol</label>
            <select value={rol()} onChange={e => setRol(e.currentTarget.value)}>
              <option value="usuario">Usuario</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {error() && <p class="error-msg">{error()}</p>}
          <div class="modal-actions">
            <button type="button" class="btn-cancelar" onClick={props.onClose}>Cancelar</button>
            <button type="submit" disabled={cargando()}>
              {cargando() ? 'Guardando...' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
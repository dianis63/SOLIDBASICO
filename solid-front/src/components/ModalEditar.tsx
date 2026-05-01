import { createSignal, onMount } from 'solid-js';
import { token } from '../store/autenticacion';

const API = 'http://localhost:3000/api';

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: string;
  activo: boolean;
}

interface Props {
  usuario: Usuario;
  onClose: () => void;
  onGuardado: () => void;
}

export default function ModalEditar(props: Props) {
  const [nombre, setNombre] = createSignal<string>('');
  const [email, setEmail] = createSignal<string>('');
  const [password, setPassword] = createSignal<string>('');
  const [rol, setRol] = createSignal<string>('usuario');
  const [activo, setActivo] = createSignal<boolean>(true);
  const [error, setError] = createSignal<string>('');
  const [cargando, setCargando] = createSignal<boolean>(false);

  onMount(() => {
    setNombre(props.usuario.nombre);
    setEmail(props.usuario.email);
    setRol(props.usuario.rol);
    setActivo(props.usuario.activo);
  });

  async function handleSubmit(e: Event) {
    e.preventDefault();
    setError('');

    if (!nombre()) return setError('Nombre requerido');
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre())) return setError('El nombre solo puede contener letras');
    if (!email()) return setError('Email requerido');
    if (password() && password().length < 6) return setError('Mínimo 6 caracteres');

    const body: Record<string, unknown> = {
      nombre: nombre(),
      email: email(),
      rol: rol(),
      activo: activo()
    };
    if (password()) body.password = password();

    setCargando(true);
    try {
      const res = await fetch(`${API}/usuarios/${props.usuario.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token()}`
        },
        body: JSON.stringify(body)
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
        <h3>Editar Usuario</h3>
        <form onSubmit={handleSubmit}>
          <div class="form-group">
            <label>Nombre</label>
            <input
              value={nombre()}
              onInput={e => {
                const soloLetras = e.currentTarget.value.replace(/[0-9]/g, '');
                setNombre(soloLetras);
              }}
              placeholder="Nombre completo"
            />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input value={email()} onInput={e => setEmail(e.currentTarget.value)} />
          </div>
          <div class="form-group">
            <label>Nueva Contraseña <span class="hint">(vacío = no cambiar)</span></label>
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
          <div class="form-group toggle-group">
            <span>Estado de cuenta</span>
            <label class="toggle">
              <input
                type="checkbox"
                checked={activo()}
                onChange={e => setActivo(e.currentTarget.checked)}
              />
              <span class="toggle-slider" />
            </label>
            <span class={activo() ? 'estado-activo' : 'estado-inactivo'}>
              {activo() ? 'Activo' : 'Inactivo'}
            </span>
          </div>
          {error() && <p class="error-msg">{error()}</p>}
          <div class="modal-actions">
            <button type="button" class="btn-cancelar" onClick={props.onClose}>Cancelar</button>
            <button type="submit" disabled={cargando()}>
              {cargando() ? 'Guardando...' : 'Actualizar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
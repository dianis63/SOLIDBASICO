import { createSignal } from 'solid-js';
import { guardarSesion, token } from '../store/autenticacion';

const API = 'http://localhost:3000/api';

export default function LoginForm() {
  const [email, setEmail] = createSignal<string>('');
  const [password, setPassword] = createSignal<string>('');
  const [error, setError] = createSignal<string>('');
  const [cargando, setCargando] = createSignal<boolean>(false);

  async function handleSubmit(e: Event) {
    e.preventDefault();
    setError('');
    
    if (!email()) return setError('El email es requerido');
    if (!/\S+@\S+\.\S+/.test(email())) return setError('Formato de email inválido');
    if (!password()) return setError('La contraseña es requerida');
    if (password().length < 6) return setError('Mínimo 6 caracteres');

    setCargando(true);
    try {
      const res = await fetch(`${API}/autenticacion/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email(), password: password() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      guardarSesion(data.token, data.usuario);
      setEmail('');
      setPassword('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setCargando(false);
    }
  }

  const sesionActiva = () => !!token(); 

  return (
    <div class="login-card">
      <h2>Iniciar Sesión</h2>

      {/*  mensaje cuando ya hay sesión */}
      {sesionActiva() && (
        <p class="sesion-activa-msg">Sesión iniciada</p>
      )}

      <form onSubmit={handleSubmit}>
        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="correo@ejemplo.com"
            value={email()}
            onInput={e => setEmail(e.currentTarget.value)}
            disabled={sesionActiva()} 
          />
        </div>
        <div class="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password()}
            onInput={e => setPassword(e.currentTarget.value)}
            disabled={sesionActiva()} 
          />
        </div>
        {error() && <p class="error-msg">{error()}</p>}
        <button type="submit" disabled={cargando() || sesionActiva()}>
          {sesionActiva() ? 'Ya estás logueado' : cargando() ? 'Ingresando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
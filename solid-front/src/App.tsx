import { Show } from 'solid-js';
import { token, usuario, cerrarSesion } from './store/autenticacion';
import LoginForm from './components/LoginForm';
import TablaUsuarios from './components/TablaUsuarios';

export default function App() {
  return (
    <div class="app-layout">
      <header class="app-header">
        <h1>Sistema de Usuarios</h1>
        <Show when={token()}>
          <div class="header-info">
            <span>{usuario()?.nombre} — <strong>{usuario()?.rol}</strong></span>
            <button class="btn-logout" onClick={cerrarSesion}>Cerrar sesión</button>
          </div>
        </Show>
      </header>

      <main class="app-main dos-columnas">
  <div class="columna-login">
    <LoginForm />
  </div>
  <div class="columna-tabla">
    <Show when={token()} fallback={
      <div class="sin-sesion">
        <p>Inicia sesión para ver los usuarios</p>
      </div>
    }>
      <TablaUsuarios />
    </Show>
  </div>
</main>
    </div>
  );
}
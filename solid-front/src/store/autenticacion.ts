import { createSignal } from 'solid-js';

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: string;
  activo: boolean;
}

const [token, setToken] = createSignal<string | null>(
  localStorage.getItem('token') || null
);
const [usuario, setUsuario] = createSignal<Usuario | null>(
  JSON.parse(localStorage.getItem('usuario') || 'null')
);

function guardarSesion(t: string, u: Usuario) {
  localStorage.setItem('token', t);
  localStorage.setItem('usuario', JSON.stringify(u));
  setToken(t);
  setUsuario(u);
}

function cerrarSesion() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  setToken(null);
  setUsuario(null);
}

export { token, usuario, guardarSesion, cerrarSesion };
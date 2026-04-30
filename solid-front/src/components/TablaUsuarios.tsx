import { createSignal, createResource, Show, For } from 'solid-js';
import { token, usuario } from '../store/autenticacion';
import ModalCrear from './ModalCrear';
import ModalEditar from './ModalEditar';

const API = 'http://localhost:3000/api';

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: string;
  activo: boolean;
  creado_en: string;
}

export default function TablaUsuarios() {
  const esAdmin = () => usuario()?.rol === 'admin';

  const fetchData = async (): Promise<Usuario[]> => {
  // leer directo del localStorage para asegurar el valor
  const usuarioGuardado = JSON.parse(localStorage.getItem('usuario') || 'null');
  const tokenGuardado = localStorage.getItem('token');
  
  const url = usuarioGuardado?.rol === 'admin' 
    ? `${API}/usuarios` 
    : `${API}/usuarios/me`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${tokenGuardado}` }
  });
  const data = await res.json();
  return Array.isArray(data) ? data : [data];
};

  const [datos, { refetch }] = createResource<Usuario[]>(fetchData);

  const [mostrarCrear, setMostrarCrear] = createSignal<boolean>(false);
  const [usuarioEditar, setUsuarioEditar] = createSignal<Usuario | null>(null);

  async function eliminar(id: string) {
    if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;
    try {
      const res = await fetch(`${API}/usuarios/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token()}` }
      });
      if (!res.ok) throw new Error('Error al eliminar');
      refetch();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error desconocido');
    }
  }

  return (
    <div class="tabla-container">
      <div class="tabla-header">
        <h3>{esAdmin() ? 'Gestión de Usuarios' : 'Mi Información'}</h3>
        <Show when={esAdmin()}>
          <button class="btn-crear" onClick={() => setMostrarCrear(true)}>
            + Nuevo Usuario
          </button>
        </Show>
      </div>

      <Show when={datos.loading}>
        <p class="cargando">Cargando datos...</p>
      </Show>

      <Show when={datos.error}>
        <p class="error-msg">Error al cargar los datos</p>
      </Show>

      <Show when={datos()}>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Fecha registro</th>
              <Show when={esAdmin()}>
                <th>Acciones</th>
              </Show>
            </tr>
          </thead>
          <tbody>
            <For each={datos()}>
              {(u) => (
                <tr>
                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td>
                    <span class={`badge ${u.rol === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                      {u.rol}
                    </span>
                  </td>
                  <td>
                    <span class={`badge ${u.activo ? 'badge-activo' : 'badge-inactivo'}`}>
                      {u.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>{new Date(u.creado_en).toLocaleDateString('es-SV')}</td>
                  <Show when={esAdmin()}>
                    <td class="acciones">
                      <button class="btn-editar" onClick={() => setUsuarioEditar(u)}>
                        Editar
                      </button>
                      <button class="btn-eliminar" onClick={() => eliminar(u.id)}>
                        Eliminar
                      </button>
                    </td>
                  </Show>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </Show>

      <Show when={mostrarCrear()}>
        <ModalCrear
          onClose={() => setMostrarCrear(false)}
          onGuardado={() => { setMostrarCrear(false); refetch(); }}
        />
      </Show>

      <Show when={usuarioEditar() !== null}>
        <ModalEditar
          usuario={usuarioEditar()!}
          onClose={() => setUsuarioEditar(null)}
          onGuardado={() => { setUsuarioEditar(null); refetch(); }}
        />
      </Show>
    </div>
  );
}
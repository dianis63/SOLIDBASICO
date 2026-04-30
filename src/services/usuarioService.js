const supabase = require('../db');

const CAMPOS = 'id, nombre, email, rol,activo, creado_en';

async function obtenerTodos() {
  const { data, error } = await supabase
    .from('usuarios')
    .select(CAMPOS)
    .order('creado_en', { ascending: false });
  if (error) throw error;
  return data;
}

async function obtenerPorId(id) {
  const { data, error } = await supabase
    .from('usuarios')
    .select(CAMPOS)
    .eq('id', id)
    .single();
  if (error) throw new Error('Usuario no encontrado');
  return data;
}

async function crear(nombre, email, password, rol = 'usuario') {
  const { data: hashed, error: hashError } = await supabase
    .rpc('hashear_password', { pwd: password });
  if (hashError) throw hashError;

  const { data, error } = await supabase
    .from('usuarios')
    .insert([{ nombre, email, password: hashed, rol }])
    .select(CAMPOS)
    .single();
  if (error) throw new Error(error.message.includes('unique') ? 'El email ya está registrado' : error.message);
  return data;
}

async function actualizar(id, campos) {
  if (campos.password) {
    const { data: hashed } = await supabase
      .rpc('hashear_password', { pwd: campos.password });
    campos.password = hashed;
  }

  const { data, error } = await supabase
    .from('usuarios')
    .update(campos)
    .eq('id', id)
    .select(CAMPOS)
    .single();
  if (error) throw error;
  return data;
}

async function eliminar(id) {
  const { error } = await supabase
    .from('usuarios')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
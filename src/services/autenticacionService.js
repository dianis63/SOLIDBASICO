const supabase = require('../db');

async function login(email, password) {
  const { data: usuario, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('email', email)
    .single();

  console.log('Usuario encontrado:', usuario);  
  console.log('Error BD:', error);              

  if (error || !usuario) throw new Error('Credenciales inválidas');

  if (!usuario.activo) throw new Error('Tu cuenta está desactivada');

  const { data: passwordValida, error: err2 } = await supabase.rpc('verificar_password', {
    input_password: password,
    hashed: usuario.password
  });

  console.log('Password valida:', passwordValida);  
  console.log('Error RPC:', err2);                  

  if (err2 || !passwordValida) throw new Error('Credenciales inválidas');

  const { password: _, ...usuarioSinPassword } = usuario;
  return usuarioSinPassword;
}

module.exports = { login };
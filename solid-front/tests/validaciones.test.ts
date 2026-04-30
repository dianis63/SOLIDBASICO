import { describe, it, expect } from 'vitest';

// Estas son las mismas validaciones que usas en LoginForm.tsx
function validarEmail(email: string): string {
  if (!email) return 'El email es requerido';
  if (!/\S+@\S+\.\S+/.test(email)) return 'Formato de email inválido';
  return '';
}

function validarPassword(password: string): string {
  if (!password) return 'La contraseña es requerida';
  if (password.length < 6) return 'Mínimo 6 caracteres';
  return '';
}

describe('Validaciones del formulario de login', () => {
  it('debe fallar si el email está vacío', () => {
    expect(validarEmail('')).toBe('El email es requerido');
  });

  it('debe fallar si el email es inválido', () => {
    expect(validarEmail('noesuncorreo')).toBe('Formato de email inválido');
  });

  it('debe pasar con email válido', () => {
    expect(validarEmail('admin@test.com')).toBe('');
  });

  it('debe fallar si la contraseña está vacía', () => {
    expect(validarPassword('')).toBe('La contraseña es requerida');
  });

  it('debe fallar si la contraseña tiene menos de 6 caracteres', () => {
    expect(validarPassword('123')).toBe('Mínimo 6 caracteres');
  });

  it('debe pasar con contraseña válida', () => {
    expect(validarPassword('admin123')).toBe('');
  });
});
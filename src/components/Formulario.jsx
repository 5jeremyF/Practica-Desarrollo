import React, { useState } from 'react';

const s = {
  wrapper: {
    maxWidth: 420,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    border: '0.5px solid #e0e0e0',
  },
  header: {
    background: '#7F77DD',
    padding: '2rem 2rem 1.5rem',
    textAlign: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    background: '#AFA9EC',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem',
    fontSize: 26,
    color: '#26215C',
  },
  headerTitle: { margin: '0 0 4px', fontSize: 20, fontWeight: 500, color: '#fff' },
  headerSub: { margin: 0, fontSize: 13, color: '#CECBF6' },
  body: { background: '#fff', padding: '1.75rem 2rem' },
  field: { marginBottom: '1.1rem' },
  labelBase: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 12,
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 7,
  },
  labelPurple: { color: '#534AB7' },
  labelGreen:  { color: '#0F6E56' },
  labelCoral:  { color: '#993C1D' },
  inputBase: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 14px',
    borderRadius: 10,
    fontSize: 14,
    color: '#1a1a1a',
    outline: 'none',
    background: '#fafafa',
  },
  inputDefault: { border: '1.5px solid #e8e8e8' },
  inputValid:   { border: '1.5px solid #1D9E75', background: '#fff' },
  inputInvalid: { border: '1.5px solid #D85A30', background: '#fff' },
  errorText: { fontSize: 12, color: '#993C1D', marginTop: 5 },
  btn: {
    width: '100%',
    padding: 12,
    border: 'none',
    borderRadius: 10,
    background: '#7F77DD',
    color: '#fff',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    marginTop: 4,
  },
  tags: { display: 'flex', gap: 8, justifyContent: 'center', marginTop: '1.25rem' },
  tagBase: { fontSize: 11, padding: '4px 10px', borderRadius: 20, fontWeight: 500 },
  tagPurple: { background: '#EEEDFE', color: '#3C3489' },
  tagGreen:  { background: '#EAF3DE', color: '#27500A' },
  tagTeal:   { background: '#E1F5EE', color: '#085041' },
  successWrap: { textAlign: 'center', padding: '1.5rem 0' },
  successCircle: {
    width: 64, height: 64, borderRadius: '50%',
    background: '#E1F5EE',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 1rem', fontSize: 28, color: '#1D9E75',
  },
  successTitle: { fontSize: 18, fontWeight: 500, color: '#1a1a1a', margin: '0 0 6px' },
  successSub:   { fontSize: 13, color: '#888', margin: '0 0 1.25rem' },
  btnOut: {
    background: 'transparent',
    border: '1.5px solid #7F77DD',
    color: '#534AB7',
    borderRadius: 10,
    padding: '9px 22px',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
  },
};

function Formulario() {
  const [form, setForm] = useState({ nombre: '', correo: '', password: '' });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const validar = (name, value) => {
    if (name === 'nombre') {
      if (!value.trim()) return 'El nombre es obligatorio.';
      if (value.trim().length < 3) return 'Mínimo 3 caracteres.';
    }
    if (name === 'correo') {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) return 'El correo es obligatorio.';
      if (!regex.test(value)) return 'Formato de correo inválido.';
    }
    if (name === 'password') {
      if (!value) return 'La contraseña es obligatoria.';
      if (value.length < 8) return 'Mínimo 8 caracteres.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrores({ ...errores, [name]: validar(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = {
      nombre: validar('nombre', form.nombre),
      correo: validar('correo', form.correo),
      password: validar('password', form.password),
    };
    setErrores(nuevosErrores);
    if (!Object.values(nuevosErrores).some(Boolean)) setEnviado(true);
  };

  const getInputStyle = (field) => ({
    ...s.inputBase,
    ...(errores[field] ? s.inputInvalid : form[field] ? s.inputValid : s.inputDefault),
  });

  if (enviado) {
    return (
      <div style={s.wrapper}>
        <div style={s.header}>
          <div style={s.avatar}>👤</div>
          <h3 style={s.headerTitle}>Crear cuenta</h3>
          <p style={s.headerSub}>Completa el formulario para registrarte</p>
        </div>
        <div style={s.body}>
          <div style={s.successWrap}>
            <div style={s.successCircle}>✓</div>
            <p style={s.successTitle}>¡Registro exitoso!</p>
            <p style={s.successSub}>Bienvenido, <strong>{form.nombre}</strong></p>
            <button
              style={s.btnOut}
              onClick={() => { setForm({ nombre: '', correo: '', password: '' }); setEnviado(false); }}
            >
              Nuevo registro
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={s.wrapper}>
      <div style={s.header}>
        <div style={s.avatar}>👤</div>
        <h3 style={s.headerTitle}>Crear cuenta</h3>
        <p style={s.headerSub}>Completa el formulario para registrarte</p>
      </div>

      <div style={s.body}>
        <form onSubmit={handleSubmit} noValidate>
          <div style={s.field}>
            <label style={{ ...s.labelBase, ...s.labelPurple }}>Nombre</label>
            <input type="text" name="nombre" style={getInputStyle('nombre')}
              placeholder="Tu nombre completo" value={form.nombre} onChange={handleChange} />
            {errores.nombre && <div style={s.errorText}>{errores.nombre}</div>}
          </div>

          <div style={s.field}>
            <label style={{ ...s.labelBase, ...s.labelGreen }}>Correo electrónico</label>
            <input type="email" name="correo" style={getInputStyle('correo')}
              placeholder="ejemplo@correo.com" value={form.correo} onChange={handleChange} />
            {errores.correo && <div style={s.errorText}>{errores.correo}</div>}
          </div>

          <div style={s.field}>
            <label style={{ ...s.labelBase, ...s.labelCoral }}>Contraseña</label>
            <input type="password" name="password" style={getInputStyle('password')}
              placeholder="Mínimo 8 caracteres" value={form.password} onChange={handleChange} />
            {errores.password && <div style={s.errorText}>{errores.password}</div>}
          </div>

          <button type="submit" style={s.btn}>Registrarse</button>

          <div style={s.tags}>
            <span style={{ ...s.tagBase, ...s.tagPurple }}>✓ Seguro</span>
            <span style={{ ...s.tagBase, ...s.tagGreen }}>✓ Gratis</span>
            <span style={{ ...s.tagBase, ...s.tagTeal }}>⚡ Rápido</span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Formulario;
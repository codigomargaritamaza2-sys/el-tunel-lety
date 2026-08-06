const formRegistro = document.getElementById('formRegistro');
const mensajeRegistro = document.getElementById('mensajeRegistro');

formRegistro.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        nombre: document.getElementById('regNombre').value,
        correo: document.getElementById('regCorreo').value,
        contraseña: document.getElementById('regContraseña').value
    };

    const res = await fetch('/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const resultado = await res.json();

    if (res.ok) {
        mensajeRegistro.textContent = resultado.mensaje;
        formRegistro.reset();
    } else {
        mensajeRegistro.textContent = resultado.error;
    }
});

const formLogin = document.getElementById('formLogin');
const mensajeLogin = document.getElementById('mensajeLogin');

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();

  const datos = {
    correo: document.getElementById('loginCorreo').value,
    contraseña: document.getElementById('loginContraseña').value
  };

  const res = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  const resultado = await res.json();

  if (res.ok) {
    mensajeLogin.textContent = resultado.mensaje;
  } else {
    mensajeLogin.textContent = resultado.error;
  }
});
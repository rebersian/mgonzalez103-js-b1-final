const poblacionSelect = document.getElementById('poblacion');
const codigoPostalInput = document.getElementById('codigoPostal');
var poblaciones = [];

// Cargar poblaciones en el combo al cargar la página
async function cargarPoblaciones() {
    const select = document.getElementById("poblacion");

    const module = await import('./datos.js');
    poblaciones = module.poblaciones || [];

    // Llenar el select automáticamente
    poblaciones.forEach(p => {
        const option = document.createElement("option");
        option.value = p.poblacion;
        option.textContent = p.poblacion;
        select.appendChild(option);
    });

    // Rellenar el código postal al seleccionar
    select.addEventListener("change", function() {
        const seleccionado = poblaciones.find(p => p.poblacion === this.value);
        document.getElementById("codigoPostal").value = seleccionado ? seleccionado.codigoPostal : "";
    });
}

// Buscar población al ingresar código postal
codigoPostalInput.addEventListener('blur', function() {
    const codigo = this.value.trim();
    if (codigo) {
        const poblacion = poblaciones.find(p => p.codigoPostal === codigo);
        if (poblacion) {
            poblacionSelect.value = poblacion.poblacion;
            document.getElementById('errorCodigoPostal').textContent = '';
        } else {
            document.getElementById('errorCodigoPostal').textContent = 'Código postal no válido';
        }
    }
});

// Validaciones
function validarFormulario() {
    let valido = true;
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    // Validar campos obligatorios
    if (!document.getElementById('nombre').value.trim()) {
        document.getElementById('errorNombre').textContent = 'El nombre es obligatorio';
        valido = false;
    }

    if (!document.getElementById('apellidos').value.trim()) {
        document.getElementById('errorApellidos').textContent = 'Los apellidos son obligatorios';
        valido = false;
    }

    if (!document.getElementById('direccion').value.trim()) {
        document.getElementById('errorDireccion').textContent = 'La dirección es obligatoria';
        valido = false;
    }

    if (!document.getElementById('usuario').value.trim()) {
        document.getElementById('errorUsuario').textContent = 'El usuario es obligatorio';
        valido = false;
    } else if (usuarioExiste(document.getElementById('usuario').value.trim())) {
        document.getElementById('errorUsuario').textContent = 'El usuario ya está registrado';
        valido = false;
    }

    if (!validarcorreoElectronico(document.getElementById('correoElectronico').value.trim())) {
        document.getElementById('errorcorreoElectronico').textContent = 'correoElectronico no válido';
        valido = false;
    }

    if (!validarTelefono(document.getElementById('telefono').value.trim())) {
        document.getElementById('errorTelefono').textContent = 'Teléfono no válido';
        valido = false;
    }

    if (!poblacionSelect.value) {
        document.getElementById('errorPoblacion').textContent = 'Seleccione una población';
        valido = false;
    }

    if (!validarContrasenya(document.getElementById('contrasenya').value)) {
        document.getElementById('errorContrasenya').textContent = 'Mínimo 8 caracteres, letras, números y 2 caracteres especiales';
        valido = false;
    }
    return valido;
}

/* Funciones de validación - INI */
function validarcorreoElectronico(correoElectronico) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correoElectronico);
}

function validarTelefono(telefono) {
    const regex = /^\d{9,}$/;
    return regex.test(telefono);
}

function validarContrasenya(contrasenya) {
    if (contrasenya.length < 8) return false;
    const tieneLetra = /[a-zA-Z]/.test(contrasenya);
    const tieneNumero = /\d/.test(contrasenya);
    const caracteresEspeciales = contrasenya.match(/[!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?]/g);
    return tieneLetra && tieneNumero && caracteresEspeciales && caracteresEspeciales.length >= 2;
}

function usuarioExiste(usuario) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    return usuarios.some(u => u.usuario === usuario);
}
/* Funciones de validación - FIN */

/**
 * GUARDAR NUEVO USUARIO
 * Validar y guardar nuevo usuario en localStorage, luego redirigir a login
 */
document.querySelector('.btn-save')?.addEventListener('click', function(e) {
    e.preventDefault();

    if (validarFormulario()) {
        const nuevoUsuario = {
            nombre: document.getElementById('nombre').value.trim(),
            apellidos: document.getElementById('apellidos').value.trim(),
            direccion: document.getElementById('direccion').value.trim(),
            poblacion: poblacionSelect.options[poblacionSelect.selectedIndex].text,
            codigoPostal: document.getElementById('codigoPostal').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            correoElectronico: document.getElementById('correoElectronico').value.trim(),
            usuario: document.getElementById('usuario').value.trim(),
            contrasenya: document.getElementById('contrasenya').value   
        };

        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        alert('Usuario registrado correctamente');
        window.location.href = '../html/loginUsuario.html';
    }
});

cargarPoblaciones();
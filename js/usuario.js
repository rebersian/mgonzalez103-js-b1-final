class Usuario {
    // nombre, apellidos, dirección, población, código postal, teléfono, correo electrónico, usuario, contraseña
    constructor(nombre, apellidos, direccion, poblacion, codigoPostal, telefono, correoElectronico, usuario, contrasenya) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.direccion = direccion;
        this.poblacion = poblacion;
        this.codigoPostal = codigoPostal;
        this.telefono = telefono;
        this.correoElectronico = correoElectronico;
        this.usuario = usuario;
        this.contrasenya = contrasenya;
    }
    
    getNombre() {
        return this.nombre;
    }

    setNombre(nombre) {
        this.nombre = nombre;
    }

    getApellidos() {
        return this.apellidos;
    }

    setApellidos(apellidos) {
        this.apellidos = apellidos;
    }

    getDireccion() {
        return this.direccion;
    }

    setDireccion(direccion) {
        this.direccion = direccion;
    }

    getPoblacion() {
        return this.poblacion;
    }

    setPoblacion(poblacion) {
        this.poblacion = poblacion;
    }

    getCodigoPostal() {
        return this.codigoPostal;
    }

    setCodigoPostal(codigoPostal) {
        this.codigoPostal = codigoPostal;
    }

    getTelefono() {
        return this.telefono;
    }

    setTelefono(telefono) {
        this.telefono = telefono;
    }

    getCorreoElectronico() {
        return this.correoElectronico;
    }

    setCorreoElectronico(correoElectronico) {
        this.correoElectronico = correoElectronico;
    }

    getUsuario() {
        return this.usuario;
    }

    setUsuario(usuario) {
        this.usuario = usuario;
    }

    getContrasenya() {
        return this.contrasenya;
    }

    setContrasenya(contrasenya) {
        this.contrasenya = contrasenya;
    }
}
    
// Validacion de usuario
function validarUsuario(usuarioObj, usuario, contrasenya) {
    let valido = usuarioObj.usuario === usuario && usuarioObj.contrasenya === contrasenya;
    return valido;
}

/**
 * ON CLICK para validar usuario y contraseña en login
 */
document.querySelector('.btn-show').addEventListener('click', function(e) {
    e.preventDefault();
    
    const usuario = document.getElementById('usuario').value;
    const contrasenya = document.getElementById('contrasenya').value;
    
    // Obtener datos del localStorage
    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios'));
    const usuarioValido = usuariosGuardados.filter(u => validarUsuario(u, usuario, contrasenya)).length>0?true:false;

    if (usuarioValido) {
        const usuarioConectado = localStorage.setItem('usuarioConectado', usuario);
        window.location.href = 'productos.html';
    } else {
        alert('Usuario o contraseña incorrectos');
    }
});
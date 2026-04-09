class Lista {
    constructor(usuario, fecha, productos = []) {
        this.usuario = usuario;
        this.fecha = fecha;
        this.productos = productos;
    }

    getUsuario() {
        return this.usuario;
    }

    setUsuario(usuario) {
        this.usuario = usuario;
    }

    getFecha() {
        return this.fecha;
    }

    setFecha(fecha) {
        this.fecha = fecha;
    }

    getProductos() {
        return this.productos;
    }

    setProductos(productos) {
        this.productos = productos;
    }
}

// Obtener origen para saber si mostrar lista consultada o lista en curso
let origen = localStorage.getItem("origen");
const contenedor = document.getElementById('contenedorLista');
var lista = [];

// recuperamos la lista y modificamos el titulo de la pantalla segun si es la consultada o la que se está editando
if (origen === "listaConsultada") {
    lista = JSON.parse(localStorage.getItem('listaConsultada'));
    document.getElementById('titulo').textContent = `Consulta de lista`;
} else if (origen === "listaEnCurso"){
    const usuarioConectado = localStorage.getItem('usuarioConectado') || 'anonimo';
    lista = JSON.parse(localStorage.getItem(`listaEnCurso_${usuarioConectado}`));
} 

if (!lista) {
    contenedor.textContent = "No hay lista consultada.";
} else {
    // Montaje de la lista de la compra consultada
    const titulo = document.createElement('h2');
    titulo.textContent = `Fecha: ${lista.fecha}`;
    contenedor.appendChild(titulo);

    const ul = document.createElement('ul');

    lista.items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} - Cantidad: ${item.cantidad}`;
        ul.appendChild(li);
    });

    contenedor.appendChild(ul);
}
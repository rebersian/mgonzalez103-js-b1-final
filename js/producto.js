class Producto {
    constructor(nombre, tipo, enlace) {
        this.nombre = nombre;
        this.tipo = tipo;
        this.enlace = enlace;
    }

    getNombre() {
        return this.nombre;
    }

    setNombre(nombre) {
        this.nombre = nombre;
    }

    getTipo() {
        return this.tipo;
    }

    setTipo(tipo) {
        this.tipo = tipo;
    }

    getEnlace() {
        return this.enlace;
    }

    setEnlace(enlace) {
        this.enlace = enlace;
    }
}

const productoGrid = document.getElementById('productsGrid');
const tiposContainer = document.querySelector('.categories');

const prods = [];
let listaCompra = [];

const usuarioConectado = localStorage.getItem('usuarioConectado') || 'anonimo';
const clave = `listaEnCurso_${usuarioConectado}`;

// Si hay una lista en curso para el usuario, la cargamos al iniciar la página
if (localStorage.getItem(clave)!=='' && localStorage.getItem(clave) !== null) {
    let listaEnCurso = JSON.parse(localStorage.getItem(clave)) || [];
    listaEnCurso.items.forEach(producto => {
        listaCompra.push({ nombre: producto.nombre, cantidad: producto.cantidad });
    });  
}

// Carga de productos en pantalla según categoría seleccionada
function cargarProductos(tipoSeleccionado) {
    productoGrid.innerHTML = '';
    const itemsCategoria = prods.filter(producto => producto.getTipo() === tipoSeleccionado);

    if (itemsCategoria.length === 0) {
        productoGrid.textContent = 'No hay productos para este tipo.';
        return;
    }

    itemsCategoria.forEach(producto => {
        const itemProducto = document.createElement('div');
        itemProducto.className = 'itemProducto';

        const imagen = document.createElement('img');
        imagen.src = producto.getEnlace();
        imagen.alt = producto.getNombre();

        const nombre = document.createElement('p');
        nombre.textContent = producto.getNombre();

        // evento on click para cada producto, que pide cantidad y guarda en lista de la sesión
        itemProducto.addEventListener('click', () => {
            let cantidad = prompt(`Introduce la cantidad de "${producto.getNombre()}"`, 1);
            cantidad = parseInt(cantidad);
            if (!cantidad || cantidad < 1) cantidad = 1;

            // Guardar en lista de la sesión
            const existente = listaCompra.find(p => p.nombre === producto.getNombre());
            if (existente) {
                existente.cantidad += cantidad;
            } else {
                listaCompra.push({ nombre: producto.getNombre(), cantidad });
            }
        });

        itemProducto.appendChild(imagen);
        itemProducto.appendChild(nombre);
        productoGrid.appendChild(itemProducto);
    });
}

/**
 * ON CLICK para cada categoria de productos
 */
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tipo = btn.dataset.category;
        cargarProductos(tipo);
    });
});

/**
 * CARGAR PRODUCTOS en la carga de pantalla
 */
async function cargaProductos() {
    try {
        const module = await import('./datos.js');
        const datos = module.productos || module.default || [];
        datos.forEach(item => {
            prods.push(new Producto(item.nombre, item.tipo, item.enlace));
        });
    } catch (error) {
        console.error('Error cargando productos:', error);
    }
};

/**
 * BOTON GUARDAR
 * Listener y funcion para botón guardar lista. 
 * Validamos si hay productos
 * Obtenemos el usuario conectado para recuperar las listas del usuario guardadas, montamos la clave con listaCompra+usuarioConectado
 * Guardamos la lista con fecha y los items, y lo guardamos en localStorage.
 * Limpiamos la lista actual y mostramos mensaje de éxito.
 */ 
document.querySelector('.btn-save')?.addEventListener('click', function(e) {
    if (listaCompra.length === 0) {
        alert('No hay productos seleccionados.');
        return;
    }
    const usuarioConectado = localStorage.getItem('usuarioConectado') || 'anonimo';
    const clave = `listaCompra_${usuarioConectado}`;
    const fecha = new Date().toLocaleString();
    const listasGuardadas = JSON.parse(localStorage.getItem(clave)) || [];
    listasGuardadas.push({ fecha, items: listaCompra });
    localStorage.setItem(clave, JSON.stringify(listasGuardadas));

    alert('Lista guardada con éxito.');
    listaCompra = [];
    localStorage.setItem(`listaEnCurso_${usuarioConectado}`, '');
});

/**
 * BOTON MOSTRAR
 * Listener y función para botón mostrar. Validamos si hay productos en la lista, si no hay mostramos mensaje.
 */
document.querySelector('.btn-show')?.addEventListener('click', function(e) {
    if (listaCompra.length === 0) {
        alert('No hay productos seleccionados.');
        return;
    }

    const usuarioConectado = localStorage.getItem('usuarioConectado') || 'anonimo';
    const clave = `listaCompra_${usuarioConectado}`;
    const fecha = new Date().toLocaleString();
    const listaEnCurso = [];
    const itemsListaEnCurso = [];

    listaCompra.forEach(producto => {
        itemsListaEnCurso.push({ nombre: producto.nombre, cantidad: producto.cantidad });
    });
    
    localStorage.setItem(`listaEnCurso_${usuarioConectado}`, JSON.stringify({ fecha, items: itemsListaEnCurso }));
    localStorage.setItem("origen", "listaEnCurso");

    window.location.href = 'lista.html';
});
cargaProductos();
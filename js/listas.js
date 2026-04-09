const listasContainer = document.getElementById('listasContainer');

// Obtener listas del localStorage
const usuarioConectado = localStorage.getItem('usuarioConectado') || 'anonimo';
const clave = `listaCompra_${usuarioConectado}`;

const listasGuardadas = JSON.parse(localStorage.getItem(clave)) || [];

if (listasGuardadas.length === 0) {
    listasContainer.textContent = "No hay listas guardadas.";
} else {
    listasGuardadas.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    const ul = document.createElement('ul');
    ul.className = 'listas-ul';

    // montamos la lista de las listas guardadas, con un botón para consultar cada una de ellas
    listasGuardadas.forEach((lista, index) => {
        const li = document.createElement('li');

        const header = document.createElement('div');
        header.className = 'header';

        const spanFecha = document.createElement('span');
        spanFecha.textContent = lista.fecha;

        const btnAbrir = document.createElement('button');
        btnAbrir.textContent = 'Abrir lista';
        btnAbrir.dataset.index = index;

        // añadimos el evento para consultar la lista
        btnAbrir.addEventListener('click', () => {
            const index = btnAbrir.dataset.index;
            const lista = listasGuardadas[index];
            localStorage.setItem('listaConsultada', JSON.stringify(lista));
            window.location.href = 'lista.html';
        });
        btnAbrir.classList.add('category-btn');

        header.appendChild(spanFecha);
        header.appendChild(btnAbrir);
        li.appendChild(header);

        ul.appendChild(li);
    });

    listasContainer.appendChild(ul);
    localStorage.setItem("origen", "listaConsultada");
}
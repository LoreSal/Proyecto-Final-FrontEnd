
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function actualizarContador() {
    const contador = carrito.reduce((acc, prod) => acc + prod.cantidad, 0);
    document.querySelector('.carrito a').textContent = `Carrito (${contador})`;
}

function agregarAlCarrito(nombre, precio) {
    const productoExistente = carrito.find(p => p.nombre === nombre);
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    guardarCarrito();
    actualizarContador();
    mostrarCarrito(); 
}

function eliminarProducto(nombre) {
    carrito = carrito.filter(p => p.nombre !== nombre);
    guardarCarrito();
    actualizarContador();
    mostrarCarrito();
}

function cambiarCantidad(nombre, nuevaCantidad) {
    const producto = carrito.find(p => p.nombre === nombre);
    if (producto) {
        producto.cantidad = parseInt(nuevaCantidad);
        if (producto.cantidad <= 0) eliminarProducto(nombre);
        else {
            guardarCarrito();
            actualizarContador();
            mostrarCarrito();
        }
    }
}

function mostrarCarrito() {
    let contenedor = document.getElementById('lista-carrito');
    if (!contenedor) return;

    contenedor.innerHTML = '';
    let total = 0;

    carrito.forEach(producto => {
        const fila = document.createElement('tr');
        const totalProd = producto.precio * producto.cantidad;
        total += totalProd;

        fila.innerHTML = `
        <td>${producto.nombre}</td>
        <td>$${producto.precio}</td>
        <td><input type="number" min="1" value="${producto.cantidad}" onchange="cambiarCantidad('${producto.nombre}', this.value)"></td>
        <td>$${totalProd}</td>
        <td><button onclick="eliminarProducto('${producto.nombre}')">Eliminar</button></td>
      `;
        contenedor.appendChild(fila);
    });

    document.getElementById('total-carrito').textContent = `$${total}`;
}


document.querySelectorAll('.producto').forEach(card => {
    const nombre = card.querySelector('h3').textContent;
    const precioTexto = card.querySelector('.precio').textContent.replace('$', '').replace('.', '').replace('.', '');
    const precio = parseInt(precioTexto);

    const boton = card.querySelector('button');
    boton.addEventListener('click', () => {
        agregarAlCarrito(nombre, precio);
    });
});


if (document.getElementById('lista-carrito')) {
    mostrarCarrito();
}

actualizarContador();

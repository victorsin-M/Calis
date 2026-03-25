// Seleccionar todas las imágenes de la galería
const imagenes = document.querySelectorAll('.galeria-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const cerrar = document.getElementById('cerrar');

// Al hacer clic en una imagen
imagenes.forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('activo');
  });
});

// Al hacer clic en la X
cerrar.addEventListener('click', () => {
  lightbox.classList.remove('activo');
});

// Al hacer clic fuera de la imagen
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('activo');
  }
});

// Filtro por categoría
const botones = document.querySelectorAll('.filtro-btn');
const tarjetas = document.querySelectorAll('.tarjeta');

botones.forEach(btn => {
    btn.addEventListener('click', () => {
        const filtro = btn.dataset.filtro;

        botones.forEach(b => b.classList.remove('activo')); // ← corregido
        btn.classList.add('activo');                         // ← corregido

        tarjetas.forEach(tarjeta => {
            if (filtro === 'todos' || tarjeta.dataset.categoria === filtro) {
                tarjeta.style.display = 'block';
            } else {
                tarjeta.style.display = 'none';
            }
        });
    });
});

// Filtro por precio
const filtroPrecio = document.getElementById('filtro-precio');
const grid = document.querySelector('.catalogo-grid');

filtroPrecio.addEventListener('change', () => {
    const orden = filtroPrecio.value;
    const arrayTarjetas = Array.from(tarjetas);

    arrayTarjetas.sort((a, b) => {
        const precioA = parseFloat(a.dataset.precio);
        const precioB = parseFloat(b.dataset.precio);

        if (orden === 'menor') {
            return precioA - precioB;
        } else if (orden === 'mayor') {
            return precioB - precioA;
        }
        return 0;
    });

    arrayTarjetas.forEach(t => grid.appendChild(t));
});

// Carrito
let carrito = [];

const carritoIcono = document.getElementById('carrito-icono');
const carritoPanel = document.getElementById('carrito-panel');
const carritoLista = document.getElementById('carrito-lista');
const carritoTotal = document.getElementById('carrito-total');
const carritoContador = document.getElementById('carrito-contador');
const btnVaciar = document.getElementById('btn-vaciar');
const btnComprar = document.getElementById('btn-comprar');
const botonesAgregar = document.querySelectorAll('.btn-agregar');

// 1. Abrir/cerrar panel
carritoIcono.addEventListener('click', () => {
  if (carritoPanel.style.display === 'block') {
    carritoPanel.style.display = 'none';
  } else {
    carritoPanel.style.display = 'block';
  }
});

// 2. Al hacer clic en "Agregar"
botonesAgregar.forEach(btn => {
  btn.addEventListener('click', () => {
    const nombre = btn.dataset.nombre;
    const precio = parseFloat(btn.dataset.precio);
    carrito.push({ nombre, precio });
    actualizarCarrito();
  });
});

// 3. Función para renderizar el carrito
function actualizarCarrito() {
  carritoLista.innerHTML = '';

  carrito.forEach((producto) => {
    const elemento = document.createElement('li');
    elemento.textContent = `${producto.nombre} - $${producto.precio.toFixed(2)}`;
    carritoLista.appendChild(elemento);
  });

  const total = carrito.reduce((suma, p) => suma + p.precio, 0);
  carritoTotal.textContent = `Total: $${total.toFixed(2)}`;
  carritoContador.textContent = carrito.length;
}

// 4. Botón Vaciar
btnVaciar.addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});

// 5. Botón Comprar
btnComprar.addEventListener('click', () => {
  if (carrito.length === 0) {
    alert('Tu carrito está vacío');
  } else {
    const totalFinal = carrito.reduce((suma, p) => suma + p.precio, 0);
    alert(`¡Gracias por tu compra! Total: $${totalFinal.toFixed(2)}`);
    carrito = [];
    actualizarCarrito();
    carritoPanel.style.display = 'none';
  }
});
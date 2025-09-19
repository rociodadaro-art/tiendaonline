// Array de productos disponibles (se cargará desde JSON)
let productos = [];

// Array del carrito de compras
let carrito = [];

// Referencias a elementos del DOM
const productosContainer = document.getElementById('products-container');
const cartSection = document.getElementById('cart-section');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartContainer = document.getElementById('cart-container');
const emptyCart = document.getElementById('empty-cart');
const totalAmount = document.getElementById('total-amount');
const checkoutBtn = document.getElementById('checkout-btn');
const clearCartBtn = document.getElementById('clear-cart');
const loginBtn = document.querySelector('.login-btn');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', async function () {
    await cargarProductos();
    mostrarProductos();
    actualizarCarrito();

    eventListeners();

    function eventListeners() {
        checkoutBtn.addEventListener('click', procederPago);
        clearCartBtn.addEventListener('click', mostrarModalVaciarCarrito);
        loginBtn.addEventListener('click', mostrarModalLogin);
    }

    // TODO: Agregar event listeners para los botones
    // PISTA: checkoutBtn necesita un evento 'click' que llame a una función para procesar el pago
    // PISTA: clearCartBtn necesita un evento 'click' que llame a mostrarModalVaciarCarrito()
    // PISTA: loginBtn necesita un evento 'click' que llame a mostrarModalLogin()
    // NOTA: Las funciones de modales ya están implementadas al final del archivo
});

// Función para cargar productos desde JSON
async function cargarProductos() {
    try {
        const response = await fetch('https://xp8qpg8w-3000.brs.devtunnels.ms/products');
        productos = await response.json();
    } catch (error) {
        console.error('Error cargando productos:', error);
        // Productos de respaldo en caso de error
        productos = [
            {
                id: 1,
                nombre: "Producto de ejemplo",
                precio: 99.99,
                descripcion: "Error cargando productos desde JSON",
                imagen: "📦"
            }
        ];
    }
}

// Función para mostrar los productos en la página
function mostrarProductos() {
    productosContainer.innerHTML = '';
    
    productos.products.forEach(products => {
        const productoCard = document.createElement('div');
        productoCard.className = 'product-card';

        productoCard.innerHTML = `
            <div class="product-image">${crearImagenProducto(products)}</div>
            <div class="product-info">
                <h3 class="product-name">${products.name}</h3>
                <p class="product-description">${products.description}</p>
                <div class="product-price">$${products.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="agregarAlCarrito(${products.id})">
                    Agregar al Carrito
                </button>
            </div>
        `;

        productosContainer.appendChild(productoCard);
    });
}

// TODO: Función para agregar un producto al carrito
function agregarAlCarrito(productoId) {
    let  pro = productos.products.find(p => p.id === productoId);
    let carritoItem = carrito.find(item => item.id === productoId);
    if (carritoItem) {
        carritoItem.cantidad++;
    } else {
        carrito.push({ ...pro, cantidad: 1 });
    }
    actualizarCarrito();
    mostrarMensaje('se agrego al carrito');
    // PISTA: Necesitas buscar el producto en el array 'productos' usando el productoId
    // PISTA: Verifica si el producto ya existe en el carrito
    // PISTA: Si existe, incrementa la cantidad; si no existe, agrégalo con cantidad 1
    // PISTA: No olvides llamar actualizarCarrito() al final
    // PISTA: Puedes usar mostrarMensaje() para notificar al usuario
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {

    let totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    cartCount.textContent = totalItems;


    // TODO: Actualizar contador del carrito en el header
    // PISTA: Calcula el total de items sumando todas las cantidades
    // PISTA: Actualiza el textContent del elemento cartCount

    // TODO: Actualizar el total del precio
    actualizarTotal();

    // Limpiar contenido anterior
    cartItems.innerHTML = '';


    // TODO: Mostrar mensaje de carrito vacío o los productos
    // PISTA: Si carrito.length === 0, mostrar emptyCart y ocultar cartContainer
    // PISTA: Si hay productos, hacer lo contrario

    if (carrito.length === 0) {
        cartContainer.style.display = 'none';
        emptyCart.style.display = 'block';

        // TODO: Implementar lógica para carrito vacío
        return;

    }
    cartContainer.style.display = 'block';
    emptyCart.style.display = 'none';

    // TODO: Mostrar items del carrito
    // PISTA: Recorre el array carrito con forEach
    // PISTA: Para cada item, crea un div con clase 'cart-item'
    // PISTA: Incluye botones para cambiar cantidad y eliminar

    carrito.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';

        cartItem.innerHTML = `
            <div class="cart-item-header">
                <div class="cart-item-image">${crearImagenCarrito(item)}</div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="cambiarCantidad(${item.id}, -1)">-</button>
                <input type="number" class="quantity-input" value="${item.cantidad}" 
                       onchange="actualizarCantidad(${item.id}, this.value)" min="1">
                <button class="quantity-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
            </div>
            <div class="item-total">
                Total: $${(item.price * item.cantidad).toFixed(2)}
            </div>
        `;

        cartItems.appendChild(cartItem);
    });
}

// TODO: Función para cambiar la cantidad de un producto
function cambiarCantidad(productoId, cambio) {

    let item = carrito.find(i => i.id === productoId);
    if (item) {
        item.cantidad += cambio;
        if (item.cantidad <= 0) {
            eliminarDelCarrito(productoId);
        } else {
            actualizarCarrito();
        }
    }

    // PISTA: Busca el item en el carrito usando find()
    // PISTA: Suma el cambio a la cantidad actual
    // PISTA: Si la cantidad queda <= 0, elimina el producto del carrito
    // PISTA: Llama a actualizarCarrito() para refrescar la vista
}

// TODO: Función para actualizar cantidad directamente desde el input
function actualizarCantidad(productoId, nuevaCantidad) {

    nuevaCantidad = parseInt(nuevaCantidad);
    let item = carrito.find(i => i.id === productoId);
    if (item) {
        item.cantidad = nuevaCantidad;
        if (item.cantidad <= 0) {
        } eliminarDelCarrito(productoId);
        actualizarCarrito();
    }




    // PISTA: Convierte nuevaCantidad a entero con parseInt()
    // PISTA: Busca el item y actualiza su cantidad
    // PISTA: Si la cantidad es <= 0, elimina el producto
}

// TODO: Función para eliminar un producto del carrito
function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    actualizarCarrito();
    mostrarMensaje('Producto eliminado del carrito');

    // PISTA: Usa filter() para crear un nuevo array sin el producto a eliminar
    // PISTA: Actualiza el array carrito con el resultado del filter
    // PISTA: Llama a actualizarCarrito()
}

// Función para actualizar el total del carrito
function actualizarTotal() {



    // TODO: Calcular el total sumando precio * cantidad de cada item
    // PISTA: Usa reduce() para sumar todos los subtotales
    // PISTA: Actualiza el textContent de totalAmount con el resultado
    // Reemplaza esto con tu cálculo const total =0
    const total = carrito.reduce((sum, item) => sum + item.price * item.cantidad, 0);
    totalAmount.textContent = total.toFixed(2);


}

// TODO: Función para proceder al pago (básica)
function procederPago() {

    if (carrito.length === 0) {
        mostrarMensaje('El carrito está vacío');
        return;
    } mostrarModal({
        icono: '💳',
        titulo: 'Confirmar compra',
        mensaje: `El total de su compra es $${carrito.reduce((sum, item) => sum + item.price * item.cantidad, 0).toFixed(2)}.\n¿Desea proceder al pago?`,
        textoConfirmar: 'Sí, pagar',
        textoCancel: 'Cancelar',
        onConfirmar: () => {
            carrito = [];
            actualizarCarrito();
            mostrarMensaje('¡Compra realizada con éxito!');
        }
    });

    // PISTA: Verifica que el carrito no esté vacío
    // PISTA: Puedes usar mostrarModal() para mostrar información de la compra
    // PISTA: O usar alert() para una versión más simple
    // PISTA: Pregunta al usuario si confirma la compra
    // PISTA: Si confirma, vacía el carrito y muestra mensaje de éxito
}

// TODO: Función para vaciar todo el carrito
function vaciarCarrito() {

    carrito = [];
    actualizarCarrito();
    mostrarMensaje('El carrito ha sido vaciado');

    // PISTA: Asigna un array vacío a la variable carrito
    // PISTA: Llama a actualizarCarrito() para refrescar la vista
}

/* 
 * EJERCICIOS PARA LOS ALUMNOS:
 * 
 * 1. Implementar la función agregarAlCarrito()
 * 2. Completar la función actualizarCarrito()
 * 3. Implementar cambiarCantidad() y actualizarCantidad()
 * 4. Crear la función eliminarDelCarrito()
 * 5. Completar la función actualizarTotal()
 * 6. Implementar procederPago() con confirmación
 * 7. Agregar la función vaciarCarrito()
 * 8. Conectar los event listeners en la inicialización
 * 
 * FUNCIONALIDADES ADICIONALES (OPCIONALES):
 * - Agregar funcionalidad de búsqueda de productos
 * - Implementar persistencia con localStorage
 * - Agregar animaciones y mensajes de confirmación
 * - Validaciones de entrada del usuario
 */

// FUNCIONES AUXILIARES PARA MODALES Y MENSAJES (YA IMPLEMENTADAS)

// Funciones auxiliares para manejo de imágenes

// Función para crear imagen de producto con fallback
function crearImagenProducto(producto) {
    // Si tiene imagen de archivo, intentar cargarla
    if (producto.imagen && producto.imagen.startsWith('./public/images/')) {
        return `<img src="${producto.imagen}" alt="${producto.nombre}" onerror="mostrarFallbackProducto(this, '${producto.imagenFallback || '📦'}')">`;
    }
    // Si no, mostrar el fallback (emoji o imagen original)
    return `<div class="product-image-fallback">${producto.imagenFallback || producto.imagen || '📦'}</div>`;
}

// Función para crear imagen de carrito con fallback
function crearImagenCarrito(item) {
    // Si tiene imagen de archivo, intentar cargarla
    if (item.imagen && item.imagen.startsWith('./public/images/')) {
        return `<img src="${item.imagen}" alt="${item.nombre}" onerror="mostrarFallbackCarrito(this, '${item.imagenFallback || '📦'}')">`;
    }
    // Si no, mostrar el fallback (emoji o imagen original)
    return `<div class="cart-item-image-fallback">${item.imagenFallback || item.imagen || '📦'}</div>`;
}

// Función auxiliar para manejar error de imagen de producto
function mostrarFallbackProducto(imgElement, fallback) {
    imgElement.parentElement.innerHTML = `<div class="product-image-fallback">${fallback}</div>`;
}

// Función auxiliar para manejar error de imagen de carrito
function mostrarFallbackCarrito(imgElement, fallback) {
    imgElement.parentElement.innerHTML = `<div class="cart-item-image-fallback">${fallback}</div>`;
}

// Función para crear y mostrar modal personalizado
function mostrarModal({ icono, titulo, mensaje, textoConfirmar, textoCancel, onConfirmar }) {
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    // Crear modal
    const modal = document.createElement('div');
    modal.className = 'modal';

    // Preparar botones
    const botones = textoCancel ?

        `<button class="modal-btn modal-btn-cancel">${textoCancel}</button>
         <button class="modal-btn modal-btn-confirm">${textoConfirmar}</button>` :
        `<button class="modal-btn modal-btn-confirm" style="flex: none; margin: 0 auto;">${textoConfirmar}</button>`;

    modal.innerHTML = `
        <div class="modal-header">
            <div class="modal-icon">${icono}</div>
            <h3>${titulo}</h3>
            <p style="white-space: pre-line;">${mensaje}</p>
        </div>
                
            

        <div class="modal-actions"> 
               
           ${botones}
        </div>
        
    `;


    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Event listeners
    const btnCancel = modal.querySelector('.modal-btn-cancel');
    const btnConfirm = modal.querySelector('.modal-btn-confirm');

    if (btnCancel) {
        btnCancel.addEventListener('click', () => {
            cerrarModal(overlay);
        });
    }

    btnConfirm.addEventListener('click', () => {
        if (onConfirmar) onConfirmar();



        cerrarModal(overlay);
    });

    // Cerrar al hacer click en el overlay (solo si no es modal de información)
    if (textoCancel) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                cerrarModal(overlay);
            }
        });
    }

    // Cerrar con Escape
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            cerrarModal(overlay);
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Función para cerrar modal
function cerrarModal(overlay) {
    overlay.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.remove();
        }
    }, 300);
}

// Función para mostrar mensajes temporales
function mostrarMensaje(mensaje) {
    // Crear elemento de mensaje
    const mensajeDiv = document.createElement('div');
    mensajeDiv.textContent = mensaje;
    mensajeDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #27ae60, #2ecc71);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        font-weight: bold;
        animation: slideIn 0.3s ease;
    `;

    // Agregar animación CSS
    if (!document.querySelector('#message-styles')) {
        const style = document.createElement('style');
        style.id = 'message-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(mensajeDiv);

    // Eliminar mensaje después de 3 segundos
    setTimeout(() => {
        if (mensajeDiv.parentNode) {
            mensajeDiv.remove();
        }
    }, 3000);
}

// Función para mostrar modal de confirmación para vaciar carrito
function mostrarModalVaciarCarrito() {
    if (carrito.length === 0) {
        mostrarMensaje('El carrito ya está vacío');
        return;
    }

    mostrarModal({
        icono: '🗑️',
        titulo: '¿Vaciar carrito?',
        mensaje: 'Esta acción eliminará todos los productos del carrito. No se puede deshacer.',
        textoConfirmar: 'Sí, vaciar',
        textoCancel: 'Cancelar',
        onConfirmar: vaciarCarrito
    });
}



// Función para mostrar modal de login (placeholder)
function mostrarModalLogin() {
    mostrarModal({
        icono: '👤',
        titulo: 'Iniciar Sesión',
        mensaje: `
            <form id="formulario">
                <input type="text" placeholder="Ingrese su gmail" id="gmail" class="modal-input">
                <input type="password" placeholder="Ingrese su contraseña" id="password" class="modal-input">
            </form>
        `,
        textoConfirmar: 'Entendido',
        textoCancel: 'CANCELAR',
        onConfirmar: () => {
            const form = document.getElementById('formulario');
            const email = form[0].value;
            const password = form[1].value;
            login({ email, password });
             mostrarMensaje('se inicio sesion correctamente');
        }
       
    });

}


const url = 'https://xp8qpg8w-3000.brs.devtunnels.ms/auth/login'
async function login(
    data = { email, password }) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const info = await response.json();
    localStorage.setItem('usuario', JSON.stringify(info.token));
}


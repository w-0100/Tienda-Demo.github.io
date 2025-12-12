document.addEventListener('DOMContentLoaded', () => {

    const productsEl = document.getElementById('products');
    const searchEl = document.getElementById('search');
    const navBtns = document.querySelectorAll('.nav-btn');

    const cartToggleBtn = document.getElementById('cartToggle');
    const cartPanel = document.getElementById('cartPanel');
    const closeCartBtn = document.getElementById('closeCart');

    const cartItemsEl = document.getElementById('cartItems'); // Lista de productos del carrito
    const cartCountEl = document.getElementById('cartCount'); // Contador del carrito
    const cartSubtotalEl = document.getElementById('cartSubtotal'); // Subtotal del carrito

    let products = []; // Arreglo donde se guardan los productos
    let cart = []; // Arreglo donde se guardan los productos del carrito

    function money(n) { // Función para darle formato de dinero al precio
        return '$' + Number(n).toFixed(2);
    }

    fetch('products.json') // Carga los productos desde un archivo JSON
        .then(res => res.json())
        .then(data => {
            products = data; // Guarda los productos en el arreglo
            showProducts(products); // Muestra los productos en pantalla
        })
        .catch(() => {
            productsEl.innerHTML = '<p>Error cargando productos.</p>'; // Mensaje de error si falla
        });

    function showProducts(list) { // Muestra los productos en tarjetas
        productsEl.innerHTML = '';
        list.forEach(product => {
            const card = document.createElement('article');
            card.classList.add('card');
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${money(product.price)}</p>
                <button class="add-btn" data-id="${product.id}">Agregar</button>
            `;
            productsEl.appendChild(card);
        });
    }

    function showCart() { // Muestra los productos dentro del carrito
        cartItemsEl.innerHTML = '';
        let subtotal = 0;
        let totalQty = 0;

        cart.forEach(item => {
            subtotal += item.price * item.qty;
            totalQty += item.qty;

            const div = document.createElement('div');
            div.classList.add('cart-item');

            div.innerHTML = `
                <div>
                    <p>${item.name}</p>
                    <p>${money(item.price)}</p>

                    <div class="qty-control">
                        <button class="qty-btn dec" data-id="${item.id}">-</button>
                        <span class="qty-display">${item.qty}</span>
                        <button class="qty-btn inc" data-id="${item.id}">+</button>
                    </div>
                </div>

                <button class="remove-btn remove" data-id="${item.id}">Quitar</button>
            `;

            cartItemsEl.appendChild(div);
        });

        cartSubtotalEl.textContent = money(subtotal); // Muestra el total
        cartCountEl.textContent = totalQty; // Muestra la cantidad de productos
    }

    function addToCart(id) { // Agrega un producto al carrito
        const product = products.find(p => p.id === id);
        if (!product) return;

        const cartItem = cart.find(item => item.id === id);
        if (cartItem) {
            cartItem.qty++;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        showCart();
    }

    function changeQty(id, amount) { // Aumenta o disminuye la cantidad
        const cartItem = cart.find(item => item.id === id);
        if (!cartItem) return;

        cartItem.qty += amount;
        if (cartItem.qty <= 0) {
            removeFromCart(id);
        } else {
            showCart();
        }
    }

    function removeFromCart(id) { // Elimina un producto del carrito
        cart = cart.filter(item => item.id !== id);
        showCart();
    }

    function filterProducts(category) { // Filtra por categoría
        if (category === 'all') {
            showProducts(products);
        } else {
            showProducts(products.filter(p => p.category === category));
        }
    }

    function searchProducts(text) { // Busca productos por nombre
        const q = text.toLowerCase();
        showProducts(products.filter(p => p.name.toLowerCase().includes(q)));
    }

    productsEl.addEventListener('click', e => { // Evento para agregar al carrito
        if (e.target.classList.contains('add-btn')) {
            addToCart(e.target.dataset.id);
            cartPanel.classList.add('open');
        }
    });

    navBtns.forEach(btn => { // Evento para filtrar por botones
        btn.addEventListener('click', () => {
            filterProducts(btn.dataset.filter);
        });
    });

    searchEl.addEventListener('input', () => { // Evento para buscar mientras se escribe
        searchProducts(searchEl.value);
    });

    cartToggleBtn.addEventListener('click', () => { // Abre o cierra el carrito
        cartPanel.classList.toggle('open');
    });

    closeCartBtn.addEventListener('click', () => { // Cierra el carrito
        cartPanel.classList.remove('open');
    });

    cartItemsEl.addEventListener('click', e => { // Control de botones del carrito
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.classList.contains('inc')) changeQty(id, +1);
        else if (e.target.classList.contains('dec')) changeQty(id, -1);
        else if (e.target.classList.contains('remove')) removeFromCart(id);
    });

});    
/* LOGIN  */
document.addEventListener("DOMContentLoaded", () => {
    const loginScreen = document.getElementById("loginScreen");
    const tiendaContent = document.getElementById("tiendaContent");
    const btnEntrar = document.getElementById("btnEntrar");

    btnEntrar.addEventListener("click", () => {
        let nombre = document.getElementById("nombreLogin").value.trim();
        let msg = document.getElementById("loginMsg");

        if (nombre === "") {
            msg.textContent = "Por favor ingresa tu nombre";
            return;
        }

        localStorage.setItem("usuario", nombre);

        loginScreen.style.display = "none";
        tiendaContent.style.display = "block";
    });
});
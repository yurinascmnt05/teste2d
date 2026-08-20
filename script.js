// Dados do Cardápio (Oficial)
const products = [
    { id: 1, name: "MISTO QUENTE", desc: "Tomate, presunto, queijo, batata palha, catchup e maionese.", price: 18.00, sprite: "🥪" },
    { id: 2, name: "HAMBÚRGUER", desc: "Hambúrguer, presunto, queijo, batata palha, tomate, alface, catchup e maionese.", price: 22.00, sprite: "🍔" },
    { id: 3, name: "SALADA", desc: "Hambúrguer, presunto, queijo, milho, batata palha, tomate, alface, catchup e maionese.", price: 24.00, sprite: "🥗" },
    { id: 4, name: "BACON", desc: "Hambúrguer, bacon, presunto, queijo, milho, batata palha, tomate, alface, catchup e maionese.", price: 27.00, sprite: "🥓" },
    { id: 5, name: "EGG", desc: "Hambúrguer, ovo, presunto, queijo, milho, batata palha, tomate, alface, catchup e maionese.", price: 24.00, sprite: "🥚" },
    { id: 6, name: "EGG COM BACON", desc: "Hambúrguer, ovo, bacon, presunto, queijo, milho, batata palha, tomate, alface, catchup e maionese.", price: 28.00, sprite: "🍳" },
    { id: 8, name: "ESPECIAL DA CASA", desc: "3 hambúrgueres, bacon, 2 ovos, 2 presuntos, 2 queijos, milho, batata palha, tomate, alface, catchup e maionese.", price: 40.00, sprite: "🏰" },
    { id: 9, name: "X - TUDO", desc: "Hambúrguer, frango, bacon, ovo, calabresa, salsicha, catupiry, presunto, queijo, batata-palha, milho, tomate, alface, catchup e maionese.", price: 37.00, sprite: "👾" },
    { id: 10, name: "X - CALABRESA", desc: "Hambúrguer, calabresa, presunto, queijo, milho, batata palha, tomate, alface, catchup e maionese.", price: 27.00, sprite: "🍕" },
    { id: 11, name: "X - CALIFÓRNIA", desc: "2 salsichas, hambúrguer, presunto, queijo, bacon, ovo, milho, batata palha, tomate, alface, catchup e maionese.", price: 29.00, sprite: "🌭" },
    { id: 12, name: "X FRANGUINHO", desc: "Hambúrguer, frango, presunto, queijo, milho, tomate, alface, batata palha, catupiry, catchup e maionese.", price: 29.00, sprite: "🐔" }
];

let cart = [];
let currentProduct = null;

document.addEventListener('DOMContentLoaded', () => {
    // Nav e Scroll
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Renderizar Carrossel do Menu
    const menuTrack = document.getElementById('menu-track');
    products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
            <div class="item-sprite">${p.sprite}</div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <p style="color:var(--secondary-color); margin: 1rem 0; font-size:1.2rem;">R$ ${p.price.toFixed(2)}</p>
            <button class="btn btn-secondary" onclick="openModal(${p.id})">VER MAIS</button>
        `;
        menuTrack.appendChild(div);
    });

    // Lógica das Setas do Carrossel
    document.getElementById('prev-btn').addEventListener('click', () => {
        menuTrack.scrollBy({ left: -320, behavior: 'smooth' });
    });
    document.getElementById('next-btn').addEventListener('click', () => {
        menuTrack.scrollBy({ left: 320, behavior: 'smooth' });
    });

    // Eventos do Modal
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    const checkboxes = document.querySelectorAll('.custom-checkbox input');
    checkboxes.forEach(cb => cb.addEventListener('change', updateModalPrice));
    document.getElementById('add-to-cart-btn').addEventListener('click', addToCart);

    // Fechar modal clicando fora dele
    document.getElementById('product-modal').addEventListener('click', (e) => {
        if(e.target === document.getElementById('product-modal')) closeModal();
    });

    // Eventos do Carrinho
    document.getElementById('cart-btn').addEventListener('click', () => document.getElementById('cart-sidebar').classList.add('active'));
    document.getElementById('close-cart').addEventListener('click', () => document.getElementById('cart-sidebar').classList.remove('active'));
    document.getElementById('checkout-btn').addEventListener('click', checkoutWhatsApp);

    // Eventos do Formulário de Checkout
    const orderType = document.getElementById('order-type');
    const addressContainer = document.getElementById('address-container');
    const paymentMethod = document.getElementById('payment-method');
    const changeContainer = document.getElementById('change-container');

    if(orderType && addressContainer) {
        orderType.addEventListener('change', (e) => {
            addressContainer.style.display = e.target.value === 'delivery' ? 'block' : 'none';
        });
    }

    if(paymentMethod && changeContainer) {
        paymentMethod.addEventListener('change', (e) => {
            changeContainer.style.display = e.target.value === 'dinheiro' ? 'block' : 'none';
        });
    }
});

// Funções Globais
window.openModal = function(id) {
    currentProduct = products.find(p => p.id === id);
    document.getElementById('modal-image').textContent = currentProduct.sprite;
    document.getElementById('modal-title').textContent = currentProduct.name;
    document.getElementById('modal-desc').textContent = currentProduct.desc;
    document.getElementById('modal-base-price').textContent = currentProduct.price.toFixed(2);
    document.getElementById('modal-obs').value = '';
    
    // Resetar checkboxes
    document.querySelectorAll('.custom-checkbox input').forEach(cb => cb.checked = false);
    updateModalPrice();
    
    document.getElementById('product-modal').classList.add('active');
};

function closeModal() {
    document.getElementById('product-modal').classList.remove('active');
}

function updateModalPrice() {
    if(!currentProduct) return;
    let total = currentProduct.price;
    document.querySelectorAll('.custom-checkbox input:checked').forEach(cb => {
        total += parseFloat(cb.getAttribute('data-price'));
    });
    document.getElementById('modal-total').textContent = total.toFixed(2);
}

function addToCart() {
    const extras = [];
    let extrasTotal = 0;
    document.querySelectorAll('.custom-checkbox input:checked').forEach(cb => {
        extras.push(cb.getAttribute('data-name'));
        extrasTotal += parseFloat(cb.getAttribute('data-price'));
    });
    
    const obs = document.getElementById('modal-obs').value.trim();
    
    const item = {
        name: currentProduct.name,
        price: currentProduct.price + extrasTotal,
        extras: extras,
        obs: obs
    };
    
    cart.push(item);
    updateCartUI();
    closeModal();
}

function updateCartUI() {
    document.getElementById('cart-count').textContent = cart.length;
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = '';
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const extrasText = item.extras.length > 0 ? `+ ${item.extras.join(', ')}` : '';
        const obsText = item.obs ? `Obs: ${item.obs}` : '';
        
        cartContainer.innerHTML += `
            <div class="cart-item">
                <h5>${item.name} - R$ ${item.price.toFixed(2)}</h5>
                <p>${extrasText}</p>
                <p>${obsText}</p>
                <button class="remove-item" onclick="removeFromCart(${index})">REMOVER</button>
            </div>
        `;
    });
    
    document.getElementById('cart-total-price').textContent = total.toFixed(2);
}

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Seu inventário está vazio! Adicione itens antes de dar PLAY.");
        return;
    }

    const orderType = document.getElementById('order-type').value;
    const address = document.getElementById('order-address').value.trim();
    const paymentMethod = document.getElementById('payment-method').value;
    const change = document.getElementById('order-change').value.trim();

    if (orderType === 'delivery' && !address) {
        alert("Por favor, preencha o Endereço de Entrega para continuar.");
        return;
    }
    
    let text = "*NOVO PEDIDO*%0A%0A";
    let total = 0;
    
    cart.forEach((item, index) => {
        text += `*${index + 1}. ${item.name}* (R$ ${item.price.toFixed(2)})%0A`;
        if (item.extras.length > 0) text += `Extras: ${item.extras.join(', ')}%0A`;
        if (item.obs) text += `Obs: ${item.obs}%0A`;
        text += `%0A`;
        total += item.price;
    });
    
    text += `*TOTAL: R$ ${total.toFixed(2)}*%0A%0A`;

    text += `*Modo:* ${orderType === 'delivery' ? 'Entrega' : 'Retirar no Local'}%0A`;
    
    if (orderType === 'delivery') {
        text += `*Endereço:* ${address}%0A`;
    }
    
    let payStr = "PIX";
    if (paymentMethod === "cartao") payStr = "Cartão";
    if (paymentMethod === "dinheiro") payStr = "Dinheiro";
    
    text += `*Pagamento:* ${payStr}%0A`;
    
    if (paymentMethod === 'dinheiro') {
        text += `*Troco para:* ${change ? change : 'Não precisa'}%0A`;
    }
    
    // Redireciona para o WhatsApp
    window.open(`https://wa.me/5519989694824?text=${text}`, '_blank');
}

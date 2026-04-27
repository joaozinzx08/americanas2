// Camada de Apresentação - Lógica da Interface

function renderProducts(products) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    products.forEach(product => {
        const isFavorite = favorites.some(f => f.id === product.id);

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
                <div class="installment">12x sem juros</div>
                <div class="product-actions">
                    <button class="btn-fav" onclick="toggleFavorite(${product.id}); event.stopImmediatePropagation();">
                        ${isFavorite ? '❤️' : '♡'}
                    </button>
                    <button class="btn-add" onclick="addToCart(${product.id}); event.stopImmediatePropagation();">
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    let filtered = allProducts;

    if (searchTerm) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
    }
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    renderProducts(filtered);
}

function filterByCategory(category) {
    currentCategory = category;
    document.querySelectorAll('.menu a').forEach(link => link.classList.remove('active'));

    const activeLink = Array.from(document.querySelectorAll('.menu a')).find(a => 
        (category === 'all' && a.textContent.includes('Ofertas')) || 
        a.getAttribute('onclick').includes(`'${category}'`)
    );
    if (activeLink) activeLink.classList.add('active');

    document.getElementById('section-title').textContent = 
        category === 'all' ? 'Ofertas Imperdíveis' : 
        category === 'celular' ? 'Celulares' : 
        category === 'eletronico' ? 'Eletrônicos' : 
        category === 'moda' ? 'Moda' : 
        category === 'casa' ? 'Casa e Decoração' : 
        category === 'beleza' ? 'Beleza e Perfumaria' : 
        category === 'eletro' ? 'Eletrodomésticos' : 'Esporte e Lazer';

    filterProducts();
}

function addToCart(id) {
    if (addToCartService(id)) {
        document.getElementById('cart-count').textContent = cart.length;
        alert("Produto adicionado ao carrinho com sucesso!");
    }
}

function toggleFavorite(id) {
    toggleFavoriteService(id);
    filterProducts();
}

function showCart() {
    const modal = document.getElementById('cart-modal');
    const container = document.getElementById('cart-items');
    let html = '';

    if (cart.length === 0) {
        html = `<p style="text-align:center; padding:60px; color:#777;">Seu carrinho está vazio.</p>`;
    } else {
        cart.forEach((item, index) => {
            html += `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; padding-bottom:16px; border-bottom:1px solid #eee;">
                    <div><strong>${item.name}</strong><br>R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                    <button onclick="removeFromCart(${index})" style="color:#e74c3c; background:none; border:none; cursor:pointer;">Remover</button>
                </div>`;
        });
    }

    container.innerHTML = html;
    document.getElementById('cart-total').textContent = calculateTotal(cart).toFixed(2).replace('.', ',');
    modal.style.display = 'flex';
}

function hideCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    document.getElementById('cart-count').textContent = cart.length;
    showCart();
}

function checkout() {
    if (cart.length === 0) return;
    alert("🎉 Compra finalizada com sucesso!\n\nObrigado por comprar na Americanas (simulação).");
    cart = [];
    document.getElementById('cart-count').textContent = '0';
    hideCart();
}

function showFavorites() {
    const modal = document.getElementById('favorites-modal');
    const container = document.getElementById('favorites-items');
    let html = '';

    if (favorites.length === 0) {
        html = `<p style="text-align:center; padding:60px; color:#777;">Nenhum favorito ainda.</p>`;
    } else {
        favorites.forEach(p => {
            html += `
                <div style="display:flex; gap:16px; margin-bottom:20px; align-items:center;">
                    <img src="${p.img}" style="width:80px; height:80px; object-fit:contain;">
                    <div>
                        <strong>${p.name}</strong><br>
                        R$ ${p.price.toFixed(2).replace('.', ',')}
                    </div>
                </div>`;
        });
    }
    container.innerHTML = html;
    modal.style.display = 'flex';
}

function hideFavorites() {
    document.getElementById('favorites-modal').style.display = 'none';
}

function showAllOffers() {
    filterByCategory('all');
}

function showLogin() {
    alert("Área de login simulada.\nBem-vindo à Americanas!");
}

// Inicialização
window.onload = () => {
    renderProducts(allProducts);
};
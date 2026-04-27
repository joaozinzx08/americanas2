// Camada de Serviço - Regras de Negócio

function validateProduct(product) {
    if (!product || !product.name || product.name.trim() === "") {
        alert("Erro: Nome do produto é obrigatório!");
        return false;
    }
    if (product.price <= 0) {
        alert("Erro: Preço deve ser maior que zero!");
        return false;
    }
    return true;
}

function calculateTotal(cartItems) {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
}

function addToCartService(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return false;

    if (validateProduct(product)) {
        cart.push(product);
        return true;
    }
    return false;
}

function toggleFavoriteService(id) {
    const index = favorites.findIndex(f => f.id === id);
    if (index === -1) {
        const product = allProducts.find(p => p.id === id);
        if (product) favorites.push(product);
    } else {
        favorites.splice(index, 1);
    }
}
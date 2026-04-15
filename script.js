// Toggle Menu Mobile
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    // Alterna a exibição do menu no mobile
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '60px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#232f3e';
        navLinks.style.padding = '1rem';
    }
});

// Função Simples de Compra
function addToCart(productName) {
    alert(`${productName} foi adicionado ao seu carrinho!`);
}
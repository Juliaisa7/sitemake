// Elementos DOM
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const sidebarToggle = document.querySelector('.sidebar-toggle');
const openSidebarBtn = document.getElementById('openSidebar');
const closeSidebarBtn = document.querySelector('.sidebar-close');
const hamburgerToggle = document.querySelector('.hamburger-toggle');
const hamburgerMenu = document.getElementById('hamburgerMenu');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const productGrid = document.getElementById('productGrid');

// Funções de navegação
const toggleSidebar = () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
};

const closeMenus = () => {
    sidebar.classList.remove('open');
    hamburgerMenu.classList.remove('open');
    overlay.classList.remove('active');
};

// Event listeners para navegação
sidebarToggle.addEventListener('click', toggleSidebar);
openSidebarBtn.addEventListener('click', toggleSidebar);
closeSidebarBtn.addEventListener('click', toggleSidebar);

hamburgerToggle.addEventListener('click', () => {
    hamburgerMenu.classList.toggle('open');
    overlay.classList.toggle('active');
});

overlay.addEventListener('click', closeMenus);

document.querySelectorAll('.hamburger-menu a, .sidebar-nav a, .top-nav a').forEach((link) => {
    link.addEventListener('click', closeMenus);
});

const loadProducts = async () => {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        productGrid.innerHTML = products.map((product) => `
      <article class="card">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">R$ ${product.price}</div>
        <button class="btn secondary" type="button">Comprar</button>
      </article>
    `).join('');
    } catch (error) {
        productGrid.innerHTML = '<p>Não foi possível carregar os produtos no momento.</p>';
    }
};

const sendContact = async (data) => {
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return await response.json();
    } catch (error) {
        return { status: 'error', message: 'Erro ao enviar mensagem.' };
    }
};

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    formStatus.textContent = 'Enviando...';

    const formData = {
        name: contactForm.name.value.trim(),
        email: contactForm.email.value.trim(),
        message: contactForm.message.value.trim(),
    };

    const result = await sendContact(formData);
    formStatus.textContent = result.message;
    if (result.status === 'success') {
        contactForm.reset();
    }
});

loadProducts();

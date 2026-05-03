/* ═══════════════════════════════════════════
   script.js — Rafa Unhas · Decoradas e Acessórios
   ═══════════════════════════════════════════ */

/* ══════════════════════════════════════
   DADOS DOS PRODUTOS
   Cada produto tem: id, nome, categoria,
   preço, ícone emoji e se é novidade.
══════════════════════════════════════ */
const PRODUCTS = [
  { id:  1, name: 'Base Coat Profissional',    cat: 'unhas',      price: 24.90, icon: '💅', new: false },
  { id:  2, name: 'Top Coat Brilho Intenso',   cat: 'unhas',      price: 22.90, icon: '✨', new: false },
  { id:  3, name: 'Kit Nail Art Completo',      cat: 'unhas',      price: 89.90, icon: '🎨', new: true  },
  { id:  4, name: 'Colar Delicado Pérola',      cat: 'acessorios', price: 39.90, icon: '📿', new: false },
  { id:  5, name: 'Pulseira Charme Rosé',       cat: 'acessorios', price: 29.90, icon: '💖', new: true  },
  { id:  6, name: 'Brinco Gota Cristal',        cat: 'acessorios', price: 19.90, icon: '💎', new: false },
  { id:  7, name: 'Hidratante Cutícula Ouro',   cat: 'cosmeticos', price: 18.90, icon: '🌸', new: false },
  { id:  8, name: 'Primer Unhas Longa Duração', cat: 'unhas',      price: 31.50, icon: '💜', new: false },
  { id:  9, name: 'Anel Ajustável Flor',        cat: 'acessorios', price: 14.90, icon: '🌷', new: true  },
  { id: 10, name: 'Sérum Fortalecedor',         cat: 'cosmeticos', price: 45.00, icon: '🧴', new: false },
  { id: 11, name: 'Esmalte 3Free Premium',      cat: 'unhas',      price: 12.90, icon: '🎀', new: false },
  { id: 12, name: 'Perfume Floral Exclusivo',   cat: 'cosmeticos', price: 79.90, icon: '🌺', new: true  },
];

/* nome legível de cada categoria */
const CAT_LABEL = {
  unhas:      'Unhas',
  acessorios: 'Acessórios',
  cosmeticos: 'Cosméticos',
};

/* ══════════════════════════════════════
   ESTADO DO CARRINHO
   cart é um array de objetos:
   { ...produto, qty: número }
══════════════════════════════════════ */
let cart = [];

/* ══════════════════════════════════════
   RENDERIZAR PRODUTOS NA GRADE
   Filtra por categoria e gera os cards.
══════════════════════════════════════ */
function renderProducts(filter) {
  const grid = document.getElementById('products-grid');

  // filtra ou mostra todos
  const list = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.cat === filter);

  // gera o HTML de cada card
  grid.innerHTML = list.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s" data-cat="${p.cat}">

      <div class="product-img">
        ${p.new ? '<span class="product-badge-new">Novo</span>' : ''}
        ${p.icon}
      </div>

      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${CAT_LABEL[p.cat]}</div>

        <div class="product-footer">
          <span class="product-price">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
          <button class="add-btn" onclick="addToCart(${p.id})" title="Adicionar ao carrinho">+</button>
        </div>
      </div>

    </div>
  `).join('');
}

/* ══════════════════════════════════════
   FILTRO DE CATEGORIA
   Chamado pelos botões de filtro no HTML.
══════════════════════════════════════ */
function filterProducts(btn, cat) {
  // remove "active" de todos os botões e coloca no clicado
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  renderProducts(cat);
}

/* ══════════════════════════════════════
   ADICIONAR AO CARRINHO
   Se o produto já existe, incrementa qty.
   Se não, adiciona com qty = 1.
══════════════════════════════════════ */
function addToCart(id) {
  const product  = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.icon} ${product.name} adicionado!`);
}

/* ══════════════════════════════════════
   REMOVER DO CARRINHO
══════════════════════════════════════ */
function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCartUI();
}

/* ══════════════════════════════════════
   ATUALIZAR INTERFACE DO CARRINHO
   - Contador no botão do header
   - Lista de itens na gaveta
   - Total em reais
══════════════════════════════════════ */
function updateCartUI() {
  // total de itens (somando qty de cada)
  const totalQty   = cart.reduce((sum, p) => sum + p.qty, 0);
  // total em reais
  const totalPrice = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  document.getElementById('cart-count').textContent = totalQty;
  document.getElementById('cart-total').textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;

  const container = document.getElementById('cart-items');

  if (!cart.length) {
    container.innerHTML = '<div class="cart-empty">Seu carrinho está vazio ✨</div>';
    return;
  }

  container.innerHTML = cart.map(p => `
    <div class="cart-item">
      <span class="cart-item-icon">${p.icon}</span>

      <div class="cart-item-info">
        <div class="cart-item-name">
          ${p.name}
          ${p.qty > 1 ? `<small>x${p.qty}</small>` : ''}
        </div>
        <div class="cart-item-price">R$ ${(p.price * p.qty).toFixed(2).replace('.', ',')}</div>
      </div>

      <button class="remove-item" onclick="removeFromCart(${p.id})">✕</button>
    </div>
  `).join('');
}

/* ══════════════════════════════════════
   ABRIR / FECHAR CARRINHO
══════════════════════════════════════ */
function openCart()  { document.getElementById('cart-overlay').classList.add('open'); }
function closeCart() { document.getElementById('cart-overlay').classList.remove('open'); }

// fecha se clicar fora da gaveta (no fundo escuro)
function closeCartOnOverlay(event) {
  if (event.target === document.getElementById('cart-overlay')) {
    closeCart();
  }
}

/* ══════════════════════════════════════
   FINALIZAR PEDIDO VIA WHATSAPP
   Monta uma mensagem com a lista de
   itens e abre o WhatsApp.
══════════════════════════════════════ */
function checkout() {
  if (!cart.length) {
    showToast('Adicione produtos ao carrinho primeiro!');
    return;
  }

  const lines = cart
    .map(p => `• ${p.name} x${p.qty} – R$ ${(p.price * p.qty).toFixed(2).replace('.', ',')}`)
    .join('\n');

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  const message = encodeURIComponent(
    `Olá! Gostaria de fazer um pedido:\n\n${lines}\n\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*`
  );

  window.open(`https://wa.me/5567981761186?text=${message}`, '_blank');
}

/* ══════════════════════════════════════
   TOAST (notificação temporária)
   Aparece por 2,4 segundos e some.
══════════════════════════════════════ */
let toastTimer;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ══════════════════════════════════════
   MENU MOBILE (hamburguer)
══════════════════════════════════════ */
function toggleMenu() {
  document.getElementById('main-nav').classList.toggle('open');
}

/* ══════════════════════════════════════
   TELA DE CARREGAMENTO
   Some depois de 2,1s (tempo da animação
   da barra de progresso no CSS).
══════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2100);
});

/* ══════════════════════════════════════
   ANIMAÇÃO DE SCROLL (Intersection Observer)
   Observa os cards e anima quando entram
   na tela enquanto o usuário rola a página.
══════════════════════════════════════ */
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity  = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

/* ══════════════════════════════════════
   INICIALIZAÇÃO
   Roda assim que o script carrega.
══════════════════════════════════════ */
renderProducts('all');

// observa os cards de avaliação para animá-los no scroll
document.querySelectorAll('.review-card').forEach(el => scrollObserver.observe(el));

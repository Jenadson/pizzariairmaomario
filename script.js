/**
 * Pizzaria Irmãos Mario — Landing Page
 * Cardápio interativo + carrinho + pedido via WhatsApp
 */

/* =====================================================================
   CONFIGURAÇÃO  — altere aqui o número e os dados da pizzaria
   ===================================================================== */
const CONFIG = {
    // Número da pizzaria no formato internacional: 55 + DDD + número (somente dígitos)
    whatsapp: '351911087571',
    nomePizzaria: 'Pizzaria Irmãos Mario'
};

/* =====================================================================
   CARDÁPIO  — adicione/edite as pizzas livremente
   categoria: 'tradicionais' | 'especiais' | 'doces'
   ===================================================================== */
const CARDAPIO = [
    {
        id: 'margherita',
        nome: 'Margherita',
        desc: 'Molho de tomate artesanal, mussarela, manjericão fresco e fio de azeite.',
        preco: 49.90,
        categoria: 'tradicionais',
        img: 'img/marguerita.png'
    },
    {
        id: 'calabresa',
        nome: 'Calabresa',
        desc: 'Calabresa fatiada, cebola roxa, mussarela e orégano.',
        preco: 52.90,
        categoria: 'tradicionais',
        img: 'img/calabreza.png'
    },
    {
        id: 'portuguesa',
        nome: 'Portuguesa',
        desc: 'Presunto, ovos, cebola, ervilha, mussarela e azeitonas.',
        preco: 56.90,
        categoria: 'tradicionais',
        img: 'img/Portuguesa.png'
    },
    {
        id: 'frango-catupiry',
        nome: 'Frango com Catupiry',
        desc: 'Frango desfiado, catupiry cremoso, milho e orégano.',
        preco: 54.90,
        categoria: 'tradicionais',
        img: 'img/FrangoCatupiri.png'
    },
    {
        id: 'quatro-queijos',
        nome: 'Quatro Queijos',
        desc: 'Mussarela, provolone, gorgonzola e parmesão.',
        preco: 58.90,
        categoria: 'tradicionais',
        img: 'img/QuatroQueijos.png'
    },
    {
        id: 'pepperoni',
        nome: 'Pepperoni',
        desc: 'Pepperoni importado, mussarela e molho artesanal da casa.',
        preco: 59.90,
        categoria: 'tradicionais',
        img: 'img/Peperoni.png'
    },
    {
        id: 'mossarela',
        nome: 'Mussarela',
        desc: 'Molho de tomate, mussarela derretida e orégano. Simples e irresistível.',
        preco: 47.90,
        categoria: 'tradicionais',
        img: 'img/mossarela.png'
    },
    {
        id: 'irmaos-mario',
        nome: 'Especial Irmãos Mario',
        desc: 'Mussarela, pepperoni, parmesão, rúcula e tomate seco. A campeã da casa!',
        preco: 69.90,
        categoria: 'especiais',
        img: 'img/modadaCasa.png'
    },
    {
        id: 'havaiana',
        nome: 'Havaiana',
        desc: 'Mussarela, presunto e abacaxi, a combinação clássica que todo mundo ama.',
        preco: 52.90,
        categoria: 'especiais',
        img: 'img/Havaiana.png'
    },
    {
        id: 'napolitana',
        nome: 'Napolitana',
        desc: 'Mussarela, rodelas de tomate, parmesão, manjericão e alho.',
        preco: 57.90,
        categoria: 'especiais',
        img: 'img/Napolitana.png'
    },
    {
        id: 'chocolate-morango',
        nome: 'Chocolate com Morango',
        desc: 'Chocolate ao leite cremoso com morangos frescos.',
        preco: 49.90,
        categoria: 'doces',
        img: 'img/chocolateMorango.png'
    },
    {
        id: 'banana-canela',
        nome: 'Banana com Canela',
        desc: 'Banana, canela, açúcar e leite condensado.',
        preco: 45.90,
        categoria: 'doces',
        img: 'img/BananaCCanela.png'
    }
];

const tagLabel = {
    tradicionais: 'Tradicional',
    especiais: 'Especial',
    doces: 'Doce'
};

/* =====================================================================
   ESTADO
   ===================================================================== */
const cart = {}; // { id: qtd }

/* Utilidades */
const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const getPizza = (id) => CARDAPIO.find(p => p.id === id);

/* =====================================================================
   RENDER DO CARDÁPIO
   ===================================================================== */
function renderMenu(filter = 'todas') {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';

    const lista = filter === 'todas'
        ? CARDAPIO
        : CARDAPIO.filter(p => p.categoria === filter);

    lista.forEach(pizza => {
        const card = document.createElement('article');
        card.className = 'pizza-card';
        card.innerHTML = `
            <div class="pizza-visual">
                <span class="pizza-tag tag-${pizza.categoria}">${tagLabel[pizza.categoria]}</span>
                <img src="${pizza.img}" alt="${pizza.nome}" class="pizza-img">
            </div>
            <div class="pizza-body">
                <h3 class="pizza-name">${pizza.nome}</h3>
                <p class="pizza-desc">${pizza.desc}</p>
                <div class="pizza-foot">
                    <span class="pizza-price">${brl(pizza.preco)} <small>/ grande</small></span>
                    <button class="add-btn" data-id="${pizza.id}">+ Adicionar</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

/* =====================================================================
   CARRINHO
   ===================================================================== */
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    pulseBadge();
}

function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    updateCartUI();
}

function cartCount() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
}

function cartTotal() {
    return Object.entries(cart).reduce((sum, [id, qtd]) => {
        const p = getPizza(id);
        return sum + (p ? p.preco * qtd : 0);
    }, 0);
}

function updateCartUI() {
    const count = cartCount();
    const total = cartTotal();

    // Badge
    document.getElementById('cartBadge').textContent = count;

    // Total
    document.getElementById('cartTotal').textContent = brl(total);

    // Botão finalizar
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.disabled = count === 0;

    // Corpo do carrinho
    const body = document.getElementById('cartBody');
    const empty = document.getElementById('cartEmpty');

    // Remove itens antigos (mantém o aviso de vazio)
    body.querySelectorAll('.cart-item').forEach(el => el.remove());

    if (count === 0) {
        empty.style.display = 'block';
        return;
    }
    empty.style.display = 'none';

    Object.entries(cart).forEach(([id, qtd]) => {
        const p = getPizza(id);
        if (!p) return;
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
            <span class="cart-item-emoji">${p.emoji}</span>
            <div class="cart-item-info">
                <div class="cart-item-name">${p.nome}</div>
                <div class="cart-item-price">${brl(p.preco)} &middot; ${brl(p.preco * qtd)}</div>
            </div>
            <div class="cart-qty">
                <button class="qty-btn" data-id="${id}" data-delta="-1" aria-label="Diminuir">−</button>
                <span class="qty-num">${qtd}</span>
                <button class="qty-btn" data-id="${id}" data-delta="1" aria-label="Aumentar">+</button>
            </div>
        `;
        body.appendChild(item);
    });

    // Atualiza estado visual dos botões "Adicionar" no cardápio
    document.querySelectorAll('.add-btn').forEach(btn => {
        const id = btn.dataset.id;
        if (cart[id]) {
            btn.classList.add('added');
            btn.textContent = `✓ No pedido (${cart[id]})`;
        } else {
            btn.classList.remove('added');
            btn.textContent = '+ Adicionar';
        }
    });
}

function pulseBadge() {
    const badge = document.getElementById('cartBadge');
    badge.classList.remove('pulse');
    void badge.offsetWidth; // reflow para reiniciar a animação
    badge.classList.add('pulse');
}

/* =====================================================================
   DRAWER (abrir / fechar)
   ===================================================================== */
function openCart() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
    document.getElementById('cartDrawer').setAttribute('aria-hidden', 'false');
}
function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
    document.getElementById('cartDrawer').setAttribute('aria-hidden', 'true');
}

/* =====================================================================
   CHECKOUT → WHATSAPP
   ===================================================================== */
function checkout() {
    if (cartCount() === 0) return;

    const linhas = [];
    linhas.push(`*Novo Pedido — ${CONFIG.nomePizzaria}* 🍕`);
    linhas.push('');
    linhas.push('*Itens:*');

    Object.entries(cart).forEach(([id, qtd]) => {
        const p = getPizza(id);
        if (!p) return;
        linhas.push(`• ${qtd}x ${p.nome} — ${brl(p.preco * qtd)}`);
    });

    linhas.push('');
    linhas.push(`*Total: ${brl(cartTotal())}*`);

    const obs = document.getElementById('cartNote').value.trim();
    if (obs) {
        linhas.push('');
        linhas.push(`*Observações:* ${obs}`);
    }

    linhas.push('');
    linhas.push('Gostaria de confirmar este pedido. 😊');

    const mensagem = encodeURIComponent(linhas.join('\n'));
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${mensagem}`;
    window.open(url, '_blank');
}

/* =====================================================================
   INICIALIZAÇÃO
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    updateCartUI();

    // Adicionar ao carrinho (delegação no grid)
    document.getElementById('menuGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('.add-btn');
        if (btn) addToCart(btn.dataset.id);
    });

    // Filtros de categoria
    document.getElementById('menuFilters').addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderMenu(btn.dataset.filter);
        updateCartUI();
    });

    // Controles de quantidade dentro do carrinho (delegação)
    document.getElementById('cartBody').addEventListener('click', (e) => {
        const btn = e.target.closest('.qty-btn');
        if (btn) changeQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
    });

    // Abrir / fechar drawer
    document.getElementById('cartFab').addEventListener('click', openCart);
    document.getElementById('openCartCta').addEventListener('click', openCart);
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCart(); });

    // Finalizar pedido
    document.getElementById('checkoutBtn').addEventListener('click', checkout);

    // Atualiza ano do copyright
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        copyright.innerHTML = `&copy; ${new Date().getFullYear()} ${CONFIG.nomePizzaria}. Pizza italiana com sabor de família.`;
    }
});

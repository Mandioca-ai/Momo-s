const FALLBACK_MENU = [
  {
    "id": "calabresa",
    "name": "Calabresa",
    "category": "tradicionais",
    "tag": "Tradicional • 8 fatias",
    "price": 52.0,
    "description": "Molho de tomate, muçarela, calabresa fatiada, cebola e orégano.",
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "mussarela",
    "name": "Mussarela",
    "category": "tradicionais",
    "tag": "Tradicional • 8 fatias",
    "price": 50.0,
    "description": "Molho de tomate, farta camada de muçarela, rodelas de tomate e orégano.",
    "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "portuguesa",
    "name": "Portuguesa",
    "category": "tradicionais",
    "tag": "Tradicional • 8 fatias",
    "price": 56.0,
    "description": "Muçarela, presunto, ovos, cebola, pimentão, azeitonas e orégano.",
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "frango-catupiry",
    "name": "Frango com Catupiry",
    "category": "tradicionais",
    "tag": "Tradicional • 8 fatias",
    "price": 55.0,
    "description": "Frango desfiado temperado, requeijão cremoso tipo Catupiry, milho e orégano.",
    "image": "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "marguerita",
    "name": "Marguerita",
    "category": "tradicionais",
    "tag": "Tradicional • 8 fatias",
    "price": 52.0,
    "description": "Molho de tomate, muçarela, tomate fresco, manjericão e parmesão.",
    "image": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "strogonoff-carne",
    "name": "Strogonoff de Carne",
    "category": "especiais",
    "tag": "Especial • 8 fatias",
    "price": 62.0,
    "description": "Tiras de carne ao molho cremoso de strogonoff, champignon, muçarela e batata palha.",
    "image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "strogonoff-frango",
    "name": "Strogonoff de Frango",
    "category": "especiais",
    "tag": "Especial • 8 fatias",
    "price": 60.0,
    "description": "Cubos de frango ao molho cremoso de strogonoff, muçarela e batata palha.",
    "image": "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "quatro-queijos",
    "name": "Quatro Queijos",
    "category": "especiais",
    "tag": "Especial • 8 fatias",
    "price": 59.0,
    "description": "Muçarela, provolone, parmesão e requeijão cremoso gratinados.",
    "image": "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "bacon-milho",
    "name": "Bacon com Milho & Cheddar",
    "category": "especiais",
    "tag": "Especial • 8 fatias",
    "price": 58.0,
    "description": "Bacon crocante, muçarela, milho verde e cobertura cremosa de cheddar.",
    "image": "https://images.unsplash.com/photo-1593560708920-610da1c027a5?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "chocolate-morango",
    "name": "Chocolate com Morango",
    "category": "doces",
    "tag": "Doce • 8 fatias",
    "price": 56.0,
    "description": "Chocolate ao leite cremoso com morangos frescos selecionados.",
    "image": "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "brigadeiro-granulado",
    "name": "Brigadeiro",
    "category": "doces",
    "tag": "Doce • 8 fatias",
    "price": 54.0,
    "description": "Brigadeiro cremoso da casa finalizado com granulado.",
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "model3d": "assets/pizza.glb"
  },
  {
    "id": "maionese-caseira",
    "name": "Maionese Caseira Temperada (Pote)",
    "category": "bebidas",
    "tag": "Maionese • Extra",
    "price": 8.0,
    "description": "Porção extra de maionese caseira temperada, cremosa e bem gelada.",
    "image": "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "refri-2l",
    "name": "Refrigerante 2 Litros",
    "category": "bebidas",
    "tag": "Bebida • 2L",
    "price": 15.0,
    "description": "Coca-Cola, Guaraná Antarctica ou Fanta bem gelados (2L).",
    "image": "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "refri-lata",
    "name": "Refrigerante Lata 350ml",
    "category": "bebidas",
    "tag": "Bebida • 350ml",
    "price": 6.0,
    "description": "Opções em lata trincando para acompanhar seu pedido.",
    "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "suco-natural",
    "name": "Suco Natural / Polpa Gelada",
    "category": "bebidas",
    "tag": "Bebida • Gelada",
    "price": 10.0,
    "description": "Suco gelado e refrescante preparado na hora.",
    "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "agua-mineral",
    "name": "Água Mineral (Sem / Com Gás)",
    "category": "bebidas",
    "tag": "Bebida • 500ml",
    "price": 4.0,
    "description": "Garrafa 500ml gelada, com ou sem gás.",
    "image": "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80"
  }
];

let menuItems = [...FALLBACK_MENU];
let activeCategory = "todas";
let searchQuery = "";
let activeModalItemId = null;
const cart = new Map();

const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".tab-btn");
const selectedCountEl = document.getElementById("selectedCount");
const selectedTotalEl = document.getElementById("selectedTotal");
const clearOrderBtn = document.getElementById("clearOrderBtn");
const copyWhatsAppBtn = document.getElementById("copyWhatsAppBtn");
const feedbackMsg = document.getElementById("feedbackMsg");

const modal3d = document.getElementById("modal3d");
const modalPizzaViewer = document.getElementById("modalPizzaViewer");
const modal3dTag = document.getElementById("modal3dTag");
const modal3dTitle = document.getElementById("modal3dTitle");
const modal3dDesc = document.getElementById("modal3dDesc");
const modal3dPrice = document.getElementById("modal3dPrice");
const modal3dAddBtn = document.getElementById("modal3dAddBtn");
const closeModal3dBtn = document.getElementById("closeModal3dBtn");

const formatBRL = (value) =>
  Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

async function loadMenu() {
  try {
    const response = await fetch("data/cardapio.json", { cache: "no-store" });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        menuItems = data;
      }
    }
  } catch {
    menuItems = [...FALLBACK_MENU];
  }
  renderMenu();
}

function renderMenu() {
  const filtered = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "todas" || item.category === activeCategory;
    const term = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = "<p>Nenhum item encontrado para esse filtro.</p>";
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div>
          <div class="card-media">
            <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy" />
            ${
              item.model3d
                ? `<button type="button" class="btn-3d-badge view-3d-btn" data-id="${item.id}" aria-label="Ver ${item.name} em 3D">Ver em 3D</button>`
                : ""
            }
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="tag">${item.tag}</span>
              <span class="price">${formatBRL(item.price)}</span>
            </div>
            <h3 class="card-title">${item.name}</h3>
            <p class="card-desc">${item.description}</p>
          </div>
        </div>
        <div class="card-footer">
          <button type="button" class="btn btn-primary add-btn" data-id="${item.id}">
            Adicionar ao pedido
          </button>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addItem(btn.dataset.id));
  });

  document.querySelectorAll(".view-3d-btn").forEach((btn) => {
    btn.addEventListener("click", () => open3dModal(btn.dataset.id));
  });
}

function open3dModal(id) {
  const item = menuItems.find((i) => i.id === id);
  if (!item || !item.model3d) return;

  activeModalItemId = id;
  modalPizzaViewer.setAttribute("src", item.model3d);
  modal3dTag.textContent = item.tag;
  modal3dTitle.textContent = item.name;
  modal3dDesc.textContent = item.description;
  modal3dPrice.textContent = formatBRL(item.price);

  modal3d.hidden = false;
  modal3d.setAttribute("aria-hidden", "false");
}

function close3dModal() {
  modal3d.hidden = true;
  modal3d.setAttribute("aria-hidden", "true");
  activeModalItemId = null;
}

closeModal3dBtn.addEventListener("click", close3dModal);
modal3d.addEventListener("click", (e) => {
  if (e.target === modal3d) close3dModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal3d.hidden) close3dModal();
});
modal3dAddBtn.addEventListener("click", () => {
  if (activeModalItemId) {
    addItem(activeModalItemId);
    close3dModal();
  }
});

function addItem(id) {
  const item = menuItems.find((i) => i.id === id);
  if (!item) return;
  const current = cart.get(id) || { ...item, qty: 0 };
  current.qty += 1;
  cart.set(id, current);
  feedbackMsg.textContent = `"${item.name}" adicionado ao pedido.`;
  updateOrderBar();
}

function updateOrderBar() {
  let count = 0;
  let total = 0;
  cart.forEach((entry) => {
    count += entry.qty;
    total += entry.price * entry.qty;
  });
  selectedCountEl.textContent = String(count);
  selectedTotalEl.textContent = formatBRL(total);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

clearOrderBtn.addEventListener("click", () => {
  cart.clear();
  updateOrderBar();
  feedbackMsg.textContent = "Seleção limpa.";
});

copyWhatsAppBtn.addEventListener("click", async () => {
  if (cart.size === 0) {
    feedbackMsg.textContent = "Adicione pelo menos um item antes de copiar o pedido.";
    return;
  }

  let total = 0;
  const lines = ["*Pedido — Momo's Pizzaria (Cáceres - MT)*", ""];
  cart.forEach((entry) => {
    const subtotal = entry.price * entry.qty;
    total += subtotal;
    lines.push(`• ${entry.qty}x ${entry.name} — ${formatBRL(subtotal)}`);
  });
  lines.push("", `*Total estimado:* ${formatBRL(total)}`);

  const message = lines.join("\n");
  try {
    await navigator.clipboard.writeText(message);
    feedbackMsg.textContent = "Resumo do pedido copiado para a área de transferência!";
  } catch {
    feedbackMsg.textContent = message;
  }
});

loadMenu();

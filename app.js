let menuItems = [];
let activeCategory = "todas";
let searchQuery = "";
const cart = new Map();

const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".tab-btn");
const selectedCountEl = document.getElementById("selectedCount");
const selectedTotalEl = document.getElementById("selectedTotal");
const clearOrderBtn = document.getElementById("clearOrderBtn");
const copyWhatsAppBtn = document.getElementById("copyWhatsAppBtn");
const feedbackMsg = document.getElementById("feedbackMsg");

const formatBRL = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

async function loadMenu() {
  try {
    const response = await fetch("data/cardapio.json");
    if (!response.ok) throw new Error("Falha ao carregar cardapio.json");
    menuItems = await response.json();
    renderMenu();
  } catch (err) {
    menuGrid.innerHTML = `<p>Não foi possível carregar o cardápio agora (${err.message}).</p>`;
  }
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
          <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy" />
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
}

function addItem(id) {
  const item = menuItems.find((i) => i.id === id);
  if (!item) return;
  const current = cart.get(id) || { ...item, qty: 0 };
  current.qty += 1;
  cart.set(id, current);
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

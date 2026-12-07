const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const commandsGrid = document.getElementById("commandsGrid");

let commands = [];
let activeCategory = "Todos";

function getCategories() {
  return ["Todos", ...new Set(commands.map((cmd) => cmd.category))];
}

function renderFilters() {
  categoryFilters.innerHTML = "";
  getCategories().forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${category === activeCategory ? "active" : ""}`;
    btn.textContent = category;
    btn.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderCommands();
    });
    categoryFilters.appendChild(btn);
  });
}

function renderCommands() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = commands.filter((cmd) => {
    const matchesCategory = activeCategory === "Todos" || cmd.category === activeCategory;
    const matchesQuery =
      cmd.name.toLowerCase().includes(query) ||
      cmd.desc.toLowerCase().includes(query) ||
      cmd.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  commandsGrid.innerHTML = "";

  if (filtered.length === 0) {
    commandsGrid.innerHTML = `<p class="muted">No se encontraron comandos con ese filtro.</p>`;
    return;
  }

  filtered.forEach((cmd) => {
    const firstCommand = cmd.name.split("/")[0].trim();
    const card = document.createElement("article");
    card.className = "command-card";
    card.innerHTML = `
      <div>
        <div class="command-name">${cmd.name}</div>
        <span class="command-cat">${cmd.category}</span>
        <p class="command-desc">${cmd.desc}</p>
      </div>
      <button type="button" class="copy-btn" data-cmd="${firstCommand}">Copiar</button>
    `;

    const copyBtn = card.querySelector(".copy-btn");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(firstCommand);
        copyBtn.textContent = "¡Copiado!";
        setTimeout(() => {
          copyBtn.textContent = "Copiar";
        }, 1200);
      } catch {
        copyBtn.textContent = "Error al copiar";
      }
    });

    commandsGrid.appendChild(card);
  });
}

async function initCommands() {
  try {
    const res = await fetch("./commands.json");
    if (!res.ok) throw new Error("No se pudo cargar commands.json");
    commands = await res.json();
    renderFilters();
    renderCommands();
  } catch {
    commandsGrid.innerHTML = `<p class="muted">No se pudo cargar la lista de comandos (recuerda abrir la web desde GitHub Pages o un servidor local).</p>`;
  }
}

searchInput.addEventListener("input", renderCommands);
initCommands();

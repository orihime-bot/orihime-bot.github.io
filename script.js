const commands = [
  { name: "/menu", category: "General", desc: "Muestra el menú principal de comandos disponibles." },
  { name: "/ayuda", category: "General", desc: "Explica cómo usar los comandos y el prefijo del bot." },
  { name: "/ping", category: "Utilidad", desc: "Comprueba el tiempo de respuesta del bot." },
  { name: "/sticker", category: "Multimedia", desc: "Convierte una imagen o video corto en sticker." },
  { name: "/reglas", category: "Grupos", desc: "Muestra las normas configuradas en el grupo." },
  { name: "/info", category: "General", desc: "Muestra información básica de Orihime Inoue Bot." }
];

const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const commandsGrid = document.getElementById("commandsGrid");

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
    const card = document.createElement("article");
    card.className = "command-card";
    card.innerHTML = `
      <div>
        <div class="command-name">${cmd.name}</div>
        <span class="command-cat">${cmd.category}</span>
        <p class="command-desc">${cmd.desc}</p>
      </div>
      <button type="button" class="copy-btn" data-cmd="${cmd.name}">Copiar</button>
    `;

    const copyBtn = card.querySelector(".copy-btn");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cmd.name);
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

searchInput.addEventListener("input", renderCommands);

renderFilters();
renderCommands();

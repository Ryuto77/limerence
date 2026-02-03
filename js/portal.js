const STORAGE_KEY = "limerance-data";
const SESSION_KEY = "limerance-session";

const defaultData = {
  admins: [{ id: "admin", name: "Admin", pin: "1234" }],
  mods: [{ id: "mod01", name: "Studio Mod", pin: "1234" }],
  clients: [{ id: "client01", name: "Client One", pin: "1234" }],
  portfolios: []
};

const getData = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return { ...defaultData };
  }
  return JSON.parse(raw);
};

const saveData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const setSession = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

const getSession = () => {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
};

const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

const showMessage = (element, text, type = "success") => {
  if (!element) return;
  element.textContent = text;
  element.className = `mt-3 fw-semibold text-center text-${type}`;
};

const handleLogout = () => {
  const logoutBtn = document.getElementById("logout-btn");
  if (!logoutBtn) return;
  logoutBtn.addEventListener("click", () => {
    clearSession();
    window.location.href = "login.html";
  });
};

const handleLogin = () => {
  const form = document.getElementById("login-form");
  if (!form) return;

  const message = document.getElementById("login-message");
  const roleField = document.getElementById("login-role");
  const idField = document.getElementById("login-id");
  const pinField = document.getElementById("login-pin");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const role = roleField.value;
    const id = idField.value.trim();
    const pin = pinField.value.trim();

    const data = getData();
    const list = role === "admin" ? data.admins : role === "mod" ? data.mods : data.clients;
    const user = list.find((entry) => entry.id === id && entry.pin === pin);

    if (!user) {
      showMessage(message, "Invalid credentials. Please try again.", "danger");
      return;
    }

    setSession({ role, id });

    const target = role === "admin" ? "admin.html" : role === "mod" ? "mod.html" : "client.html";
    window.location.href = target;
  });
};

const renderTable = (tableBody, rows) => {
  if (!tableBody) return;
  tableBody.innerHTML = "";
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${row.name}</td><td>${row.id}</td>`;
    tableBody.appendChild(tr);
  });
};

const handleAdmin = () => {
  const adminContent = document.getElementById("admin-content");
  if (!adminContent) return;

  const session = getSession();
  const locked = document.getElementById("admin-locked");
  const adminId = document.getElementById("admin-id");

  if (!session || session.role !== "admin") {
    adminContent.classList.add("d-none");
    locked.classList.remove("d-none");
    return;
  }

  adminId.textContent = `Admin: ${session.id}`;

  const data = getData();
  const modForm = document.getElementById("create-mod-form");
  const clientForm = document.getElementById("create-client-form");
  const modMessage = document.getElementById("mod-message");
  const clientMessage = document.getElementById("client-message");

  const renderTables = () => {
    renderTable(document.querySelector("#mods-table tbody"), data.mods);
    renderTable(document.querySelector("#clients-table tbody"), data.clients);
  };

  renderTables();

  modForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("mod-name").value.trim();
    const id = document.getElementById("mod-id").value.trim();
    const pin = document.getElementById("mod-pin").value.trim();

    if (data.mods.some((mod) => mod.id === id)) {
      showMessage(modMessage, "Moderator ID already exists.", "danger");
      return;
    }

    data.mods.push({ name, id, pin });
    saveData(data);
    renderTables();
    modForm.reset();
    showMessage(modMessage, "Moderator created successfully.", "success");
  });

  clientForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("client-name").value.trim();
    const id = document.getElementById("client-id").value.trim();
    const pin = document.getElementById("client-pin").value.trim();

    if (data.clients.some((client) => client.id === id)) {
      showMessage(clientMessage, "Client ID already exists.", "danger");
      return;
    }

    data.clients.push({ name, id, pin });
    saveData(data);
    renderTables();
    clientForm.reset();
    showMessage(clientMessage, "Client created successfully.", "success");
  });
};

const handleMod = () => {
  const modContent = document.getElementById("mod-content");
  if (!modContent) return;

  const session = getSession();
  const locked = document.getElementById("mod-locked");
  const modId = document.getElementById("mod-id");

  if (!session || session.role !== "mod") {
    modContent.classList.add("d-none");
    locked.classList.remove("d-none");
    return;
  }

  modId.textContent = `Moderator: ${session.id}`;

  const data = getData();
  const clientForm = document.getElementById("mod-create-client");
  const clientMessage = document.getElementById("mod-client-message");
  const portfolioForm = document.getElementById("portfolio-form");
  const portfolioMessage = document.getElementById("portfolio-message");
  const portfolioList = document.getElementById("portfolio-list");

  const renderPortfolio = () => {
    portfolioList.innerHTML = "";
    data.portfolios.forEach((item, index) => {
      const container = document.createElement("div");
      container.className = "portfolio-item";
      container.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <div class="flex-grow-1">
          <h6 class="mb-1">${item.title}</h6>
          <p class="text-muted mb-0">Client: ${item.clientId}</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-secondary btn-sm" data-action="up" data-index="${index}"><i class="bi bi-arrow-up"></i></button>
          <button class="btn btn-outline-secondary btn-sm" data-action="down" data-index="${index}"><i class="bi bi-arrow-down"></i></button>
          <button class="btn btn-outline-danger btn-sm" data-action="delete" data-index="${index}"><i class="bi bi-trash"></i></button>
        </div>
      `;
      portfolioList.appendChild(container);
    });
  };

  renderPortfolio();

  clientForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("mod-client-name").value.trim();
    const id = document.getElementById("mod-client-id").value.trim();
    const pin = document.getElementById("mod-client-pin").value.trim();

    if (data.clients.some((client) => client.id === id)) {
      showMessage(clientMessage, "Client ID already exists.", "danger");
      return;
    }

    data.clients.push({ name, id, pin });
    saveData(data);
    clientForm.reset();
    showMessage(clientMessage, "Client login created.", "success");
  });

  portfolioForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("portfolio-title").value.trim();
    const clientId = document.getElementById("portfolio-client").value.trim();
    const image = document.getElementById("portfolio-image").value.trim();

    if (!data.clients.some((client) => client.id === clientId)) {
      showMessage(portfolioMessage, "Client ID not found.", "danger");
      return;
    }

    data.portfolios.push({ title, clientId, image, createdBy: session.id });
    saveData(data);
    renderPortfolio();
    portfolioForm.reset();
    showMessage(portfolioMessage, "Deliverable added.", "success");
  });

  portfolioList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === "up" && index > 0) {
      [data.portfolios[index - 1], data.portfolios[index]] = [data.portfolios[index], data.portfolios[index - 1]];
    }

    if (action === "down" && index < data.portfolios.length - 1) {
      [data.portfolios[index + 1], data.portfolios[index]] = [data.portfolios[index], data.portfolios[index + 1]];
    }

    if (action === "delete") {
      data.portfolios.splice(index, 1);
    }

    saveData(data);
    renderPortfolio();
  });
};

const handleClient = () => {
  const clientContent = document.getElementById("client-content");
  if (!clientContent) return;

  const session = getSession();
  const locked = document.getElementById("client-locked");
  const clientId = document.getElementById("client-id");

  if (!session || session.role !== "client") {
    clientContent.classList.add("d-none");
    locked.classList.remove("d-none");
    return;
  }

  clientId.textContent = `Client: ${session.id}`;

  const data = getData();
  const gallery = document.getElementById("client-gallery");
  const emptyState = document.getElementById("client-empty");

  const items = data.portfolios.filter((item) => item.clientId === session.id);

  gallery.innerHTML = "";

  if (!items.length) {
    emptyState.classList.remove("d-none");
    return;
  }

  emptyState.classList.add("d-none");

  items.forEach((item) => {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.className = "gallery-img";
    gallery.appendChild(img);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  getData();
  handleLogin();
  handleLogout();
  handleAdmin();
  handleMod();
  handleClient();
});

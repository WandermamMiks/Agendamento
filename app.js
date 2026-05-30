const storageKey = "agendabot-state-v1";

const initialState = {
  folders: [
    { name: "RD", count: 14 },
    { name: "AGUA E GÁS", count: 4 },
    { name: "ASAAS", count: 7 },
    { name: "Agência GOTA", count: 7 },
    { name: "BEFREE", count: 6 },
    { name: "BOT 🤖 COM IA", count: 16 },
    { name: "BRIGATTA", count: 4 },
    { name: "BULK SENDER", count: 12 },
    { name: "Bella Donna", count: 5 },
  ],
  flows: [
    {
      id: "welcome",
      name: "Fluxo de boas vindas",
      connections: 2,
      executions: 846,
      ctr: 41.2,
      changedAt: "29/05/2026",
      status: "Publicado",
    },
    {
      id: "lecture",
      name: "PALESTRA COMUNIDADE CURSOS",
      connections: 1,
      executions: 329,
      ctr: 36.8,
      changedAt: "19/05/2026",
      status: "Rascunho",
    },
    {
      id: "aftercare",
      name: "Fluxo Pós-Atendimento",
      connections: 3,
      executions: 1210,
      ctr: 58.4,
      changedAt: "27/05/2026",
      status: "Publicado",
    },
  ],
  nodes: [
    {
      id: "n1",
      type: "message",
      title: "Mensagem inicial",
      text: "Olá, tudo bem? Sou o assistente virtual. Como posso ajudar?",
      x: 48,
      y: 88,
    },
    {
      id: "n2",
      type: "question",
      title: "Menu principal",
      text: "Escolha uma opção: agendar, falar com atendente ou ver valores.",
      x: 360,
      y: 88,
    },
    {
      id: "n3",
      type: "webhook",
      title: "Consultar agenda",
      text: "Chama a API de horários disponíveis.",
      x: 674,
      y: 210,
    },
    {
      id: "n4",
      type: "human",
      title: "Transferir para humano",
      text: "Abre conversa para o time comercial.",
      x: 674,
      y: 48,
    },
  ],
  selectedNodeId: "n1",
  conversations: [
    {
      id: "c1",
      name: "Mariana Costa",
      sector: "Comercial",
      status: "aguardando retorno",
      time: "09:18",
      preview: "Quero agendar uma consulta para esta semana.",
      messages: [
        { from: "in", text: "Bom dia! Quero agendar uma consulta para esta semana." },
        { from: "out", text: "Bom dia, Mariana. Temos horários na terça e quinta. Qual período prefere?" },
        { from: "in", text: "Quinta de manhã seria melhor." },
      ],
    },
    {
      id: "c2",
      name: "Rafael Lima",
      sector: "Suporte",
      status: "em atendimento",
      time: "08:56",
      preview: "Preciso remarcar meu horário.",
      messages: [
        { from: "in", text: "Preciso remarcar meu horário." },
        { from: "out", text: "Claro. Me envie o melhor dia para eu verificar a agenda." },
      ],
    },
    {
      id: "c3",
      name: "Clínica Norte",
      sector: "Agendamentos",
      status: "novo lead",
      time: "08:11",
      preview: "Vi o anúncio e queria saber os valores.",
      messages: [
        { from: "in", text: "Vi o anúncio e queria saber os valores." },
        { from: "out", text: "Posso te enviar as opções. Você busca atendimento individual ou pacote?" },
      ],
    },
  ],
  activeConversationId: "c1",
};

const blockMeta = {
  message: { label: "Mensagem", icon: "chat" },
  question: { label: "Pergunta", icon: "messages" },
  condition: { label: "Condição", icon: "branch" },
  delay: { label: "Delay", icon: "clock" },
  webhook: { label: "API/Webhook", icon: "link" },
  human: { label: "Humano", icon: "users" },
  end: { label: "Encerrar", icon: "check" },
};

const pageTitles = {
  dashboard: ["Operação", "Painel de Controle"],
  contacts: ["Base", "Contatos"],
  campaigns: ["Marketing", "Campanhas"],
  broadcasts: ["Marketing", "Transmissão"],
  inbox: ["Atendimento", "Inbox"],
  automation: ["Automação", "Regras"],
  flows: ["Automação", "Fluxos de conversa"],
  builder: ["Automação", "Construtor de Fluxo"],
  settings: ["Sistema", "Configurações"],
};

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return saved ? { ...initialState, ...saved } : cloneInitialState();
  } catch {
    return cloneInitialState();
  }
}

function cloneInitialState() {
  return JSON.parse(JSON.stringify(initialState));
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function setView(view) {
  document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
  document.getElementById(`${view}-view`)?.classList.add("active");

  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  const title = pageTitles[view] || pageTitles.dashboard;
  document.getElementById("page-kicker").textContent = title[0];
  document.getElementById("page-title").textContent = title[1];
}

function renderCharts() {
  const daily = [5, 6, 4, 8, 44, 34, 72, 2, 3, 9, 2, 18, 48, 70, 438, 32, 27, 22, 20, 36, 35, 31, 42, 28, 31, 4];
  const hourly = [480, 560, 250, 252, 170, 158, 220, 488, 735, 760, 530, 650, 700, 815, 475, 780, 800, 745, 790, 760, 1000, 750, 870, 780];
  const dailyEl = document.getElementById("daily-chart");
  const hourEl = document.getElementById("hour-chart");
  dailyEl.innerHTML = daily.map((value) => `<span class="line-point" style="height:${Math.max(3, value / 4.7)}%"></span>`).join("");
  hourEl.innerHTML = hourly.map((value) => `<span class="bar" style="height:${Math.max(5, value / 10)}%"></span>`).join("");
}

function renderFolders() {
  const grid = document.getElementById("folder-grid");
  grid.innerHTML = state.folders
    .map(
      (folder) => `
      <button class="folder-card">
        <span class="icon doc"></span>
        <strong>${escapeHtml(folder.name)}</strong>
        <span class="count">${folder.count}</span>
        <span class="row-menu">⋮</span>
      </button>
    `,
    )
    .join("");
}

function renderFlows() {
  const query = document.getElementById("flow-search").value.toLowerCase();
  const rows = state.flows.filter((flow) => flow.name.toLowerCase().includes(query));
  document.getElementById("flow-table").innerHTML = rows
    .map(
      (flow) => `
      <button class="table-row table-body" data-flow-id="${flow.id}">
        <span><input type="checkbox" /></span>
        <span><strong>${escapeHtml(flow.name)}</strong><small> · ${escapeHtml(flow.status)}</small></span>
        <span><span class="icon link"></span> ${flow.connections}</span>
        <span>${flow.executions}</span>
        <span>${flow.ctr}%</span>
        <span>${flow.changedAt}</span>
        <span class="row-menu">⋮</span>
      </button>
    `,
    )
    .join("");
}

function openModal(title, content) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-content").innerHTML = content;
  document.getElementById("modal").classList.add("active");
  document.getElementById("modal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
  document.getElementById("modal").setAttribute("aria-hidden", "true");
}

function renderBuilder() {
  const canvas = document.getElementById("flow-canvas");
  canvas.querySelectorAll(".flow-node").forEach((node) => node.remove());

  state.nodes.forEach((node) => {
    const meta = blockMeta[node.type] || blockMeta.message;
    const el = document.createElement("button");
    el.className = `flow-node ${node.id === state.selectedNodeId ? "selected" : ""}`;
    el.dataset.nodeId = node.id;
    el.style.left = `${node.x}px`;
    el.style.top = `${node.y}px`;
    el.innerHTML = `
      <header><span class="icon ${meta.icon}"></span>${escapeHtml(node.title)}</header>
      <p>${escapeHtml(node.text)}</p>
      <span class="node-port"></span>
    `;
    enableDrag(el, node);
    canvas.appendChild(el);
  });

  renderConnections();
  renderProperties();
}

function renderConnections() {
  const svg = document.getElementById("connections");
  const pairs = [
    ["n1", "n2"],
    ["n2", "n3"],
    ["n2", "n4"],
  ];
  svg.innerHTML = pairs
    .map(([fromId, toId]) => {
      const from = state.nodes.find((node) => node.id === fromId);
      const to = state.nodes.find((node) => node.id === toId);
      if (!from || !to) return "";
      const x1 = from.x + 238;
      const y1 = from.y + 56;
      const x2 = to.x;
      const y2 = to.y + 56;
      const mid = Math.max(60, Math.abs(x2 - x1) / 2);
      return `<path d="M ${x1} ${y1} C ${x1 + mid} ${y1}, ${x2 - mid} ${y2}, ${x2} ${y2}" fill="none" stroke="#267df4" stroke-width="3" stroke-linecap="round" />`;
    })
    .join("");
}

function renderProperties() {
  const node = state.nodes.find((item) => item.id === state.selectedNodeId);
  const content = document.getElementById("properties-content");
  if (!node) {
    content.innerHTML = "<p>Selecione um bloco no canvas.</p>";
    return;
  }
  content.innerHTML = `
    <label>Tipo
      <input value="${blockMeta[node.type]?.label || node.type}" disabled />
    </label>
    <label>Título
      <input id="node-title-input" value="${escapeAttr(node.title)}" />
    </label>
    <label>Mensagem / ação
      <textarea id="node-text-input">${escapeHtml(node.text)}</textarea>
    </label>
    <button class="ghost-button" id="delete-node">Remover bloco</button>
  `;
}

function escapeAttr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function enableDrag(el, node) {
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  el.addEventListener("pointerdown", (event) => {
    if (event.target.closest("input")) return;
    dragging = true;
    state.selectedNodeId = node.id;
    offsetX = event.clientX - node.x;
    offsetY = event.clientY - node.y;
    el.setPointerCapture(event.pointerId);
    document.querySelectorAll(".flow-node").forEach((item) => item.classList.remove("selected"));
    el.classList.add("selected");
    renderProperties();
  });

  el.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const canvasRect = document.getElementById("flow-canvas").getBoundingClientRect();
    node.x = Math.max(8, Math.min(canvasRect.width - 250, event.clientX - offsetX));
    node.y = Math.max(8, Math.min(canvasRect.height - 126, event.clientY - offsetY));
    el.style.left = `${node.x}px`;
    el.style.top = `${node.y}px`;
    renderConnections();
  });

  el.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    saveState();
  });

  el.addEventListener("click", () => {
    state.selectedNodeId = node.id;
    document.querySelectorAll(".flow-node").forEach((item) => item.classList.remove("selected"));
    el.classList.add("selected");
    renderProperties();
    saveState();
  });
}

function addBlock(type) {
  const id = `n${Date.now()}`;
  const meta = blockMeta[type] || blockMeta.message;
  state.nodes.push({
    id,
    type,
    title: meta.label,
    text: defaultTextFor(type),
    x: 80 + ((state.nodes.length * 48) % 380),
    y: 90 + ((state.nodes.length * 70) % 360),
  });
  state.selectedNodeId = id;
  saveState();
  renderBuilder();
}

function defaultTextFor(type) {
  const map = {
    message: "Digite a mensagem que será enviada ao contato.",
    question: "Faça uma pergunta e capture a resposta do contato.",
    condition: "Defina uma regra para separar o caminho do fluxo.",
    delay: "Aguarde alguns minutos antes do próximo bloco.",
    webhook: "Configure o método, URL e payload da API externa.",
    human: "Abra a conversa para um atendente do setor correto.",
    end: "Finalize o atendimento e aplique a tag de encerramento.",
  };
  return map[type] || map.message;
}

function renderInbox() {
  const list = document.getElementById("conversation-list");
  list.innerHTML = state.conversations
    .map(
      (conversation) => `
      <button class="conversation ${conversation.id === state.activeConversationId ? "active" : ""}" data-conversation-id="${conversation.id}">
        <strong>${escapeHtml(conversation.name)}<small>${escapeHtml(conversation.time)}</small></strong>
        <small>${escapeHtml(conversation.sector)} · ${escapeHtml(conversation.status)}</small>
        <span>${escapeHtml(conversation.preview)}</span>
      </button>
    `,
    )
    .join("");

  const active = state.conversations.find((conversation) => conversation.id === state.activeConversationId) || state.conversations[0];
  document.getElementById("chat-name").textContent = active.name;
  document.getElementById("chat-subtitle").textContent = `${active.sector} · ${active.status}`;
  document.getElementById("messages-panel").innerHTML = active.messages
    .map((message) => `<div class="message ${message.from}">${escapeHtml(message.text)}</div>`)
    .join("");
}

function wireEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  document.getElementById("flow-search").addEventListener("input", renderFlows);

  document.getElementById("new-folder").addEventListener("click", () => {
    openModal(
      "Criar pasta",
      `
        <form id="folder-form">
          <label>Nome da pasta<input id="folder-name" required placeholder="Ex.: Agendamentos" /></label>
          <button class="primary-button" type="submit">Criar pasta</button>
        </form>
      `,
    );
  });

  document.getElementById("new-flow").addEventListener("click", () => {
    openModal(
      "Criar fluxo",
      `
        <form id="flow-form">
          <label>Nome do fluxo<input id="flow-name" required placeholder="Ex.: Confirmação de agenda" /></label>
          <button class="primary-button" type="submit">Criar fluxo</button>
        </form>
      `,
    );
  });

  document.getElementById("close-modal").addEventListener("click", closeModal);
  document.getElementById("modal").addEventListener("click", (event) => {
    if (event.target.id === "modal") closeModal();
  });

  document.getElementById("modal-content").addEventListener("submit", (event) => {
    event.preventDefault();
    const folderName = document.getElementById("folder-name")?.value.trim();
    const flowName = document.getElementById("flow-name")?.value.trim();
    if (folderName) {
      state.folders.unshift({ name: folderName, count: 0 });
      renderFolders();
    }
    if (flowName) {
      const id = flowName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `flow-${Date.now()}`;
      state.flows.unshift({ id, name: flowName, connections: 0, executions: 0, ctr: 0, changedAt: "30/05/2026", status: "Rascunho" });
      renderFlows();
    }
    saveState();
    closeModal();
  });

  document.getElementById("modal-content").addEventListener("click", (event) => {
    if (event.target.id === "modal-ok") closeModal();
  });

  document.getElementById("flow-table").addEventListener("click", (event) => {
    const row = event.target.closest("[data-flow-id]");
    if (!row) return;
    const flow = state.flows.find((item) => item.id === row.dataset.flowId);
    document.getElementById("builder-title").textContent = flow?.name || "Construtor de fluxo";
    setView("builder");
    renderBuilder();
  });

  document.querySelectorAll("[data-template]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("builder-title").textContent = button.textContent;
      setView("builder");
      renderBuilder();
    });
  });

  document.getElementById("back-to-flows").addEventListener("click", () => setView("flows"));

  document.querySelectorAll(".block-type").forEach((button) => {
    button.addEventListener("click", () => addBlock(button.dataset.block));
  });

  document.getElementById("properties-content").addEventListener("input", (event) => {
    const node = state.nodes.find((item) => item.id === state.selectedNodeId);
    if (!node) return;
    if (event.target.id === "node-title-input") node.title = event.target.value;
    if (event.target.id === "node-text-input") node.text = event.target.value;
    const selected = document.querySelector(`.flow-node[data-node-id="${node.id}"]`);
    if (selected) {
      selected.querySelector("header").innerHTML = `<span class="icon ${blockMeta[node.type]?.icon || "chat"}"></span>${escapeHtml(node.title)}`;
      selected.querySelector("p").textContent = node.text;
    }
    saveState();
  });

  document.getElementById("properties-content").addEventListener("click", (event) => {
    if (event.target.id !== "delete-node") return;
    state.nodes = state.nodes.filter((node) => node.id !== state.selectedNodeId);
    state.selectedNodeId = state.nodes[0]?.id || null;
    saveState();
    renderBuilder();
  });

  document.getElementById("conversation-list").addEventListener("click", (event) => {
    const row = event.target.closest("[data-conversation-id]");
    if (!row) return;
    state.activeConversationId = row.dataset.conversationId;
    saveState();
    renderInbox();
  });

  document.getElementById("composer").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("message-input");
    const text = input.value.trim();
    if (!text) return;
    const active = state.conversations.find((conversation) => conversation.id === state.activeConversationId);
    active.messages.push({ from: "out", text });
    active.preview = text;
    input.value = "";
    saveState();
    renderInbox();
  });

  document.getElementById("publish-flow").addEventListener("click", () => {
    openModal("Fluxo publicado", "<p>O fluxo foi marcado como publicado neste protótipo.</p><button class=\"primary-button\" id=\"modal-ok\">Ok</button>");
  });

  document.getElementById("simulate-flow").addEventListener("click", () => {
    setView("inbox");
    renderInbox();
  });

  document.getElementById("connect-button").addEventListener("click", () => setView("settings"));
}

function boot() {
  renderCharts();
  renderFolders();
  renderFlows();
  renderBuilder();
  renderInbox();
  wireEvents();
}

boot();

(() => {
  // Configuração — substitua pelo número real da Lux (DDI + DDD + número, só dígitos)
  const WHATSAPP_NUMBER = "5511985270510";

  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const yearEl = document.getElementById("year");
  const waFloat = document.getElementById("whatsappFloat");

  // Cabeçalho fixo que muda ao rolar
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu responsivo
  const setMenu = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    mainNav.classList.toggle("is-open", open);
  };
  menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
  mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Ano automático
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // WhatsApp flutuante
  waFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de conversar com um especialista da Lux.")}`;

  // Animações discretas ao entrar na tela
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }

  // Metodologia — etapas interativas
  const steps = [
    { n: "01", t: "Diagnóstico", d: "Leitura profunda da operação, dos números e do contexto de mercado para identificar o que precisa mudar e por quê." },
    { n: "02", t: "Planejamento estratégico", d: "Definição de objetivos, prioridades e caminhos de crescimento alinhados à estratégia da empresa." },
    { n: "03", t: "Modelagem e viabilidade", d: "Modelagem financeira e operacional para testar cenários e confirmar a viabilidade do projeto antes do investimento." },
    { n: "04", t: "Implantação e execução", d: "Organização de governança, equipes e cronograma para transformar o plano em operação real." },
    { n: "05", t: "Monitoramento e resultados", d: "Acompanhamento de indicadores, ajustes de rota e mensuração contínua dos resultados entregues." }
  ];
  const tabs = document.querySelectorAll(".method-tabs button");
  const panel = document.querySelector(".method-panel");
  const setStep = (i) => {
    tabs.forEach((b, idx) => {
      b.classList.toggle("is-active", idx === i);
      b.setAttribute("aria-selected", String(idx === i));
    });
    document.getElementById("stepNum").textContent = steps[i].n;
    document.getElementById("stepTitle").textContent = steps[i].t;
    document.getElementById("stepText").textContent = steps[i].d;
    panel.classList.remove("swap");
    void panel.offsetWidth;
    panel.classList.add("swap");
  };
  tabs.forEach((b, i) => {
    b.addEventListener("click", () => setStep(i));
    b.addEventListener("mouseenter", () => { if (window.matchMedia("(hover: hover)").matches) setStep(i); });
    b.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); tabs[(i + 1) % tabs.length].focus(); tabs[(i + 1) % tabs.length].click(); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); tabs[(i - 1 + tabs.length) % tabs.length].focus(); tabs[(i - 1 + tabs.length) % tabs.length].click(); }
    });
  });

  // Galeria de projetos — ampliar foto ao clicar
  const lb = document.getElementById("lightbox");
  if (lb) {
    const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
    const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
    document.querySelectorAll(".feature-gallery figure").forEach((fig) => {
      fig.setAttribute("tabindex", "0");
      const open = () => {
        const img = fig.querySelector("img");
        lbImg.src = img.src; lbImg.alt = img.alt;
        lbCap.textContent = fig.querySelector("figcaption")?.textContent || "";
        lb.hidden = false; document.body.style.overflow = "hidden";
      };
      fig.addEventListener("click", open);
      fig.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
    });
    lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  // Formulário de contato — valida e direciona ao WhatsApp com a mensagem pronta
  const form = document.getElementById("contactForm");
  const errorEl = document.getElementById("formError");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = (data.get("nome") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const mensagem = (data.get("mensagem") || "").toString().trim();
    if (!nome || !email || !mensagem) {
      errorEl.textContent = "Preencha nome, e-mail e mensagem.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "Informe um e-mail válido.";
      return;
    }
    if (!data.get("lgpd")) {
      errorEl.textContent = "Para enviar, autorize o tratamento dos dados.";
      return;
    }
    errorEl.textContent = "";
    const linhas = [
      "Olá! Gostaria de agendar uma conversa com a Lux.",
      `Nome: ${nome}`,
      data.get("empresa") ? `Empresa: ${data.get("empresa")}` : null,
      `E-mail: ${email}`,
      data.get("telefone") ? `Telefone: ${data.get("telefone")}` : null,
      `Mensagem: ${mensagem}`
    ].filter(Boolean);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(linhas.join("\n"))}`, "_blank", "noopener");
    form.reset();
  });
})();

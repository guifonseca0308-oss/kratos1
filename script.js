// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
  // Remove menu manual se ele existir para evitar duplicidade e conflito de IDs
  const existingNav = document.querySelector('nav');
  if (existingNav) existingNav.remove();

  // 1. Injetar o Menu dinamicamente
  const navContainer = document.createElement('nav');
  navContainer.innerHTML = `
    <a class="nav-logo" href="index.html">KRATOS</a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle">
    <label for="nav-toggle" class="nav-toggle-label"><span></span></label>
    <ul class="nav-links">
      <li><a href="index.html">Início</a></li>
      <li><a href="gameplay.html">Gameplay</a></li>
      <li><a href="bestiario.html">Bestiário</a></li>
      <li><a href="arvore-genealogica.html">Árvore Genealógica</a></li>
      <li><a href="historias.html">Histórias</a></li>
      <li><a href="platinar.html">Platinar</a></li>
      <li><a href="armas.html">Armas</a></li>
      <li><a href="estatisticas.html">Estatísticas</a></li>
      <li><a href="loja.html" class="nav-loja-highlight">LOJA</a></li>
    </ul>
    <span class="nav-omega">Ω</span>
  `;
  document.body.prepend(navContainer);

  // 2. Selecionar elementos após a injeção
  const navToggle = navContainer.querySelector('.nav-toggle');
  const navLinks = navContainer.querySelectorAll('.nav-links a');
  const nav = navContainer;

  // Marcar link ativo
  const currentPath = window.location.pathname.split("/").pop().split("#")[0] || "index.html";
  navLinks.forEach(link => {
    if (link.getAttribute('href').startsWith(currentPath) && currentPath !== "") {
      link.classList.add('active');
    }
  });

  // Função para controlar a trava de rolagem do fundo
  let scrollPosition = 0;
  const toggleBodyScroll = () => {
    if (navToggle.checked) {
      scrollPosition = window.pageYOffset;
      document.body.classList.add('no-scroll');
      document.body.style.top = `-${scrollPosition}px`;
      const menuList = nav.querySelector('.nav-links');
      if (menuList) menuList.scrollTop = 0;
    } else {
      document.body.classList.remove('no-scroll');
      document.body.style.top = '';
      window.scrollTo(0, scrollPosition);
    }
  };

  navToggle.addEventListener('change', toggleBodyScroll);

  // Adiciona um evento de clique em cada link do menu
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.checked = false; // Desmarca o checkbox, fechando o menu
      toggleBodyScroll(); // Destrava o scroll ao clicar em um link
    });
  });

  // Altera o fundo do nav ao rolar a página
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  });

  // Lógica para os botões da página Platinar
  const checklistBtn = document.querySelector('.tool-card:nth-child(1) button');
  const calcBtn = document.querySelector('.tool-card:nth-child(2) button');
  const mapBtn = document.querySelector('.tool-card:nth-child(3) button');
  const guideBtn = document.querySelector('.tool-card:nth-child(4) button');
  
  const checklistModal = document.getElementById('checklist-modal');
  const calcModal = document.getElementById('calc-modal');
  const closeButtons = document.querySelectorAll('.close-modal');
  
  const select = document.getElementById('upgrade-select');
  const resultDiv = document.getElementById('calc-result');

  if (checklistBtn) {
    checklistBtn.addEventListener('click', () => {
      checklistModal.style.display = 'flex';
    });
  }

  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      calcModal.style.display = 'flex';
    });
  }

  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      window.open('https://mapgenie.io/god-of-war-ragnarok', '_blank');
    });
  }

  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      window.location.href = 'gameplay.html#bosses';
    });
  }

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (calcModal) calcModal.style.display = 'none';
      if (checklistModal) checklistModal.style.display = 'none';
    });
  });

  if (select) {
    const costs = {
      "2": { mats: "1 Chama Congelada", hack: "1.250" },
      "3": { mats: "1 Chama Congelada", hack: "3.500" },
      "4": { mats: "1 Chama Congelada", hack: "8.000" },
      "5": { mats: "1 Chama Congelada", hack: "18.000" },
      "6": { mats: "1 Névoa Arrefecedora de Niflheim", hack: "50.000" }
    };

    select.addEventListener('change', (e) => {
      const val = e.target.value;
      if (costs[val]) {
        resultDiv.style.display = 'block';
        document.getElementById('res-mats').innerText = `Material: ${costs[val].mats}`;
        document.getElementById('res-hack').innerText = `Custo: ${costs[val].hack} Hacksilver`;
      } else {
        resultDiv.style.display = 'none';
      }
    });
  }

  // Lógica de Persistência do Checklist
  const checklistInputs = document.querySelectorAll('#checklist-container input');
  if (checklistInputs.length > 0) {
    // Carregar dados salvos
    checklistInputs.forEach(input => {
      const id = input.getAttribute('data-id');
      const savedState = localStorage.getItem(id);
      if (savedState === 'true') input.checked = true;

      // Salvar ao clicar
      input.addEventListener('change', () => {
        localStorage.setItem(id, input.checked);
      });
    });
  }

  // ─────────── SEGREDOS E EASTER EGGS ───────────
  
  // Rastreador de Segredos
  const foundSecrets = {
    rage: false,
    omega: false
  };

  const checkAllSecrets = () => {
    if (foundSecrets.rage && foundSecrets.omega) {
      const runeElement = document.querySelector('.hidden-rune');
      if (runeElement) runeElement.classList.add('all-found');
    }
  };

  // 1. Mensagem Oculta no Console
  console.log("%cᚴᚱᛅᛏᚬᛋ %c- A jornada para a platina começou. Cuidado com o que você desperta.", "color: #8B0000; font-size: 20px; font-weight: bold;", "color: #B8860B; font-size: 14px;");

  // 2. Código Secreto "GOD" (Modo Fúria)
  let inputSequence = "";
  document.addEventListener('keydown', (e) => {
    inputSequence += e.key.toUpperCase();
    inputSequence = inputSequence.slice(-3); // Mantém as últimas 3 letras
    if (inputSequence === "GOD") {
      foundSecrets.rage = true;
      checkAllSecrets();
      document.body.classList.toggle('rage-active');
      console.log("FÚRIA ESPARTANA ATIVADA!");
    }
  });

  // 3. O Segredo do Ômega (5 Cliques)
  const footerOmega = document.querySelector('.footer-omega');
  if (footerOmega) {
    let omegaClicks = 0;
    footerOmega.addEventListener('click', () => {
      omegaClicks++;
      if (omegaClicks === 5) {
        foundSecrets.omega = true;
        checkAllSecrets();
        footerOmega.style.color = "var(--gold)";
        alert("ᛒᚬᛏ - 'Apenas os dignos conhecem o caminho.'");
        omegaClicks = 0;
      }
    });
  }

  // 4. Injeção de Runas Ocultas (Aparece no hover no canto inferior direito)
  const runeMessages = {
    "index.html": "ᚴᚱᛅᛏᚬᛋ ᛚᛁᚠᛅᛋ", // Kratos vive
    "gameplay.html": "ᛅᚱᛏᛁ ᚬᚠ ᚢᛅᚱ", // Arte da Guerra
    "bestiario.html": "ᚠᛚᛅᚴᛁᛚᚢ ᚬᚠ ᚱᛁᛅᛚᛘᛋ", // Flagelo dos Reinos
    "arvore-genealogica.html": "ᛚᛁᚾᛁᛅᚴᛁ ᚬᚠ ᛒᛚᚢᛞ", // Linhagem de Sangue
    "historias.html": "ᛋᛅᚴᛅ ᚬᚠ ᚴᚬᛞᛋ", // Saga dos Deuses
    "platinar.html": "ᛒᛁ ᛒᛁᛏᛁᚱ", // Seja Melhor
    "armas.html": "ᛅᚱᛘᛋ ᚬᚠ ᚢᛅᚱ", // Armas de Guerra
    "estatisticas.html": "ᚱᛁᚴᚬᚱᛞᛋ ᚬᚠ ᚢᛅᚱ", // Registros de Guerra
    "loja.html": "ᚴᚢᛚᛞ ᚬᚠ ᚬᛚᛁᛘᛒᚢᛋ" // Ouro do Olimpo
  };

  const rune = document.createElement('div');
  rune.className = 'hidden-rune';
  rune.innerText = runeMessages[currentPath] || "ᚴᚱᛅᛏᚬᛋ";
  document.body.appendChild(rune);
});
const piazze = [
  {
    nome: "Piazza Pretoria",
    provincia: "Palermo",
    comune: "Palermo",
    categoria: "Civile e amministrativa",
    img: "immagini/Piazza Pretoria card.jpg",
    descrizione: "Situata nel centro storico di Palermo, Piazza Pretoria è uno dei principali spazi istituzionali della città. La presenza del Palazzo delle Aquile, sede del Municipio, rafforza il suo valore simbolico, civico e rappresentativo.",
    storia: "La piazza si colloca all’interno del nucleo storico urbano e nel tempo ha assunto un ruolo centrale nella vita pubblica cittadina. Il suo significato è legato sia alla configurazione architettonica dello spazio sia alla presenza delle funzioni civili che vi si affacciano.",
    ruolo: "Spazio istituzionale centrale e luogo di riferimento urbano.",
    istituzioni: ["Palazzo delle Aquile (Municipio)"],
    funzioni: ["Spazio pubblico di riferimento", "Funzione civica e collettiva", "Luogo di rappresentanza"],
    elementi: ["Fontana Pretoria", "Quinte architettoniche storiche"]
  },
  {
    nome: "Piazza Duomo",
    provincia: "Catania",
    comune: "Catania",
    categoria: "Religiosa e civica",
    img: "immagini/Piazza Duomo CT card.jpg",
    descrizione: "Piazza Duomo è il cuore istituzionale della città di Catania. Ospita la Cattedrale di Sant’Agata e il Palazzo degli Elefanti, sede del Municipio, configurandosi come spazio di rappresentanza e cerimonie pubbliche.",
    storia: "La piazza si è consolidata nel tempo come fulcro simbolico del centro cittadino. La compresenza di edifici religiosi e civili ne ha definito il ruolo come luogo della memoria urbana e delle principali occasioni collettive.",
    ruolo: "Cuore istituzionale della città e spazio di rappresentanza.",
    istituzioni: ["Cattedrale di Sant’Agata", "Palazzo degli Elefanti (Municipio)"],
    funzioni: ["Cerimonie pubbliche", "Eventi urbani", "Ritrovo collettivo"],
    elementi: ["Fontana dell’Elefante", "Facciate barocche"]
  },
  {
    nome: "Piazza Duomo",
    provincia: "Messina",
    comune: "Messina",
    categoria: "Religiosa e simbolica",
    img: "immagini/Piazza Duomo ME card.jpg",
    descrizione: "Piazza Duomo a Messina è uno spazio simbolico principale della città. La presenza del Duomo e del Campanile Astronomico ne sottolinea la centralità urbana e la riconoscibilità collettiva.",
    storia: "La piazza è storicamente legata alla definizione del centro cittadino e alla dimensione religiosa e monumentale dello spazio pubblico. Nel tempo ha mantenuto una forte funzione simbolica e urbana.",
    ruolo: "Spazio simbolico principale e nodo centrale della città.",
    istituzioni: ["Duomo di Messina"],
    funzioni: ["Riferimento urbano", "Spazio collettivo", "Luogo di attraversamento e sosta"],
    elementi: ["Campanile Astronomico", "Impianto monumentale del sagrato"]
  },
  {
    nome: "Piazza Municipio",
    provincia: "Agrigento",
    comune: "Agrigento",
    categoria: "Amministrativa",
    img: "immagini/piazza municipio card.jpg",
    descrizione: "Piazza Municipio è stata selezionata per il suo carattere amministrativo e per la coerenza con il criterio istituzionale adottato nel progetto. Rappresenta un punto centrale per la lettura civica della città.",
    storia: "Lo spazio si è definito nel rapporto con il Municipio e con la funzione amministrativa del centro urbano. La piazza si presenta come luogo di riconoscimento della dimensione pubblica e istituzionale della città.",
    ruolo: "Centro amministrativo e spazio civico di riferimento.",
    istituzioni: ["Municipio"],
    funzioni: ["Rappresentanza amministrativa", "Spazio civico", "Luogo di relazione urbana"],
    elementi: ["Edificio municipale", "Spazio urbano centrale"]
  },
  {
    nome: "Piazza Vittorio Emanuele",
    provincia: "Trapani",
    comune: "Trapani",
    categoria: "Rappresentativa",
    img: "immagini/Piazza Vittorio Emanuele TP card.jpg.webp",
    descrizione: "Piazza Vittorio Emanuele è uno spazio urbano centrale della città di Trapani. La vicinanza a edifici istituzionali e il suo ruolo rappresentativo la rendono coerente con l’impostazione del progetto.",
    storia: "La piazza è diventata progressivamente un riferimento urbano riconoscibile, capace di collegare la dimensione civica della città con una funzione rappresentativa più ampia.",
    ruolo: "Spazio urbano centrale con valore rappresentativo.",
    istituzioni: ["Edifici istituzionali nelle vicinanze"],
    funzioni: ["Ritrovo urbano", "Attraversamento", "Spazio simbolico cittadino"],
    elementi: ["Ampio spazio aperto", "Relazione con il tessuto istituzionale"]
  },
  {
    nome: "Piazza Duomo",
    provincia: "Siracusa",
    comune: "Siracusa",
    categoria: "Religiosa e storica",
    img: "immagini/piazza duomo SR card.jpg",
    descrizione: "Piazza Duomo a Siracusa è il fulcro di Ortigia e uno spazio altamente rappresentativo. La presenza della Cattedrale e di edifici storici istituzionali rafforza il suo ruolo come centro simbolico della città.",
    storia: "La piazza concentra una lunga stratificazione urbana e rappresenta uno dei luoghi più riconoscibili del tessuto storico di Siracusa. La sua configurazione la rende un luogo di forte identità urbana.",
    ruolo: "Fulcro urbano e spazio altamente rappresentativo.",
    istituzioni: ["Cattedrale", "Edifici storici istituzionali"],
    funzioni: ["Cerimonie", "Incontri pubblici", "Riferimento culturale e urbano"],
    elementi: ["Quinte architettoniche storiche", "Spazio monumentale di Ortigia"]
  },
  {
    nome: "Piazza San Giovanni",
    provincia: "Ragusa",
    comune: "Ragusa",
    categoria: "Religiosa e urbana",
    img: "immagini/Piazza San Giovanni card.jpg",
    descrizione: "Piazza San Giovanni ospita la Cattedrale di San Giovanni Battista ed è il centro religioso e urbano della parte moderna di Ragusa. Il suo ruolo è insieme istituzionale, rappresentativo e collettivo.",
    storia: "La piazza si è configurata come spazio cardine della Ragusa moderna, in relazione diretta con la Cattedrale e con la funzione di centralità urbana e sociale svolta nel tempo.",
    ruolo: "Centro religioso e urbano della parte moderna della città.",
    istituzioni: ["Cattedrale di San Giovanni Battista"],
    funzioni: ["Ritrovo collettivo", "Funzione religiosa", "Piazza di rappresentanza"],
    elementi: ["Facciata della Cattedrale", "Scalinata e impianto prospettico"]
  },
  {
    nome: "Piazza Garibaldi",
    provincia: "Caltanissetta",
    comune: "Caltanissetta",
    categoria: "Religiosa e civica",
    img: "immagini/piazza garibaldi CL card .jpg",
    descrizione: "Piazza Garibaldi è la piazza principale della città. Ospita la Cattedrale di Santa Maria La Nova e presenta la presenza del Municipio, combinando funzione religiosa e ruolo civico.",
    storia: "La piazza si è affermata come spazio principale del centro cittadino e come luogo di convergenza delle funzioni pubbliche, religiose e collettive.",
    ruolo: "Piazza principale della città e spazio di riferimento urbano.",
    istituzioni: ["Cattedrale di Santa Maria La Nova", "Municipio"],
    funzioni: ["Eventi urbani", "Uso collettivo", "Rappresentanza civica e religiosa"],
    elementi: ["Cattedrale", "Configurazione centrale dello spazio urbano"]
  },
  {
 nome: "Piazza Vittorio Emanuele",
  provincia: "Enna",
  comune: "Enna",
  categoria: "Civica e rappresentativa",
  img: "immagini/piazza vittorio emanuele enna card.JPEG",
  descrizione: "Piazza Vittorio Emanuele rappresenta uno degli spazi centrali della città di Enna e svolge una funzione di rappresentanza urbana e collettiva.",
  storia: "La piazza si è affermata nel tempo come luogo di incontro e riferimento per la vita cittadina, collegando funzioni civiche, sociali e simboliche.",
  ruolo: "Spazio urbano centrale e luogo di riferimento cittadino.",
  istituzioni: ["Edifici civili e istituzionali della città"],
  funzioni: ["Spazio pubblico di incontro", "Rappresentanza urbana", "Luogo di attraversamento e relazione"],
  elementi: ["Spazio urbano centrale", "Relazione con il tessuto storico della città"]
  }
  
  
  
];

const gruppiIstituzioni = [
  {
    titolo: "Piazze con cattedrale",
    testo: "Spazi in cui la presenza della Cattedrale determina la gerarchia urbana e il valore simbolico del luogo.",
    esempi: ["Catania", "Messina", "Siracusa", "Ragusa", "Caltanissetta"]
  },
  {
    titolo: "Piazze con municipio",
    testo: "Piazze che ospitano direttamente il Municipio o risultano strettamente connesse al centro amministrativo della città.",
    esempi: ["Palermo", "Catania", "Agrigento", "Caltanissetta"]
  },
  {
    titolo: "Piazze con funzione rappresentativa",
    testo: "Spazi riconoscibili come luoghi simbolici, scenografici e pubblici della città.",
    esempi: ["Trapani", "Siracusa", "Palermo"]
  },
  {
    titolo: "Piazze come fulcro urbano",
    testo: "Luoghi centrali che organizzano la percezione e l’uso collettivo dello spazio cittadino.",
    esempi: ["Catania", "Messina", "Siracusa", "Ragusa"]
  }
];

const esclusioni = [
  "Piazze secondarie o di quartiere",
  "Spazi pubblici privi di funzione istituzionale significativa",
  "Analisi approfondita dei singoli monumenti",
  "Guida turistica completa della città"
];

const piazzeGrid = document.getElementById("piazze-grid");
const homePreviewGrid = document.getElementById("home-preview-grid");
const istituzioniGrid = document.getElementById("istituzioni-grid");
const esclusioniList = document.getElementById("esclusioni-list");
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("[data-page-link]");

function createCardMarkup(piazza, index) {
  return `
    <article class="card" data-index="${index}">
      <div class="card-media">
        <img src="${piazza.img}" alt="${piazza.nome} - ${piazza.comune}">
      </div>
      <div class="card-body">
        <span class="tag">${piazza.categoria}</span>
        <h3>${piazza.nome}</h3>
        <p>${piazza.comune}</p>
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      showPage("piazze");
      updateDettaglio(Number(card.dataset.index));
      const detailSection = document.getElementById("dettaglio-piazza");
      if (detailSection) {
        detailSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function renderPiazze() {
  if (!piazzeGrid) return;
  piazzeGrid.innerHTML = piazze.map((piazza, index) => createCardMarkup(piazza, index)).join("");
  bindCardEvents(piazzeGrid);
}

function renderHomePreview() {
  if (!homePreviewGrid) return;
  homePreviewGrid.innerHTML = piazze.map((piazza, index) => createCardMarkup(piazza, index)).join("");
  bindCardEvents(homePreviewGrid);
}

function renderIstituzioni() {
  if (!istituzioniGrid) return;

  istituzioniGrid.innerHTML = gruppiIstituzioni.map(gruppo => `
    <article class="card">
      <div class="card-body">
        <span class="tag">Classificazione</span>
        <h3>${gruppo.titolo}</h3>
        <p>${gruppo.testo}</p>
        <p><strong>Città:</strong> ${gruppo.esempi.join(", ")}</p>
      </div>
    </article>
  `).join("");
}

function renderEsclusioni() {
  if (!esclusioniList) return;

  esclusioniList.innerHTML = esclusioni.map(item => `
    <div class="feature">
      <strong>Esclusione</strong>
      <span>${item}</span>
    </div>
  `).join("");
}

function renderMeta(piazza) {
  const detailMeta = document.getElementById("detail-meta");
  if (!detailMeta) return;

  detailMeta.innerHTML = `
    <div class="meta-box">
      <strong>Provincia</strong>
      <span>${piazza.provincia}</span>
    </div>
    <div class="meta-box">
      <strong>Comune</strong>
      <span>${piazza.comune}</span>
    </div>
    <div class="meta-box">
      <strong>Ruolo urbano</strong>
      <span>${piazza.ruolo}</span>
    </div>
  `;
}

function renderFeatureList(targetId, items, label) {
  const target = document.getElementById(targetId);
  if (!target) return;

  target.innerHTML = items.map(item => `
    <div class="feature">
      <strong>${label}</strong>
      <span>${item}</span>
    </div>
  `).join("");
}

function updateDettaglio(index) {
  const piazza = piazze[index];
  if (!piazza) return;

  const title = document.getElementById("detail-title");
  const subtitle = document.getElementById("detail-subtitle");
  const image = document.getElementById("detail-image");
  const description = document.getElementById("detail-description");
  const history = document.getElementById("detail-history");

  if (title) title.textContent = `${piazza.nome} – ${piazza.comune}`;
  if (subtitle) subtitle.textContent = `Scheda dedicata alla piazza principale di ${piazza.comune}, selezionata per il suo valore urbano e istituzionale.`;
  if (image) {
    image.src = piazza.img;
    image.alt = `${piazza.nome} - ${piazza.comune}`;
  }
  if (description) description.textContent = piazza.descrizione;
  if (history) history.textContent = piazza.storia;

  renderMeta(piazza);
  renderFeatureList("detail-istituzioni", piazza.istituzioni, "Istituzione");
  renderFeatureList("detail-funzioni", piazza.funzioni, "Funzione");
  renderFeatureList("detail-elementi", piazza.elementi, "Elemento");
}

function showPage(pageId) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.pageLink === pageId);
  });
}

function bindNavigation() {
  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const targetPage = link.dataset.pageLink;
      showPage(targetPage);
      history.replaceState(null, "", `#${targetPage}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  renderPiazze();
  renderHomePreview();
  renderIstituzioni();
  renderEsclusioni();
  updateDettaglio(1);
  bindNavigation();

  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById(hash)) {
    showPage(hash);
  } else {
    showPage("home");
  }
});

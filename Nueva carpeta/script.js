const sectionOverlay = document.querySelector("#sectionOverlay");
const sectionContent = document.querySelector("#sectionContent");
const letterOverlay = document.querySelector("#letterOverlay");
const letterTitle = document.querySelector("#letterTitle");
const letterMessage = document.querySelector("#letterMessage");

let lastScratchIndex = -1;

const sections = {
  carta: [
    '<p class="dialog-eyebrow">Una carta, en tres partes</p>',
    '<h2 id="sectionTitle">Unas cositas para ti</h2>',
    '<p class="dialog-intro">Abre cada sobre cuando quieras</p>',
    '<button class="envelope" type="button" data-letter-title="Lo que admiro de ti" data-letter="Admiro tu forma de hacer que hasta un día normal se sienta más bonito, admiro tu manera de ver el mundo, admiro lo creativa y dedicada que eres, admiro tu personalidad y las cositas que haces, admiro el trato que le das a los demas con tanta paciencia, admiro tu sentido del humor."><strong>Lo que admiro de ti</strong><small>Toca para abrir este sobre</small></button>',
    '<button class="envelope" type="button" data-letter-title="Xq me enamore de ti?" data-letter="Me enamoré de ti xq despues de tanto tiempo senti lo que es el verdadero amor y paz. Me enamore de tu sonrisa, de la manera en que me haces sentir aunque muchas veces no se como explicarlo con palabras, de tus ojos, de tu voz, de tus cachetes, mas alla de lo fisico me enamore de lo que eres por dentro de tus virtudes, tus ocurrencias, tus defectos, de como te enojas (con cuchillo y todo) y de hasta esas pequeñas cosas que dices q te hacen complicada, eso es lo que te hace perfecta. Te amo mucho."><strong>Xq me enamore de ti?</strong><small>Toca para abrir este sobre</small></button>',
    '<button class="envelope" type="button" data-letter-title="Lo que agradezco de ti" data-letter="Lo que mas agradezco de ti es la forma en la q volviste a llegar a mi vida y todo lo bonito q me haces sentir, agradezco mucho tu cariño y tu paciencia. Gracias por estar conmigo y por darme esos motivos para sentirme afortunado de tenerte. No sabes cuanto valoro tenerte en mi vida"><strong>Lo que agradezco de ti</strong><small>Toca para abrir este sobre</small></button>'
  ].join(""),
  raspa: [
    '<p class="dialog-eyebrow">Una sorpresa para ti</p>',
    '<h2 id="sectionTitle">Raspa y descubre</h2>',
    '<p class="dialog-intro">Usa tu dedito para descubrir lo escondido</p>',
    '<div id="scratchArea"></div>'
  ].join(""),
  poema: [
    '<p class="dialog-eyebrow">Unas líneas para ti</p>',
    '<h2 id="sectionTitle">Un poema para ti amor</h2>',
    '<p class="dialog-intro"></p>',
    '<div class="poem-text">Entre mis días favoritos,<br>siempre aparece uno contigo.<br>Gracias por ser tú,<br>y compartir tus días conmigo. </div>'
  ].join("")
};

const compliments = [
  ["Hasta tus enojos me gustan", "Aunque a veces tengas un caracter me das mucho gusto cuando estas asi"],
  ["Eres única, Chetes", "tienes una personalidad que no cambiaria por nada incluso tus ocurrencias mas raras me encantan"],
  ["Contigo todo es más divertido", "Hasta hablar de cualquier tontería se vuelve un recuerdo bonito"],
  ["Admiro mucho cómo eres", "Tu forma de ver las cosas y tratar a los demás dice mucho de ti "],
  ["Tienes algo especial", "Contigo encuentro una tranquilidad que no se siente con nadie mas"],
  ["Mi parte favorita de muchos días", "Es cuando me abrazas y me haces sentir que todo está bien"],
];

function openSection(name) {
  sectionContent.innerHTML = sections[name];
  sectionOverlay.classList.add("open");
  sectionOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (name === "raspa") setupScratchCard();
  document.querySelector("#closeSection").focus();
}

function closeLetter() {
  letterOverlay.classList.remove("open");
  letterOverlay.setAttribute("aria-hidden", "true");
}

function closeSection() {
  closeLetter();
  sectionOverlay.classList.remove("open");
  sectionOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  sectionContent.innerHTML = "";
}

function chooseCompliment() {
  let nextIndex = Math.floor(Math.random() * compliments.length);
  if (compliments.length > 1 && nextIndex === lastScratchIndex) {
    nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (compliments.length - 1))) % compliments.length;
  }
  lastScratchIndex = nextIndex;
  return compliments[nextIndex];
}

function setupScratchCard() {
  const area = document.querySelector("#scratchArea");

  function showNewCompliment() {
    const compliment = chooseCompliment();
    area.innerHTML = [
      '<div class="scratch-card">',
      '<div class="scratch-message"><span class="big">💌</span><strong>',
      compliment[0],
      '</strong><p>',
      compliment[1],
      '</p></div>',
      '<canvas class="scratch-canvas" id="scratchCanvas" aria-label="Raspa la tarjeta con el dedo para ver"></canvas>',
      '</div>',
      '<p class="scratch-hint" id="scratchHint">Raspa aquí con tu dedo</p>',
      '<button class="scratch-again" id="scratchAgain" type="button">Otra tarjeta ↻</button>'
    ].join("");

    prepareScratchCanvas();
  }

  function prepareScratchCanvas() {
    const canvas = document.querySelector("#scratchCanvas");
    const context = canvas.getContext("2d");
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    let isScratching = false;

    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const coverGradient = context.createLinearGradient(0, 0, bounds.width, bounds.height);
    coverGradient.addColorStop(0, "#e8c3b3");
    coverGradient.addColorStop(1, "#d6b2a8");
    context.fillStyle = coverGradient;
    context.fillRect(0, 0, bounds.width, bounds.height);
    context.fillStyle = "#fffaf6";
    context.textAlign = "center";
    context.font = "600 18px system-ui";
    context.fillText("Raspa aquí", bounds.width / 2, bounds.height / 2 - 2);
    context.font = "13px system-ui";
    context.fillText("con tu dedito", bounds.width / 2, bounds.height / 2 + 23);

    function eraseAt(event) {
      const rect = canvas.getBoundingClientRect();
      context.globalCompositeOperation = "destination-out";
      context.beginPath();
      context.arc(event.clientX - rect.left, event.clientY - rect.top, 24, 0, Math.PI * 2);
      context.fill();
    }

    function revealIfEnoughIsScratched() {
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let erasedSamples = 0;
      let sampleCount = 0;

      for (let alphaIndex = 3; alphaIndex < pixels.length; alphaIndex += 32) {
        sampleCount += 1;
        if (pixels[alphaIndex] === 0) erasedSamples += 1;
      }

      if (erasedSamples / sampleCount >= 0.32) {
        canvas.classList.add("cleared");
        document.querySelector("#scratchHint").textContent = "Lo descubriste!";
      }
    }

    canvas.addEventListener("pointerdown", event => {
      isScratching = true;
      canvas.setPointerCapture(event.pointerId);
      eraseAt(event);
    });
    canvas.addEventListener("pointermove", event => {
      if (isScratching) eraseAt(event);
    });
    canvas.addEventListener("pointerup", () => {
      isScratching = false;
      revealIfEnoughIsScratched();
    });
    canvas.addEventListener("pointercancel", () => {
      isScratching = false;
    });
    document.querySelector("#scratchAgain").addEventListener("click", showNewCompliment);
  }

  showNewCompliment();
}

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => openSection(button.dataset.open));
});

document.querySelector("#closeSection").addEventListener("click", closeSection);
document.querySelector("#backToHome").addEventListener("click", closeSection);
sectionOverlay.addEventListener("click", event => {
  if (event.target === sectionOverlay) closeSection();
});

document.querySelector("#closeLetter").addEventListener("click", closeLetter);
letterOverlay.addEventListener("click", event => {
  if (event.target === letterOverlay) closeLetter();
});

sectionContent.addEventListener("click", event => {
  const envelope = event.target.closest("[data-letter]");
  if (!envelope) return;

  letterTitle.textContent = envelope.dataset.letterTitle;
  letterMessage.textContent = envelope.dataset.letter;
  letterOverlay.classList.add("open");
  letterOverlay.setAttribute("aria-hidden", "false");
  document.querySelector("#closeLetter").focus();
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  if (letterOverlay.classList.contains("open")) {
    closeLetter();
  } else if (sectionOverlay.classList.contains("open")) {
    closeSection();
  }
});

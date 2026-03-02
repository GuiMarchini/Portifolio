 // timer da intro com assinatura
document.body.style.overflow = 'hidden';
document.documentElement.style.overflow = 'hidden';


setTimeout(() => {
    const intro = document.getElementById('intro');
    intro.classList.add('hidden');

    setTimeout(() => {
        intro.style.display = 'none';
        document.body.style.overflow = ''; 
        document.documentElement.style.overflow = '';
        window.scrollTo(0, 0);                  
    }, 1000);
}, 2500);







 //bolinha do cursor

const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll(".circle");




const darkColors = [
  "#ffb56b",
  "#fdaf69",
  "#f89d63",
  "#f59761",
  "#ef865e",
  "#ec805d",
  "#e36e5c",
  "#df685c",
  "#d5585c",
  "#d1525c",
  "#c5415d",
  "#c03b5d",
  "#b22c5e",
  "#ac265e",
  "#9c155f",
  "#950f5f",
  "#830060",
  "#7c0060",
  "#680060",
  "#60005f",
  "#48005f",
  "#3d005e"
];

const lightColors = [
  "#6a0dad", // roxo escuro
  "#7b1fa2",
  "#8e24aa",
  "#9c27b0",
  "#ab47bc",
  "#ba68c8",
  "#9575cd",
  "#7986cb",
  "#5d70d8ff",
  "#2baeb7ff", // azul escuro
  "#2baeb7ff",
  "#2baeb7ff",
  "#2baeb7ff",
  "#2baeb7ff",
  "#2baeb7ff",
  "#2baeb7ff",
  "#2baeb7ff",
  "#2baeb7ff",
  "#27969eff",
  "#2b96b7ff",
  "#2b8bb7ff",
  "#2b78b7ff"
];

function updateCursorColors(colors) {

circles.forEach(function (circle, index) {
  circle.x = 0;
  circle.y = 0;
  circle.style.backgroundColor = colors[index % colors.length];
});
}

updateCursorColors(darkColors);

window.addEventListener("mousemove", function(e){
  coords.x = e.clientX;
  coords.y = e.clientY;
  
});

function animateCircles() {
  
  let x = coords.x;
  let y = coords.y;
  
  circles.forEach(function (circle, index) {
    circle.style.left = x - 12 + "px";
    circle.style.top = y - 12 + "px";
    
    circle.style.scale = (circles.length - index) / circles.length;
    
    circle.x = x;
    circle.y = y;

    const nextCircle = circles[index + 1] || circles[0];
    x += (nextCircle.x - x) * 0.3;
    y += (nextCircle.y - y) * 0.3;
  });
 
  requestAnimationFrame(animateCircles);
}

animateCircles();




 //fundo da skill tree


let STAR_COLOR = '#fff';
let STAR_SIZE = 2;
const STAR_MIN_SCALE = 0.1;
const OVERFLOW_THRESHOLD = 50;
const STAR_COUNT = ( window.innerWidth + window.innerHeight ) / 8;

const canvas = document.querySelector('#sec3 canvas');
      context = canvas.getContext( '2d' );

let scale = 1, 
    width,
    height;

let stars = [];

let pointerX,
    pointerY;

let velocity = { x: 0, y: 0, tx: 0, ty: 0, z: 0.0005 };

let touchInput = false;

generate();
resize();
step();

window.onresize = resize;
canvas.onmousemove = onMouseMove;
canvas.ontouchmove = onTouchMove;
canvas.ontouchend = onMouseLeave;
document.onmouseleave = onMouseLeave;

function generate() {

   for( let i = 0; i < STAR_COUNT; i++ ) {
    stars.push({
      x: 0,
      y: 0,
      z: STAR_MIN_SCALE + Math.random() * ( 1 - STAR_MIN_SCALE )
    });
   }

}

function placeStar( star ) {

  star.x = Math.random() * width;
  star.y = Math.random() * height;

}

function recycleStar( star ) {

  let direction = 'z';

  let vx = Math.abs( velocity.x ),
	    vy = Math.abs( velocity.y );

  if( vx > 1 || vy > 1 ) {
    let axis;

    if( vx > vy ) {
      axis = Math.random() < vx / ( vx + vy ) ? 'h' : 'v';
    }
    else {
      axis = Math.random() < vy / ( vx + vy ) ? 'v' : 'h';
    }

    if( axis === 'h' ) {
      direction = velocity.x > 0 ? 'l' : 'r';
    }
    else {
      direction = velocity.y > 0 ? 't' : 'b';
    }
  }
  
  star.z = STAR_MIN_SCALE + Math.random() * ( 1 - STAR_MIN_SCALE );

  if( direction === 'z' ) {
    star.z = 0.1;
    star.x = Math.random() * width;
    star.y = Math.random() * height;
  }
  else if( direction === 'l' ) {
    star.x = -OVERFLOW_THRESHOLD;
    star.y = height * Math.random();
  }
  else if( direction === 'r' ) {
    star.x = width + OVERFLOW_THRESHOLD;
    star.y = height * Math.random();
  }
  else if( direction === 't' ) {
    star.x = width * Math.random();
    star.y = -OVERFLOW_THRESHOLD;
  }
  else if( direction === 'b' ) {
    star.x = width * Math.random();
    star.y = height + OVERFLOW_THRESHOLD;
  }

}

function resize() {

  scale = window.devicePixelRatio || 1;

  width = window.innerWidth * scale;
  height = window.innerHeight * scale;

  canvas.width = width;
  canvas.height = height;

  stars.forEach( placeStar );

}

function step() {

  context.clearRect( 0, 0, width, height );

  update();
  render();

  requestAnimationFrame( step );

}

function update() {

  velocity.tx *= 0.96;
  velocity.ty *= 0.96;

  velocity.x += ( velocity.tx - velocity.x ) * 0.0002;
  velocity.y += ( velocity.ty - velocity.y ) * 0.0002;

  stars.forEach( ( star ) => {

    star.x += velocity.x * star.z;
    star.y += velocity.y * star.z;

    star.x += ( star.x - width/2 ) * velocity.z * star.z;
    star.y += ( star.y - height/2 ) * velocity.z * star.z;
    star.z += velocity.z;
  

    if( star.x < -OVERFLOW_THRESHOLD || star.x > width + OVERFLOW_THRESHOLD || star.y < -OVERFLOW_THRESHOLD || star.y > height + OVERFLOW_THRESHOLD ) {
      recycleStar( star );
    }

  } );

}

function render() {

  stars.forEach( ( star ) => {

    context.beginPath();
    context.lineCap = 'round';
    context.lineWidth = STAR_SIZE * star.z * scale;
    context.globalAlpha = 0.5 + 0.5*Math.random();
    context.strokeStyle = STAR_COLOR;

    context.beginPath();
    context.moveTo( star.x, star.y );

    var tailX = velocity.x * 2,
        tailY = velocity.y * 2;


    if( Math.abs( tailX ) < 0.1 ) tailX = 0.5;
    if( Math.abs( tailY ) < 0.1 ) tailY = 0.5;

    context.lineTo( star.x + tailX, star.y + tailY );

    context.stroke();

  } );

}

function movePointer( x, y ) {

  if( typeof pointerX === 'number' && typeof pointerY === 'number' ) {

    let ox = x - pointerX,
        oy = y - pointerY;

    velocity.tx = velocity.tx + ( ox / 8*scale ) * ( touchInput ? 1 : -1 );
    velocity.ty = velocity.ty + ( oy / 8*scale ) * ( touchInput ? 1 : -1 );

  }

  pointerX = x;
  pointerY = y;

}

function onMouseMove( event ) {

  touchInput = false;

  movePointer( event.clientX, event.clientY );

}

function onTouchMove( event ) {

  touchInput = true;

  movePointer( event.touches[0].clientX, event.touches[0].clientY, true );

  event.preventDefault();

}

function onMouseLeave() {

  pointerX = null;
  pointerY = null;

}

//VANTA


let vantaEffect;

function initVanta(bgColor = 0x000000) {
  if (vantaEffect) {
    vantaEffect.destroy();  // Limpa o efeito anterior
  }

  vantaEffect = VANTA.WAVES({
    el: "#background", // seu container
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 1000.00,
    minWidth: 1000.00,
    scale: 1.00,
    scaleMobile: 1.00,
    color: bgColor,
    shininess: 63.00,
    waveHeight: 10.50,
    waveSpeed: 0.60,
    zoom: 1.20,
  });
}

// Inicia no modo escuro
initVanta(0x000000);


//LightMode

let mode = document.getElementById("darkmode");
let sol = document.getElementById("sol")
let lua = document.getElementById("lua")

mode.onclick = function () {
  document.body.classList.toggle("lightmode");

  const isLightMode = document.body.classList.contains("lightmode");

  if (isLightMode) {
    initVanta(0x898989);
    updateCursorColors(lightColors);
    STAR_COLOR = "#000000"
    STAR_SIZE = 4
    sol.style.opacity = "1"
    lua.style.opacity = "0"
   

  } else {
    initVanta(0x000000);
    updateCursorColors(darkColors);
    STAR_COLOR = "#ffffff"
    STAR_SIZE = 2
    lua.style.opacity = "1"
    sol.style.opacity = "0"
    
  }
};

console.log()

//animação github

const bola = document.getElementById("bola-git");
const div = document.getElementById("div-github");


const anim = bola.animate(
  [
    { left: "0", transform: "translateY(-50%) rotate(0deg)" },
    { left: "calc(100% - 100px)", transform: "translateY(-50%) rotate(360deg)" }
  ],
  {
    duration: 4000, 
    iterations: Infinity,
    direction: "alternate",
    easing: "ease-in-out"
  }
);


div.addEventListener("mouseenter", () => {
  anim.playbackRate = 0.2; // desacelera
});


div.addEventListener("mouseleave", () => {
  anim.playbackRate = 1; 
});

// máscara para telefone

let telefone = document.getElementById("telefone");

telefone.addEventListener("input", mascara_telefone);

function mascara_telefone () {
  let TELEFONE = document.getElementById("telefone").value;
  TELEFONE = TELEFONE.slice(0,16)
  document.getElementById("telefone").value = TELEFONE;
  
  if (TELEFONE[0]!="(")
  {
    if (TELEFONE[0]!=undefined)
    {
      document.getElementById("telefone").value = TELEFONE.slice(0,0) + "(" + TELEFONE[0];
    }
  }
  
  if (TELEFONE[3]!=")")
  {
    if (TELEFONE[3]!=undefined)
    {
      document.getElementById("telefone").value = TELEFONE.slice(0,3) + ") " + TELEFONE[3] + " ";
    }
  }
  
  
  
    if (TELEFONE[11]!="-")
  {
    if (TELEFONE[11]!=undefined)
    {
      document.getElementById("telefone").value = TELEFONE.slice(0,11) + "-" + TELEFONE[11];
    }
  }
  
}

//Permitir apenas letra no campo de nome e número no campo telefone

const nome = document.getElementById('nome');

nome.addEventListener('input', function(event) {
  const valor = this.value.replace(/[^a-zA-Z\s]/g, '');
  this.value = valor;
});

const apenasnumero = document.getElementById('telefone');

apenasnumero.addEventListener('keydown', function(event) {
  if (["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(event.key)) {
    return;
  }

  if (!/[0-9]/.test(event.key)) {
    event.preventDefault();
  }
});


//Local Storage Para Dark Mode


let darkmodebtn = document.getElementById("darkmode");

function dark(){
  if(darkmodebtn.checked){
  document.body.classList.add("lightmode")
  localStorage.setItem("mode", "claro")
  initVanta(0x898989);
}
else{
  document.body.classList.remove("lightmode")
  localStorage.setItem("mode", "escuro")
  initVanta(0x000000); // fundo escuro
}
}

addEventListener("DOMContentLoaded", ()=>{
  let status = localStorage.getItem("mode")
  if(status ==="escuro"){
    darkmodebtn.checked = true
  }
  else {
    darkmodebtn.checked = false
  }
  dark()
})


//Ajustar header dependendo de qual section estou

const border = document.getElementById('border');

const sections = [
  { id: 'sec2', left: '0%', width: '220px' },  
  { id: 'sec3', left: '15%', width: '130px' },  
  { id: 'sec-proj', left: '25%', width: '165px' }, 
  { id: 'sec-contato', left: '39%', width: '140px' }
];


const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const section = sections.find(s => s.id === entry.target.id);
      if (section) {
        border.style.left = section.left;
        border.style.width = section.width;
      }
    }
  });
}, {
  threshold: 0.5 
});

sections.forEach(section => {
  const el = document.getElementById(section.id);
  if (el) observer.observe(el);
});


//Modal Form

let aviso = document.getElementById("fundo-aviso");
let abrir = document.getElementById("enviar");
let fechar = document.getElementById("btn-fechar");
let form = document.getElementById("grid-contato");

form.addEventListener("submit", function(e){
  e.preventDefault();
  aviso.style.display = "block";
  aviso.style.opacity = "1";
  form.reset();
});

abrir.onclick = function (){
  aviso.style.display = "block"
   aviso.style.opacity = "1";
  document.body.style.overflowY = "hidden";
}

fechar.onclick = function (){
  aviso.style.display = "none"
  document.body.style.overflowY = "auto";
  
}


//Animação desenvolvedor

let textElement = document.getElementById("changing-text");
const palavras = ["WEB", "FRONT-END", "BACK-END"];
let palavraIndex = 0;
let charIndex = 0;
let apagando = false;

function digitar() {
  const palavraAtual = palavras[palavraIndex];

  if (!apagando) {
    textElement.textContent = palavraAtual.slice(0, ++charIndex);
    if (charIndex === palavraAtual.length) {
      apagando = true;
      setTimeout(digitar, 1500); // pausa antes de apagar
      return;
    }
  } else {
    textElement.textContent = palavraAtual.slice(0, --charIndex);
    if (charIndex === 0) {
      apagando = false;
      palavraIndex = (palavraIndex + 1) % palavras.length; // próxima palavra
    }
  }

  const velocidade = apagando ? 50 : 100;
  setTimeout(digitar, velocidade);
}

digitar();



// ==== TRADUÇÃO COMPLETA DO SITE (com formulário e sem recarregar) ====

const translations = {
  pt: {
    about: `Olá, sou o Guilherme Marchini, tenho 17 anos e estou cursando o ensino médio técnico do COTEMIG. Entusiasmado por tecnologia, busco conhecimento e
    qualificação na área de informática para aprimorar minha formação técnica. Morei por 2 anos nos Estados Unidos, em Windermere na Florida, onde fui alfabetizado. Tenho o inglês fluente, excelente comunicação social, trabalho em equipe e disposição para aprender.`,
    menu: ["Sobre Mim", "Skills", "Projetos", "Contato"],
    idioma: "PT",
    resume: "MEU CURRÍCULO",
    projTitle: "PROJETOS",
    projTexts: [
      "Site desenvolvido para fins escolares, como uma simulação de e-commerce.",
      "Site desenvolvido para fins escolares, representando uma galeria de fotos.",
      "Site desenvolvido para fins escolares, sendo um template de arquitetura."
    ],
    projExplore: "Explorar >",
    skillTitle: "SKILL TREE",
    skills: [
      {
        title: "HTML",
        desc: "(HyperText Markup Language) é a linguagem padrão usada para criar e estruturar conteúdo em páginas da web."
      },
      {
        title: "CSS",
        desc: "(Cascading Style Sheets) é a linguagem usada para definir a aparência e outros aspectos visuais do conteúdo criado com HTML."
      },
      {
        title: "JavaScript",
        desc: "(JavaScript) é a linguagem usada para adicionar interatividade em páginas web, como criar animações e validar formulários."
      },
      {
        title: "C#",
        desc: "C# é uma linguagem de programação usada para desenvolver aplicativos, especialmente no ambiente Windows e na plataforma .NET."
      },
      {
        title: "MySql",
        desc: "(MySQL) é um sistema de gerenciamento de banco de dados relacional que utiliza a linguagem SQL para armazenar, organizar e acessar informações de forma eficiente."
      },
      {
        title: "React",
        desc: "React é uma biblioteca JavaScript usada para criar interfaces de usuário dinâmicas e rápidas, baseada em componentes reutilizáveis."
      }
    ],
    form: {
      title: "CONTATO",
      name: "Nome:",
      phone: "Telefone:",
      email: "Email:",
      message: "Digite sua mensagem:",
      send: "ENVIAR"
    },
    contact: {
      phone: "+55 (31) 99632-6525",
      email: "gmportolima25@gmail.com"
    },
    dynamicWords: ["WEB", "FRONT-END", "BACK-END"],
    lang: "EN",

    
  
  },
  en: {
    about: `Hello, I'm Guilherme Marchini. I'm 17 years old and currently studying at COTEMIG technical high school. Passionate about technology, I seek knowledge and qualification in the IT field to enhance my technical education. I lived for 2 years in the United States, in Windermere, Florida, where I became literate. I’m fluent in English, have excellent communication skills, teamwork ability, and a strong willingness to learn.`,
    menu: ["About Me", "Skills", "Projects", "Contact"],
    idioma: "EN",
    resume: "MY RESUME",
    projTitle: "PROJECTS",
    projTexts: [
      "Website developed for school purposes, as an e-commerce simulation.",
      "Website developed for school purposes, representing a photo gallery.",
      "Website developed for school purposes, as an architecture template."
    ],
    projExplore: "Explore >",
    skillTitle: "SKILL TREE",
    skills: [
      {
        title: "HTML",
        desc: "(HyperText Markup Language) is the standard language used to create and structure content on web pages."
      },
      {
        title: "CSS",
        desc: "(Cascading Style Sheets) is the language used to define the appearance and visual aspects of HTML-created content."
      },
      {
        title: "JavaScript",
        desc: "(JavaScript) is the language used to add interactivity to web pages, such as creating animations and validating forms."
      },
      {
        title: "C#",
        desc: "C# is a programming language used to develop applications, especially in the Windows environment and the .NET platform."
      },
      {
        title: "MySql",
        desc: "(MySQL) is a relational database management system that uses SQL to store, organize, and efficiently access information."
      },
      {
        title: "React",
        desc: "React is a JavaScript library used to create fast, dynamic user interfaces based on reusable components."
      }
    ],
    form: {
      title: "CONTACT ME",
      name: "Name:",
      phone: "Phone:",
      email: "Email:",
      message: "Type your message:",
      send: "SEND"
    },
    contact: {
      phone: "+55 (31) 99632-6525",
      email: "gmportolima25@gmail.com"
    },
    dynamicWords: ["WEB", "FRONT-END", "BACK-END"],
    lang: "PT"

  }
};

let currentLang = localStorage.getItem("lang") || "pt";

function translateSite(lang) {
  const t = translations[lang];

   const aviso = document.querySelector("#aviso h2");
  const btnFechar = document.querySelector("#btn-fechar");

  if (aviso) {
    aviso.textContent = lang === "pt" ? "Formulário enviado!" : "Form submitted!";
  }

  if (btnFechar) {
    btnFechar.value = lang === "pt" ? "Fechar" : "Close";
  }
  // menu
  document.querySelectorAll("#pages a").forEach((a, i) => (a.textContent = t.menu[i]));

  // sobre mim
  document.querySelector("#about-text p").textContent = t.about;

  // idioma (botão)
  document.querySelector("#language").textContent = t.idioma;

  // currículo
  document.querySelector("#curriculo p").textContent = t.resume;

  // título dos projetos
  document.querySelector("#proj-title").textContent = t.projTitle;

  // textos dos projetos
  document.querySelectorAll("#proj-grid .projetos p").forEach((p, i) => (p.textContent = t.projTexts[i]));

  // botões explorar
  document.querySelectorAll("#proj-grid .projetos a").forEach((a) => (a.textContent = t.projExplore));

  // título de skills
  document.querySelector("#skilltree").textContent = t.skillTitle;

  // textos das bolinhas
  document.querySelectorAll(".bolas").forEach((b, i) => {
    const p = b.querySelector("p");
    const span = b.querySelector("span");
    if (t.skills[i]) {
      p.textContent = t.skills[i].title;
      span.textContent = t.skills[i].desc;
    }
  });

  // ==== FORMULÁRIO E GRID-CONTATO ====
  if (document.querySelector("#sec-contato")) {
    document.querySelector("#contato-title").textContent = t.form.title;

    document.querySelector("#nome").placeholder = t.form.name;
    document.querySelector("#telefone").placeholder = t.form.phone;
    document.querySelector("#email").placeholder = t.form.email;
    document.querySelector("#mensagem").placeholder = t.form.message;

    document.querySelector("#enviar").value = t.form.send;

    document.querySelector("#meutelefone").textContent = t.contact.phone;
    document.querySelector("#meuemail").textContent = t.contact.email;
  }

  // texto dinâmico
const devH1 = document.getElementById("dev-static"); // seu <h1 id="dev-static">...</h1>
  if (devH1) {
    if (lang === "pt") {
      devH1.innerHTML = `Desenvolvedor <span id="changing-text"></span>`;
    } else {
      devH1.innerHTML = `<span id="changing-text"></span> Developer`;
    }

    // atualizar referência ao span que recebe as palavras rotativas
    textElement = document.getElementById("changing-text");

    // resetar o estado da digitação para evitar comportamento estranho
    palavraIndex = 0;
    charIndex = 0;
    apagando = false;
    // garantir que a função de digitar use o novo elemento (ela lê textElement dinamicamente)
  }

  // reinicia a animação (sem bugar)
  stopDynamicText();
  startDynamicText(lang);
}


// animação texto dinâmico
let _dynGeneration = 0;
let _dynCharTimeout = null;

function stopDynamicText() {
  _dynGeneration++;
  if (_dynCharTimeout) {
    clearTimeout(_dynCharTimeout);
    _dynCharTimeout = null;
  }
}

function startDynamicText(lang) {
  stopDynamicText();
  const gen = ++_dynGeneration;
  const words = translations[lang].dynamicWords;
  const el = document.getElementById("dynamic-text");
  if (!el) return;

  let wi = 0;

  function typeWord(word, cb) {
    let ci = 0;
    el.textContent = "";
    function step() {
      if (gen !== _dynGeneration) return;
      if (ci <= word.length) {
        el.textContent = word.slice(0, ci);
        ci++;
        _dynCharTimeout = setTimeout(step, 100);
      } else {
        _dynCharTimeout = setTimeout(cb, 1200);
      }
    }
    step();
  }

  function loop() {
    if (gen !== _dynGeneration) return;
    const word = words[wi];
    typeWord(word, () => {
      if (gen !== _dynGeneration) return;
      wi = (wi + 1) % words.length;
      loop();
    });
  }

  loop();
}

// alternar idioma SEM RECARREGAR
const langBtn = document.getElementById("lang");
langBtn.addEventListener("click", (e) => {
  e.preventDefault(); // impede reload
  currentLang = currentLang === "pt" ? "en" : "pt";
  translateSite(currentLang);
});

// iniciar
translateSite(currentLang);





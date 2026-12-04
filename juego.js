// ============================================================
// AQUAMISIÓN - 3 niveles, consejos educativos y colisiones de agua
// HTML + CSS + JavaScript puro. El escenario se dibuja en Canvas.
// ============================================================

// 1. ELEMENTOS HTML Y CONFIGURACIÓN
const lienzo = document.getElementById("lienzo");
const ctx = lienzo.getContext("2d");
const ANCHO = lienzo.width;
const ALTO = lienzo.height;

const TOTAL_GOTAS = 15;
const PUNTOS_POR_GOTA = 10;
const VELOCIDAD = 1.0;
const TIEMPOS_DIFICULTAD = { facil: 90, normal: 60, dificil: 45 };
const PUNTOS_POR_SEGUNDO_RESTANTE = 2;
const MAX_VIDAS = 3;
const TIEMPO_INVULNERABLE_MS = 1200;
const ES_DISPOSITIVO_TACTIL =
  window.matchMedia("(pointer: coarse)").matches;
const TAMANO_JUGADOR = 30;

const pantallas = document.querySelectorAll(".screen");
const puntosTexto = document.getElementById("puntos");
const gotasTexto = document.getElementById("gotas");
const barraProgreso = document.getElementById("barraProgreso");
const porcentajeTexto = document.getElementById("porcentaje");
const nombreZona = document.getElementById("nombreZona");
const missionStrip = document.getElementById("missionStrip");
const interactionPrompt = document.getElementById("interactionPrompt");
const objetivoTexto = document.getElementById("objetivoTexto");
const tiempoTexto = document.getElementById("tiempo");
const timerStat = document.getElementById("timerStat");
const vidasTexto = document.getElementById("vidasTexto");

// Cada gota encontrada muestra un consejo. Se usan consejos distintos por nivel.
const consejos = [
  'Cierra la llave mientras te cepillas los dientes. Así evitas desperdiciar agua potable.',
  'Toma duchas cortas. Reducir unos minutos puede ahorrar muchos litros de agua.',
  'Repara las fugas de llaves y tuberías. Una gota constante también desperdicia agua.',
  'Usa una cubeta para lavar el automóvil en lugar de dejar la manguera abierta.',
  'Riega las plantas temprano o al atardecer para reducir la evaporación.',
  'No arrojes aceite, pintura ni químicos por el drenaje: pueden contaminar el agua.',
  'Lava frutas y verduras en un recipiente y reutiliza esa agua para las plantas.',
  'Pon una carga completa antes de usar la lavadora o el lavavajillas.',
  'Mantén limpias las orillas de ríos y lagos. La basura puede llegar al agua.',
  'Recolecta agua de lluvia para regar plantas cuando sea posible.',
  'No juegues con mangueras ni dejes correr el agua sin necesidad.',
  'Utiliza una botella reutilizable en lugar de comprar muchas botellas desechables.',
  'Reporta fugas en espacios públicos para que puedan repararse pronto.',
  'Nunca tires toallitas, plásticos ni basura al inodoro o a los ríos.',
  'Recuerda: el agua dulce disponible es limitada. ¡Cada acción cuenta!',
  'Al lavar los platos, enjabónalos con la llave cerrada y enjuágalos al final.',
  'Comprueba que la llave quede bien cerrada después de utilizarla.',
  'Si ves una fuga en la escuela o en un parque, avisa a una persona responsable.',
  'Barre patios y banquetas en vez de usar la manguera para limpiarlos.',
  'Prefiere plantas nativas o resistentes a la sequía para jardines que necesiten menos riego.',
  'Descongela alimentos en el refrigerador, no bajo el chorro de agua.',
  'Guarda en el refrigerador una jarra de agua para no dejar correr la llave hasta que salga fría.',
  'Evita tirar medicamentos o productos químicos al lavabo o al inodoro.',
  'Participa en jornadas de limpieza de parques, arroyos y playas.',
  'Riega directamente la tierra cerca de las raíces para aprovechar mejor el agua.',
  'Revisa periódicamente el medidor de agua para detectar consumos inesperados.',
  'Cuando llueva, evita que la basura de la calle llegue a las alcantarillas.',
  'Cuida los humedales: son hábitats importantes y ayudan a filtrar el agua.',
  'Protege los árboles y áreas verdes: ayudan a conservar el suelo y el ciclo del agua.',
  'El agua contaminada también afecta a animales y plantas. No arrojes residuos en la naturaleza.',
  'Usa solo el agua necesaria al cocinar y aprovecha el agua limpia sobrante para las plantas.',
  'Evita dejar correr el agua mientras te afeitas; usa un recipiente si es posible.',
  'Reporta fugas en espacios públicos para que puedan repararse pronto.',
  'Reduce los plásticos de un solo uso que pueden terminar en ríos y mares.',
  'Si tienes una pecera, reutiliza el agua sin químicos para regar plantas.',
  'Evita lavar banquetas y vehículos durante las horas de mayor calor.',
  'Elige productos de limpieza biodegradables y utiliza solo la cantidad indicada.',
  'Recoge el agua que sale fría mientras esperas la caliente y úsala para otra tarea.',
  'Evita descongelar el hielo con agua corriente; deja que se derrita de forma natural.',
  'Una fuga pequeña puede desperdiciar mucha agua con el tiempo: no la ignores.',
  'Cuida las fuentes y bebederos públicos: úsalos responsablemente y reporta daños.',
  'Comparte estos consejos: cuidar el agua funciona mejor cuando participamos todos.',
  'Al comprar electrodomésticos, busca modelos eficientes en el consumo de agua.',
  'Evita tirar residuos al drenaje pluvial: muchas veces desemboca en cuerpos de agua.',
  'Reutiliza agua de enjuague sin jabón fuerte para tareas de limpieza exterior.'
];

// 2. MAPAS DE LOS TRES NIVELES
// Los ríos son líneas con grosor. El puente es la única zona permitida para cruzarlos.
const niveles = [
  {
    nombre: "NIVEL 1 · BOSQUE AZUL",
    inicio: {x:55,y:65},
    rio: [{x:930,y:-40},{x:850,y:100},{x:820,y:220},{x:770,y:340},{x:735,y:470},{x:690,y:640}],
    puente: {x:790,y:300,w:112,h:78,tableroW:112,tableroH:78,rotacion:-0.42},
    obstaculos: [
      {x:145,y:95,w:58,h:65,tipo:"arbol"},{x:315,y:75,w:60,h:65,tipo:"arbol"},
      {x:515,y:115,w:60,h:65,tipo:"arbol"},{x:80,y:300,w:58,h:65,tipo:"arbol"},
      {x:280,y:410,w:60,h:65,tipo:"arbol"},{x:535,y:430,w:60,h:65,tipo:"arbol"},
      {x:390,y:265,w:48,h:40,tipo:"roca"},{x:195,y:235,w:82,h:25,tipo:"tronco"},
      {x:595,y:365,w:80,h:25,tipo:"tronco"},{x:160,y:490,w:48,h:40,tipo:"basura"},
      {x:445,y:510,w:55,h:35,tipo:"arbusto"}
    ],
    charcos:[{x:235,y:350,w:105,h:38},{x:455,y:65,w:75,h:27}],
    misiones:[
      {tipo:"basura",titulo:"Limpia el bosque",meta:3,icono:"♻"},
      {tipo:"fuga",titulo:"Repara las fugas",meta:2,icono:"🔧"},
      {tipo:"semilla",titulo:"Planta árboles",meta:2,icono:"🌱"}
    ],
    tareas:[
      {tipo:"basura",x:245,y:155,icono:"♻",mensaje:"Retiraste residuos del bosque."},
      {tipo:"basura",x:350,y:550,icono:"♻",mensaje:"El sendero quedó más limpio."},
      {tipo:"basura",x:620,y:250,icono:"♻",mensaje:"Recogiste basura que podía llegar al río."},
      {tipo:"fuga",x:90,y:210,icono:"🔧",accion:"reparar la fuga",mensaje:"Reparaste una tubería y evitaste desperdiciar agua."},
      {tipo:"fuga",x:900,y:180,icono:"🔧",accion:"reparar la fuga",mensaje:"La segunda fuga quedó reparada."},
      {tipo:"semilla",x:360,y:155,icono:"🌱",accion:"plantar un árbol",mensaje:"Plantaste un árbol que ayudará a proteger el suelo."},
      {tipo:"semilla",x:620,y:530,icono:"🌱",accion:"plantar un árbol",mensaje:"Plantaste otro árbol para recuperar el bosque."}
    ]
  },
  {
    nombre: "NIVEL 2 · PUEBLO DEL AGUA",
    inicio: {x:70,y:75},
    rio: [{x:-40,y:315},{x:220,y:315},{x:480,y:315},{x:740,y:315},{x:1000,y:315}],
    puente: {x:480,y:315,w:112,h:184,tableroW:184,tableroH:76,rotacion:Math.PI/2},
    obstaculos: [
      {x:145,y:105,w:58,h:65,tipo:"arbol"},{x:275,y:80,w:60,h:65,tipo:"arbol"},
      {x:690,y:80,w:60,h:65,tipo:"arbol"},{x:825,y:115,w:58,h:65,tipo:"arbol"},
      {x:120,y:450,w:60,h:65,tipo:"arbol"},{x:300,y:465,w:60,h:65,tipo:"arbol"},
      {x:690,y:455,w:60,h:65,tipo:"arbol"},{x:830,y:455,w:60,h:65,tipo:"arbol"},
      {x:205,y:205,w:75,h:34,tipo:"tronco"},{x:600,y:205,w:75,h:34,tipo:"tronco"},
      {x:175,y:375,w:45,h:40,tipo:"basura"},{x:760,y:375,w:45,h:40,tipo:"basura"},
      {x:355,y:115,w:48,h:40,tipo:"roca"},{x:560,y:475,w:48,h:40,tipo:"roca"}
    ],
    charcos:[{x:85,y:265,w:75,h:28},{x:875,y:245,w:75,h:28}],
    misiones:[
      {tipo:"basura",titulo:"Recoge plásticos",meta:4,icono:"♻"},
      {tipo:"llave",titulo:"Cierra las llaves",meta:2,icono:"🚰"},
      {tipo:"captador",titulo:"Activa el captador",meta:1,icono:"🌧"}
    ],
    tareas:[
      {tipo:"basura",x:245,y:165,icono:"♻",mensaje:"Recogiste plástico de las calles del pueblo."},
      {tipo:"basura",x:785,y:180,icono:"♻",mensaje:"Quitaste residuos que podían llegar al río."},
      {tipo:"basura",x:235,y:540,icono:"♻",mensaje:"El camino del pueblo está más limpio."},
      {tipo:"basura",x:755,y:535,icono:"♻",mensaje:"Recogiste el último residuo de esta zona."},
      {tipo:"llave",x:390,y:205,icono:"🚰",accion:"cerrar la llave",mensaje:"Cerraste una llave que estaba desperdiciando agua."},
      {tipo:"llave",x:600,y:430,icono:"🚰",accion:"cerrar la llave",mensaje:"Cerraste la segunda llave del pueblo."},
      {tipo:"captador",x:900,y:545,icono:"🌧",accion:"activar el captador de lluvia",mensaje:"Activaste un captador para aprovechar el agua de lluvia."}
    ]
  },
  {
    nombre: "NIVEL 3 · LAGO CRISTALINO",
    inicio: {x:75,y:70},
    rio: [{x:480,y:-40},{x:480,y:130},{x:480,y:300},{x:480,y:470},{x:480,y:640}],
    puente: {x:480,y:300,w:184,h:112,tableroW:184,tableroH:76,rotacion:0},
    obstaculos: [
      {x:110,y:115,w:58,h:65,tipo:"arbol"},{x:260,y:75,w:60,h:65,tipo:"arbol"},
      {x:90,y:420,w:58,h:65,tipo:"arbol"},{x:280,y:465,w:60,h:65,tipo:"arbol"},
      {x:650,y:90,w:60,h:65,tipo:"arbol"},{x:810,y:135,w:58,h:65,tipo:"arbol"},
      {x:660,y:430,w:60,h:65,tipo:"arbol"},{x:820,y:455,w:60,h:65,tipo:"arbol"},
      {x:180,y:250,w:78,h:25,tipo:"tronco"},{x:700,y:250,w:78,h:25,tipo:"tronco"},
      {x:185,y:350,w:48,h:40,tipo:"basura"},{x:730,y:350,w:48,h:40,tipo:"basura"},
      {x:345,y:170,w:48,h:40,tipo:"roca"},{x:565,y:410,w:48,h:40,tipo:"roca"}
    ],
    charcos:[{x:230,y:175,w:90,h:32},{x:730,y:170,w:90,h:32},{x:245,y:510,w:95,h:32},{x:720,y:510,w:95,h:32}],
    misiones:[
      {tipo:"basura",titulo:"Limpia la orilla",meta:4,icono:"♻"},
      {tipo:"filtro",titulo:"Instala filtros",meta:2,icono:"🧪"},
      {tipo:"tortuga",titulo:"Ayuda a las tortugas",meta:2,icono:"🐢"}
    ],
    tareas:[
      {tipo:"basura",x:205,y:190,icono:"♻",mensaje:"Limpiaste una parte de la orilla."},
      {tipo:"basura",x:350,y:545,icono:"♻",mensaje:"Retiraste residuos del lago."},
      {tipo:"basura",x:650,y:190,icono:"♻",mensaje:"Quitaste basura que contaminaba el agua."},
      {tipo:"basura",x:785,y:535,icono:"♻",mensaje:"La orilla quedó más limpia."},
      {tipo:"filtro",x:355,y:105,icono:"🧪",accion:"instalar el filtro",mensaje:"Instalaste un filtro para ayudar a limpiar el agua."},
      {tipo:"filtro",x:620,y:535,icono:"🧪",accion:"instalar el filtro",mensaje:"El segundo filtro ya está funcionando."},
      {tipo:"tortuga",x:365,y:390,icono:"🐢",accion:"ayudar a la tortuga",mensaje:"Ayudaste a una tortuga a volver a una zona segura."},
      {tipo:"tortuga",x:620,y:355,icono:"🐢",accion:"ayudar a la tortuga",mensaje:"Rescataste a otra tortuga del área contaminada."}
    ]
  }
];

// 3. ESTADO DEL JUEGO
let nivelActual = 0;
let puntos = 0;
let recolectadas = 0;
let jugando = false;
let pausado = false;
let temporizadorConsejo = null;
let temporizadorNivel = null;
let teclas = {};
let joystickActivo = false;
let gotas = [];
let tareas = [];
let particulas = [];
let tiempo = 0;
let ultimoTiempo = 0;
let idAnimacion = null;
let dificultadSeleccionada = "normal";
let tiempoRestante = TIEMPOS_DIFICULTAD.normal;
let puntosAlIniciarNivel = 0;
let vidas = MAX_VIDAS;
let invulnerableHasta = 0;

const jugador = {
  x:55,y:65,ancho:TAMANO_JUGADOR,alto:TAMANO_JUGADOR,
  direccion:"abajo",caminando:false
};

function nivel(){ return niveles[nivelActual]; }
function obstaculos(){ return nivel().obstaculos; }

// Cuenta las tareas terminadas de un tipo y comprueba si ya se completó la zona.
function contarTareas(tipo){
  return tareas.filter(t=>t.tipo===tipo && t.completada).length;
}
function todasLasTareasCompletas(){
  return nivel().misiones.every(m=>contarTareas(m.tipo)>=m.meta);
}
function actualizarPanelMisiones(){
  missionStrip.innerHTML=nivel().misiones.map(m=>{
    const hechas=contarTareas(m.tipo);
    const completa=hechas>=m.meta;
    return `<div class="mission-chip ${completa?"complete":""}">
      <span class="mission-icon">${m.icono}</span>
      <span class="mission-name">${m.titulo}</span>
      <span class="mission-count">${hechas}/${m.meta}</span>
    </div>`;
  }).join("");
}
function formatoTiempo(segundos){
  const minutos=Math.floor(segundos/60);
  const resto=segundos%60;
  return String(minutos)+":"+String(resto).padStart(2,"0");
}

function actualizarOpcionesDificultad(){
  document.getElementById("tiempoFacil").textContent=formatoTiempo(TIEMPOS_DIFICULTAD.facil);
  document.getElementById("tiempoNormal").textContent=formatoTiempo(TIEMPOS_DIFICULTAD.normal);
  document.getElementById("tiempoDificil").textContent=formatoTiempo(TIEMPOS_DIFICULTAD.dificil);
}

function actualizarVidas(){
  vidasTexto.textContent="♥".repeat(vidas)+"♡".repeat(MAX_VIDAS-vidas);
}

function actualizarCronometro(deltaMilisegundos = 0){
  if(deltaMilisegundos > 0){
    tiempoRestante = Math.max(0, tiempoRestante - deltaMilisegundos / 1000);
  }

  const segundosTotales = Math.ceil(tiempoRestante);
  const minutos = Math.floor(segundosTotales / 60);
  const segundos = segundosTotales % 60;

  tiempoTexto.textContent =
    String(minutos).padStart(2,"0") + ":" + String(segundos).padStart(2,"0");

  timerStat.classList.toggle("urgent", segundosTotales <= 10);
  return tiempoRestante > 0;
}

function perderNivel(motivo="tiempo"){
  if(!jugando) return;

  detenerJuego();
  document.getElementById("overlayPausa").classList.remove("visible");
  document.getElementById("overlayNivel").classList.remove("visible");

  const porVidas=motivo==="vidas";
  document.querySelector("#derrota .panel-kicker").textContent =
    porVidas ? "ENERGÍA AGOTADA" : "TIEMPO AGOTADO";
  document.querySelector("#derrota .defeat-icon").textContent =
    porVidas ? "💔" : "⌛";
  document.getElementById("tituloDerrota").textContent =
    porVidas ? "¡Te quedaste sin vidas!" : "¡Se acabó el tiempo!";
  document.getElementById("textoDerrota").textContent = porVidas
    ? "Los peligros del agua agotaron tu energía. Reintenta la zona y cuida tus tres vidas."
    : "El tiempo del " + nivel().nombre.toLowerCase() +
      " terminó antes de completar las 15 gotas y todas las misiones.";
  mostrarPantalla("derrota");
}

function revisarProgresoNivel(){
  if(recolectadas<TOTAL_GOTAS) return;
  if(!todasLasTareasCompletas()){
    objetivoTexto.textContent="¡Gotas completas! Termina las misiones secundarias para avanzar.";
    return;
  }
  objetivoTexto.textContent="¡Zona completada! Preparando el siguiente destino...";
  if(temporizadorNivel) return;
  // Congela el reloj y el movimiento en cuanto se completa el objetivo.
  pausado=true;
  temporizadorNivel=setTimeout(()=>{
    temporizadorNivel=null;
    if(jugando && recolectadas>=TOTAL_GOTAS && todasLasTareasCompletas()) completarNivel();
  },1400);
}

// 4. DECORACIÓN DEL SUELO
const flores=[];
for(let i=0;i<90;i++){
  flores.push({
    x:Math.random()*(ANCHO-20)+10,y:Math.random()*(ALTO-20)+10,
    color:["#f7d77b","#f5a6a6","#e8efff","#f4f0a0"][i%4],
    tam:2+Math.random()*2
  });
}

// 5. CAMBIO ENTRE PANTALLAS
function mostrarPantalla(id){
  pantallas.forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// 6. COLISIONES RECTANGULARES
function colisionan(a,b){
  return a.x < b.x+b.w && a.x+a.ancho > b.x &&
         a.y < b.y+b.h && a.y+a.alto > b.y;
}

// Distancia entre un punto y un segmento. Sirve para detectar el río curvo.
function distanciaPuntoSegmento(px,py,a,b){
  const dx=b.x-a.x,dy=b.y-a.y;
  const largo=dx*dx+dy*dy;
  let t=largo===0?0:((px-a.x)*dx+(py-a.y)*dy)/largo;
  t=Math.max(0,Math.min(1,t));
  const x=a.x+t*dx,y=a.y+t*dy;
  return Math.hypot(px-x,py-y);
}

function estaEnAgua(caja){
  const centroX=caja.x+caja.ancho/2;
  const centroY=caja.y+caja.alto/2;
  const puntos=[
    [centroX,centroY],
    [caja.x+4,caja.y+4],[caja.x+caja.ancho-4,caja.y+4],
    [caja.x+4,caja.y+caja.alto-4],[caja.x+caja.ancho-4,caja.y+caja.alto-4]
  ];
  const linea=nivel().rio;
  let tocaAgua=false;
  for(let i=0;i<linea.length-1;i++){
    for(const p of puntos){
      if(distanciaPuntoSegmento(p[0],p[1],linea[i],linea[i+1])<34) tocaAgua=true;
    }
  }
  if(!tocaAgua) return false;

  // El jugador solo puede atravesar el río dentro del área del puente.
  const puente=nivel().puente;
  // El pasillo de colisión es un poco más ancho que el tablero visible,
  // para que el jugador pueda alinearse y cruzar sin quedarse atorado.
  const margen=8;
  const dentroPuente=
    centroX>=puente.x-puente.w/2-margen && centroX<=puente.x+puente.w/2+margen &&
    centroY>=puente.y-puente.h/2-margen && centroY<=puente.y+puente.h/2+margen;
  return !dentroPuente;
}

function tocaCharco(caja){
  const centroX=caja.x+caja.ancho/2;
  const centroY=caja.y+caja.alto/2;

  return nivel().charcos.some(charco=>{
    // Amplía ligeramente la elipse para considerar el tamaño del jugador.
    const radioX=charco.w/2+caja.ancho/2;
    const radioY=charco.h/2+caja.alto/2;
    const dx=(centroX-charco.x)/radioX;
    const dy=(centroY-charco.y)/radioY;
    return dx*dx+dy*dy<=1;
  });
}

function recibirDanio(origen){
  const ahora=performance.now();
  if(!jugando||pausado||ahora<invulnerableHasta) return;

  vidas=Math.max(0,vidas-1);
  invulnerableHasta=ahora+TIEMPO_INVULNERABLE_MS;
  actualizarVidas();

  const mensaje=origen==="río"
    ? "¡Cuidado con el río! Perdiste una vida."
    : "¡Cuidado con el charco! Perdiste una vida.";
  mostrarAviso("¡RECIBISTE DAÑO!",mensaje,1400);

  if(vidas===0) perderNivel("vidas");
}

function puedeMoverse(caja){
  const dentro=caja.x>=0&&caja.y>=0&&
    caja.x+caja.ancho<=ANCHO&&caja.y+caja.alto<=ALTO;
  if(!dentro) return false;

  if(estaEnAgua(caja)){
    recibirDanio("río");
    return false;
  }
  if(tocaCharco(caja)){
    recibirDanio("charco");
    return false;
  }

  return !obstaculos().some(o=>colisionan(caja,{
    x:o.x+7,y:o.y+7,w:o.w-14,h:o.h-7
  }));
}

// 7. CREAR LAS GOTAS EN LUGARES ACCESIBLES
function crearGotas(){
  gotas=[];
  let intentos=0;
  while(gotas.length<TOTAL_GOTAS&&intentos<5000){
    intentos++;
    const g={x:35+Math.random()*(ANCHO-70),y:35+Math.random()*(ALTO-70),radio:11,brillo:Math.random()*6};
    const caja={x:g.x-12,y:g.y-12,ancho:24,alto:24};
    const bloqueada=obstaculos().some(o=>colisionan(caja,{x:o.x,y:o.y,w:o.w,h:o.h}));
    const agua=estaEnAgua(caja);
    const charco=tocaCharco(caja);
    const cercaInicio=Math.hypot(g.x-jugador.x,g.y-jugador.y)<75;
    const cercaOtra=gotas.some(otra=>Math.hypot(otra.x-g.x,otra.y-g.y)<48);
    if(!bloqueada&&!agua&&!charco&&!cercaInicio&&!cercaOtra) gotas.push(g);
  }
}

// 8. MOVIMIENTO Y DIRECCIÓN
// Escala el movimiento para que se vea igual de rápido aunque el canvas se reduzca en móvil.
let escalaMovimientoX = 1;
let escalaMovimientoY = 1;

function actualizarEscalaMovimiento(){
  const rect = lienzo.getBoundingClientRect();

  if(ES_DISPOSITIVO_TACTIL){
    // En teléfono se conserva la escala dinámica que ya estaba funcionando bien.
    if(rect.width > 0 && rect.height > 0){
      escalaMovimientoX = ANCHO / rect.width;
      escalaMovimientoY = ALTO / rect.height;
    }
    return;
  }

  // En PC no se divide entre el ancho grande del monitor:
  // se usa una referencia de 375 px, similar al área de juego de un teléfono.
  // Así el movimiento mantiene una proporción cómoda en pantallas grandes.
  const escalaBasePC = ANCHO / 375;
  escalaMovimientoX = escalaBasePC;
  escalaMovimientoY = escalaBasePC;
}
window.addEventListener("resize", actualizarEscalaMovimiento);
window.addEventListener("orientationchange", actualizarEscalaMovimiento);

function moverJugador(deltaTiempo = 1000 / 60){
  let dx=0,dy=0;
  if(teclas["arrowleft"]||teclas["a"]) dx--;
  if(teclas["arrowright"]||teclas["d"]) dx++;
  if(teclas["arrowup"]||teclas["w"]) dy--;
  if(teclas["arrowdown"]||teclas["s"]) dy++;
  jugador.caminando=dx!==0||dy!==0;
  if(dx&&dy){dx*=0.707;dy*=0.707;}
  if(dx<0) jugador.direccion="izquierda";
  if(dx>0) jugador.direccion="derecha";
  if(dy<0) jugador.direccion="arriba";
  if(dy>0) jugador.direccion="abajo";

  // Teclado y joystick usan el mismo tiempo y la misma escala visual.
  // Así la velocidad no cambia entre PC y móvil ni depende de los Hz de la pantalla.
  const factorTiempo=deltaTiempo/(1000/60);
  const pasoMovimiento=VELOCIDAD*factorTiempo;
  const escalaX=escalaMovimientoX;
  const escalaY=escalaMovimientoY;
  const desplazamientoX=dx*pasoMovimiento*escalaX;
  const desplazamientoY=dy*pasoMovimiento*escalaY;
  const cantidadPasos=Math.max(1,Math.ceil(Math.max(Math.abs(desplazamientoX),Math.abs(desplazamientoY))));
  const pasoX=desplazamientoX/cantidadPasos;
  const pasoY=desplazamientoY/cantidadPasos;
  for(let i=0;i<cantidadPasos;i++){
    const pruebaX={...jugador,x:jugador.x+pasoX};
    if(puedeMoverse(pruebaX)) jugador.x=pruebaX.x;
    const pruebaY={...jugador,y:jugador.y+pasoY};
    if(puedeMoverse(pruebaY)) jugador.y=pruebaY.y;
  }
}

// 9. PARTÍCULAS Y CONSEJOS AL RECOLECTAR
function crearParticulas(x,y){
  for(let i=0;i<10;i++){
    const angulo=Math.random()*Math.PI*2,fuerza=1+Math.random()*2;
    particulas.push({x,y,dx:Math.cos(angulo)*fuerza,dy:Math.sin(angulo)*fuerza,vida:30});
  }
}
function actualizarParticulas(){
  particulas=particulas.filter(p=>p.vida>0);
  particulas.forEach(p=>{p.x+=p.dx;p.y+=p.dy;p.vida--;});
}
function mostrarAviso(titulo,texto,duracion=3000){
  const aviso=document.getElementById("overlayConsejo");
  document.getElementById("tituloConsejo").textContent=titulo;
  document.getElementById("textoConsejo").textContent=texto;
  aviso.classList.add("visible");
  if(temporizadorConsejo) clearTimeout(temporizadorConsejo);
  temporizadorConsejo=setTimeout(()=>aviso.classList.remove("visible"),duracion);
}
function mostrarConsejo(){
  const consejoIndex=nivelActual*TOTAL_GOTAS+(recolectadas-1);
  mostrarAviso(
    `CONSEJO ${recolectadas} DE ${TOTAL_GOTAS} · CUIDADO DEL AGUA`,
    consejos[consejoIndex % consejos.length],
    4200
  );
}
function completarTarea(tarea){
  if(tarea.completada) return;
  tarea.completada=true;
  puntos+=25;
  crearParticulas(tarea.x,tarea.y);
  actualizarMarcador();
  actualizarPanelMisiones();
  mostrarAviso("¡TAREA COMPLETADA!",`${tarea.mensaje} (+25 puntos)`,2800);
  revisarProgresoNivel();
}
function recolectarGotas(){
  for(let i=gotas.length-1;i>=0;i--){
    const g=gotas[i];
    if(Math.hypot(jugador.x+15-g.x,jugador.y+15-g.y)<23){
      gotas.splice(i,1);
      recolectadas++;
      puntos+=PUNTOS_POR_GOTA;
      crearParticulas(g.x,g.y);
      actualizarMarcador();
      mostrarConsejo();
      break;
    }
  }
  revisarProgresoNivel();
}

// La basura se recoge al tocarla. Los demás objetos requieren pulsar E.
function recolectarBasura(){
  for(const tarea of tareas){
    if(tarea.tipo!=="basura" || tarea.completada) continue;
    if(Math.hypot(jugador.x+15-tarea.x,jugador.y+15-tarea.y)<27){
      completarTarea(tarea);
    }
  }
}
function tareaCercana(){
  let cercana=null;
  let menor=Infinity;
  for(const tarea of tareas){
    if(tarea.completada || tarea.tipo==="basura") continue;
    const distancia=Math.hypot(jugador.x+15-tarea.x,jugador.y+15-tarea.y);
    if(distancia<menor){menor=distancia;cercana=tarea;}
  }
  return cercana ? {tarea:cercana,distancia:menor} : null;
}
function actualizarPromptInteraccion(){
  const dato=tareaCercana();
  if(dato && dato.distancia<68){
    interactionPrompt.innerHTML=`Presiona <kbd>E</kbd> para ${dato.tarea.accion}`;
    interactionPrompt.classList.add("visible");
  }else{
    interactionPrompt.classList.remove("visible");
  }
}
function interactuarConTarea(){
  const dato=tareaCercana();
  if(dato && dato.distancia<58){
    completarTarea(dato.tarea);
    interactionPrompt.classList.remove("visible");
  }else{
    mostrarAviso("EXPLORA LA ZONA","Acércate a una herramienta, llave o señal para poder interactuar.",1800);
  }
}
function actualizarMarcador(){
  puntosTexto.textContent=puntos;
  gotasTexto.textContent=recolectadas;
  const porcentaje=Math.round(recolectadas/TOTAL_GOTAS*100);
  barraProgreso.style.width=porcentaje+"%";
  porcentajeTexto.textContent=porcentaje+"%";
}

// 10. DIBUJAR ESCENARIO, RÍO Y PUENTE
function dibujarFondo(){
  ctx.fillStyle="#82bd72";ctx.fillRect(0,0,ANCHO,ALTO);
  for(let y=0;y<ALTO;y+=48) for(let x=0;x<ANCHO;x+=48){
    if(((x/48+y/48)%2)===0){ctx.fillStyle="#8bc77a";ctx.fillRect(x,y,48,48);}
  }

  // Caminos de tierra: cambian ligeramente según la zona.
  ctx.strokeStyle="#d5c18c";ctx.lineWidth=48;ctx.lineCap="round";ctx.beginPath();
  if(nivelActual===0){
    ctx.moveTo(-20,180);ctx.bezierCurveTo(180,170,220,310,410,315);
    ctx.bezierCurveTo(580,320,630,205,980,230);
  }else if(nivelActual===1){
    ctx.moveTo(30,180);ctx.bezierCurveTo(250,145,650,160,930,190);
    ctx.moveTo(50,520);ctx.bezierCurveTo(330,420,600,520,930,470);
  }else{
    ctx.moveTo(70,300);ctx.bezierCurveTo(250,260,700,340,900,300);
    ctx.moveTo(480,30);ctx.bezierCurveTo(420,180,540,420,480,570);
  }
  ctx.stroke();ctx.strokeStyle="#e6d4a4";ctx.lineWidth=34;ctx.stroke();

  // Charcos
  nivel().charcos.forEach(c=>{
    ctx.fillStyle="#368e9d";ctx.beginPath();ctx.ellipse(c.x,c.y,c.w/2,c.h/2,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#8be0d6";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(c.x-5,c.y-2,c.w/2-9,c.h/2-7,0,0,Math.PI*2);ctx.stroke();
  });

  // Río: el dibujo usa la misma línea que el sistema de colisiones.
  const linea=nivel().rio;
  ctx.lineCap="round";ctx.lineJoin="round";
  ctx.beginPath();ctx.moveTo(linea[0].x,linea[0].y);
  for(let i=1;i<linea.length;i++) ctx.lineTo(linea[i].x,linea[i].y);
  ctx.strokeStyle="#d3c68e";ctx.lineWidth=78;ctx.stroke();
  ctx.beginPath();ctx.moveTo(linea[0].x,linea[0].y);
  for(let i=1;i<linea.length;i++) ctx.lineTo(linea[i].x,linea[i].y);
  ctx.strokeStyle="#39aebc";ctx.lineWidth=60;ctx.stroke();
  ctx.beginPath();ctx.moveTo(linea[0].x,linea[0].y);
  for(let i=1;i<linea.length;i++) ctx.lineTo(linea[i].x,linea[i].y);
  ctx.strokeStyle="#70d5d0";ctx.lineWidth=3;ctx.stroke();

  // Puente centrado en el paso permitido.
  const p=nivel().puente;
  const tableroW=p.tableroW||p.w;
  const tableroH=p.tableroH||p.h;
  ctx.save();ctx.translate(p.x,p.y);
  ctx.rotate(p.rotacion||0);
  ctx.fillStyle="#69472f";ctx.fillRect(-tableroW/2,-tableroH/2,tableroW,tableroH);
  ctx.fillStyle="#b77c48";ctx.fillRect(-tableroW/2+5,-tableroH/2+5,tableroW-10,tableroH-10);
  for(let x=-tableroW/2+12;x<tableroW/2-5;x+=17){
    ctx.fillStyle="#d4a36a";ctx.fillRect(x,-tableroH/2+7,5,tableroH-14);
  }
  ctx.fillStyle="#704a30";ctx.fillRect(-tableroW/2,-tableroH/2,tableroW,5);ctx.fillRect(-tableroW/2,tableroH/2-5,tableroW,5);
  ctx.restore();

  flores.forEach(f=>{
    ctx.fillStyle=f.color;ctx.beginPath();ctx.arc(f.x,f.y,f.tam,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#e6c45e";ctx.beginPath();ctx.arc(f.x,f.y,1.2,0,Math.PI*2);ctx.fill();
  });
}

// 11. DIBUJAR OBSTÁCULOS
function dibujarArbol(o){
  ctx.fillStyle="#694b36";ctx.fillRect(o.x+21,o.y+30,17,35);
  ctx.fillStyle="#1e654e";ctx.beginPath();ctx.arc(o.x+29,o.y+26,29,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#2e805b";ctx.beginPath();ctx.arc(o.x+18,o.y+22,19,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#469768";ctx.beginPath();ctx.arc(o.x+40,o.y+15,17,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#70b879";ctx.beginPath();ctx.arc(o.x+23,o.y+8,8,0,Math.PI*2);ctx.fill();
}
function dibujarObstaculos(){
  obstaculos().forEach(o=>{
    if(o.tipo==="arbol") dibujarArbol(o);
    if(o.tipo==="roca"){
      ctx.fillStyle="#697b75";ctx.beginPath();ctx.ellipse(o.x+o.w/2,o.y+o.h/2,o.w/2,o.h/2,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#a5b3a0";ctx.beginPath();ctx.ellipse(o.x+o.w/2-7,o.y+10,11,6,-.4,0,Math.PI*2);ctx.fill();
    }
    if(o.tipo==="tronco"){
      ctx.fillStyle="#754c34";ctx.beginPath();ctx.roundRect(o.x,o.y,o.w,o.h,12);ctx.fill();
      ctx.strokeStyle="#b78351";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(o.x+12,o.y+7);ctx.lineTo(o.x+o.w-12,o.y+7);ctx.stroke();
    }
    if(o.tipo==="basura"){
      ctx.fillStyle="#8b6849";ctx.fillRect(o.x+5,o.y+12,30,24);
      ctx.fillStyle="#c4d6c2";ctx.fillRect(o.x+10,o.y+5,12,24);
      ctx.fillStyle="#d1a54d";ctx.fillRect(o.x+27,o.y+17,14,18);
      ctx.fillStyle="#536f61";ctx.fillRect(o.x+4,o.y+9,34,4);
    }
    if(o.tipo==="arbusto"){
      ctx.fillStyle="#2d7b55";ctx.beginPath();ctx.arc(o.x+17,o.y+20,20,0,Math.PI*2);ctx.arc(o.x+37,o.y+16,18,0,Math.PI*2);ctx.arc(o.x+48,o.y+25,15,0,Math.PI*2);ctx.fill();
    }
  });
}

// 12. DIBUJAR OBJETOS DE MISIÓN EN EL MAPA
function dibujarTareas(){
  tareas.forEach(t=>{
    if(t.completada) return;
    const color={
      basura:"#f1c56b",fuga:"#58c9dc",semilla:"#7bd58c",
      llave:"#f0a85d",captador:"#72c9e6",filtro:"#a7b9de",tortuga:"#75c987"
    }[t.tipo] || "#ffffff";
    const pulso=Math.sin(tiempo/210+t.x)*2;
    ctx.save();
    ctx.translate(t.x,t.y);
    ctx.fillStyle="#0c3c3d66";
    ctx.beginPath();ctx.ellipse(0,13,17,6,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=color+"44";
    ctx.beginPath();ctx.arc(0,0,20+pulso,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=color;ctx.strokeStyle="#f9fff0";ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.font="17px 'Segoe UI Emoji','Apple Color Emoji',sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillStyle="#173b40";ctx.fillText(t.icono,0,1);
    if(t.tipo!=="basura"){
      ctx.fillStyle="#103e43";ctx.beginPath();ctx.arc(12,-13,8,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#ffffff";ctx.font="bold 9px Arial";ctx.fillText("E",12,-13);
    }
    ctx.restore();
  });
}

// 13. DIBUJAR GOTAS, PERSONAJE Y PARTÍCULAS
function dibujarGotas(){
  gotas.forEach(g=>{
    const pulso=Math.sin(tiempo/230+g.brillo)*2;
    ctx.save();ctx.translate(g.x,g.y);ctx.shadowColor="#b5faff";ctx.shadowBlur=13;
    ctx.fillStyle="#e5ffff";ctx.beginPath();ctx.arc(0,2,9+pulsoSeguro(pulso),0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#20a9d1";ctx.beginPath();ctx.moveTo(0,-13);ctx.quadraticCurveTo(-15,5,-9,10);ctx.quadraticCurveTo(0,18,9,10);ctx.quadraticCurveTo(15,5,0,-13);ctx.fill();
    ctx.fillStyle="#a5f4f4";ctx.beginPath();ctx.ellipse(-3,5,2.5,5,-.4,0,Math.PI*2);ctx.fill();
    ctx.restore();
  });
}
function pulsoSeguro(v){return v*.25;}

function dibujarJugador(){
  const x=jugador.x,y=jugador.y;
  const ahora=performance.now();
  const parpadeando=ahora<invulnerableHasta && Math.floor(ahora/120)%2===0;
  ctx.globalAlpha=parpadeando?0.35:1;
  const paso=jugador.caminando?Math.sin(tiempo/65)*3:Math.sin(tiempo/260);
  ctx.fillStyle="#244b3b55";ctx.beginPath();ctx.ellipse(x+15,y+28,15,6,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#237b82";ctx.fillRect(x+3,y+11+paso,9,15);
  ctx.fillStyle="#164f5a";ctx.fillRect(x+4,y+14+paso,7,8);
  ctx.fillStyle="#4b5143";ctx.fillRect(x+7,y+22+paso,7,8);ctx.fillRect(x+18,y+22-paso,7,8);
  ctx.fillStyle="#493b32";ctx.fillRect(x+5,y+28+paso,9,4);ctx.fillRect(x+17,y+28-paso,9,4);
  ctx.fillStyle="#d99439";ctx.fillRect(x+7,y+11+paso,18,14);
  ctx.fillStyle="#f2bd61";ctx.fillRect(x+10,y+13+paso,12,7);
  ctx.fillStyle="#b97851";ctx.fillRect(x+9,y+1,15,14);
  ctx.fillStyle="#315e4c";ctx.fillRect(x+7,y-2,19,7);ctx.fillRect(x+10,y-5,13,5);
  ctx.fillStyle="#332f2b";
  if(jugador.direccion==="abajo"){ctx.fillRect(x+12,y+8,2,2);ctx.fillRect(x+20,y+8,2,2);}
  if(jugador.direccion==="izquierda")ctx.fillRect(x+9,y+8,2,2);
  if(jugador.direccion==="derecha")ctx.fillRect(x+22,y+8,2,2);
  ctx.globalAlpha=1;
}
function dibujarParticulas(){
  particulas.forEach(p=>{
    ctx.globalAlpha=p.vida/30;ctx.fillStyle="#d8ffff";
    ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fill();
  });
  ctx.globalAlpha=1;
}
function dibujar(){
  dibujarFondo();dibujarObstaculos();dibujarTareas();dibujarGotas();dibujarJugador();dibujarParticulas();
}

// 13. BUCLE DEL JUEGO
function bucleJuego(marcaTiempo=0){
  if(!jugando||pausado)return;
  const deltaReal=Math.max(0,marcaTiempo-ultimoTiempo);
  const delta=Math.min(deltaReal,32);
  ultimoTiempo=marcaTiempo;tiempo+=delta;
  if(!actualizarCronometro(deltaReal)){
    perderNivel("tiempo");
    return;
  }
  moverJugador(delta);
  if(!jugando) return;
  recolectarGotas();recolectarBasura();actualizarPromptInteraccion();actualizarParticulas();dibujar();
  if(jugando&&!pausado)idAnimacion=requestAnimationFrame(bucleJuego);
}

// 14. INICIO Y PROGRESIÓN DE NIVELES
function prepararNivel(){
  const datos=nivel();
  jugador.x=datos.inicio.x;jugador.y=datos.inicio.y;
  jugador.direccion="abajo";jugador.caminando=false;
  recolectadas=0;teclas={};joystickActivo=false;particulas=[];
  puntosAlIniciarNivel = puntos;
  tiempoRestante = TIEMPOS_DIFICULTAD[dificultadSeleccionada];
  actualizarCronometro(0);
  tareas=datos.tareas.map(t=>({...t,completada:false}));
  if(temporizadorNivel) clearTimeout(temporizadorNivel);
  temporizadorNivel=null;
  crearGotas();actualizarMarcador();actualizarPanelMisiones();
  objetivoTexto.textContent="OBJETIVO: recolecta 15 gotas y completa las 3 misiones.";
  interactionPrompt.classList.remove("visible");
  nombreZona.textContent=datos.nombre;
  dibujar();
}
function iniciarJuego(dificultad = dificultadSeleccionada){
  dificultadSeleccionada = dificultad;
  detenerJuego();nivelActual=0;puntos=0;
  vidas=MAX_VIDAS;
  invulnerableHasta=0;
  actualizarVidas();
  if(temporizadorConsejo) clearTimeout(temporizadorConsejo);
  if(temporizadorNivel) clearTimeout(temporizadorNivel);
  temporizadorConsejo=null;temporizadorNivel=null;
  document.getElementById("overlayPausa").classList.remove("visible");
  document.getElementById("overlayConsejo").classList.remove("visible");
  document.getElementById("overlayNivel").classList.remove("visible");
  prepararNivel();mostrarPantalla("juego");
  actualizarEscalaMovimiento();
  jugando=true;pausado=false;ultimoTiempo=performance.now();
  idAnimacion=requestAnimationFrame(bucleJuego);
}
function detenerJuego(){
  jugando=false;pausado=false;
  if(temporizadorConsejo) clearTimeout(temporizadorConsejo);
  if(temporizadorNivel) clearTimeout(temporizadorNivel);
  temporizadorConsejo=null;temporizadorNivel=null;
  document.getElementById("overlayConsejo").classList.remove("visible");
  if(idAnimacion!==null)cancelAnimationFrame(idAnimacion);
  idAnimacion=null;
}
function reintentarNivel(){
  puntos = puntosAlIniciarNivel;
  if(vidas===0){
    vidas=MAX_VIDAS;
    invulnerableHasta=0;
    actualizarVidas();
  }
  detenerJuego();
  document.getElementById("overlayPausa").classList.remove("visible");
  document.getElementById("overlayNivel").classList.remove("visible");
  prepararNivel();
  mostrarPantalla("juego");
  actualizarEscalaMovimiento();
  jugando=true;pausado=false;ultimoTiempo=performance.now();
  idAnimacion=requestAnimationFrame(bucleJuego);
}

function completarNivel(){
  pausado=true;
  if(temporizadorConsejo) clearTimeout(temporizadorConsejo);
  temporizadorConsejo=null;
  document.getElementById("overlayConsejo").classList.remove("visible");

  const puntosExtra = Math.floor(tiempoRestante) * PUNTOS_POR_SEGUNDO_RESTANTE;
  puntos += puntosExtra;
  actualizarMarcador();

  if(nivelActual===niveles.length-1){
    ganar();
    return;
  }
  document.getElementById("tituloNivel").textContent=`¡${nivel().nombre.split("·")[1].trim()} recuperado!`;
  document.getElementById("textoNivel").textContent =
    "Recolectaste las 15 gotas y completaste todas las tareas. ¡Buen trabajo! " +
    "Ganaste " + puntosExtra + " puntos extra por el tiempo restante.";
  document.getElementById("btnSiguienteNivel").textContent="SIGUIENTE NIVEL →";
  document.getElementById("overlayNivel").classList.add("visible");
}
function siguienteNivel(){
  document.getElementById("overlayNivel").classList.remove("visible");
  nivelActual++;
  prepararNivel();
  pausado=false;ultimoTiempo=performance.now();
  idAnimacion=requestAnimationFrame(bucleJuego);
}
function ganar(){
  detenerJuego();
  document.getElementById("puntosFinales").textContent=puntos;
  mostrarPantalla("victoria");
}

// 15. PAUSA
function pausarJuego(){
  if(!jugando||pausado)return;
  pausado=true;cancelAnimationFrame(idAnimacion);
  document.getElementById("overlayPausa").classList.add("visible");
}
function continuarJuego(){
  if(!jugando)return;
  pausado=false;ultimoTiempo=performance.now();
  document.getElementById("overlayPausa").classList.remove("visible");
  idAnimacion=requestAnimationFrame(bucleJuego);
}

// 16. TECLADO Y BOTONES
document.addEventListener("keydown",e=>{
  const tecla=e.key.toLowerCase();
  if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(tecla))e.preventDefault();
  if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(tecla)) joystickActivo=false;
  teclas[tecla]=true;
  if(tecla==="e"&&jugando&&!pausado&&!e.repeat) interactuarConTarea();
  if(tecla==="escape"&&jugando&&!pausado)pausarJuego();
  else if(tecla==="escape"&&jugando&&pausado)continuarJuego();
});
document.addEventListener("keyup",e=>{teclas[e.key.toLowerCase()]=false;});


// 16. CONTROLES TÁCTILES
// Se sustituye la cruceta por un joystick circular que sigue el dedo.
function instalarControlesTactiles(){
  const controles = document.getElementById("touchControls");
  const accionTactil = document.getElementById("touchInteract");
  if(!controles || !accionTactil){
    console.warn("No se encontraron los controles táctiles del juego.");
    return;
  }
  // Reutiliza el espacio de la cruceta existente; no requiere cambiar el HTML.
  let zonaJoystick = controles.querySelector(".touch-pad");
  if(!zonaJoystick){
    zonaJoystick = document.createElement("div");
    zonaJoystick.className = "touch-pad";
    controles.insertBefore(zonaJoystick, controles.firstChild);
  }
  zonaJoystick.innerHTML = `
    <div id="joystickVirtual" class="joystick-virtual" role="application" aria-label="Joystick para mover al personaje">
      <div class="joystick-base">
        <div id="joystickPalanca" class="joystick-palanca"></div>
      </div>
    </div>
  `;
  // Los estilos se inyectan desde este archivo para no tener que modificar CSS.
  if(!document.getElementById("estilosJoystickVirtual")){
    const estilos = document.createElement("style");
    estilos.id = "estilosJoystickVirtual";
    estilos.textContent = `
      .touch-pad {
        display: grid !important;
        grid-template-columns: 1fr !important;
        grid-template-rows: 1fr !important;
        gap: 0 !important;
        width: clamp(106px, 30vw, 124px) !important;
        height: clamp(106px, 30vw, 124px) !important;
        padding: 0 !important;
        touch-action: none !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        -webkit-tap-highlight-color: transparent !important;
      }
      .joystick-virtual {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
      }
      .joystick-base {
        position: relative;
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        border: 3px solid #d5f5e8bb;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 28%, #347f78e8, #123e49f5 72%);
        box-shadow: inset 0 3px 12px #071f2b88, 0 5px 0 #0c3c43, 0 8px 16px #092b2d55;
        touch-action: none;
      }
      .joystick-base::before {
        content: "";
        position: absolute;
        inset: 17%;
        border: 1px solid #b7ead066;
        border-radius: 50%;
        pointer-events: none;
      }
      .joystick-palanca {
        position: absolute;
        z-index: 1;
        width: 47%;
        height: 47%;
        border: 2px solid #e6fff0;
        border-radius: 50%;
        background: linear-gradient(145deg, #7ad7bd, #238c88);
        box-shadow: 0 4px 0 #0b565b, 0 5px 12px #061e2688;
        pointer-events: none;
        will-change: transform;
      }
      .joystick-virtual:active .joystick-palanca {
        filter: brightness(1.08);
      }
    `;
    document.head.appendChild(estilos);
  }
  const joystick = document.getElementById("joystickVirtual");
  const base = joystick.querySelector(".joystick-base");
  const palanca = document.getElementById("joystickPalanca");
  let punteroActivo = null;
  function actualizarDireccion(evento){
    const rect = base.getBoundingClientRect();
    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;
    let dx = evento.clientX - centroX;
    let dy = evento.clientY - centroY;
    // Limita el recorrido de la palanca al interior del círculo.
    const recorridoMaximo = rect.width * 0.29;
    const distancia = Math.hypot(dx, dy);
    if(distancia > recorridoMaximo){
      const escala = recorridoMaximo / distancia;
      dx *= escala;
      dy *= escala;
    }
    palanca.style.transform = `translate(${dx}px, ${dy}px)`;
    // Zona muerta en el centro para evitar movimientos involuntarios.
    const normalX = dx / recorridoMaximo;
    const normalY = dy / recorridoMaximo;
    const zonaMuerta = 0.22;
    teclas.a = normalX < -zonaMuerta;
    teclas.d = normalX > zonaMuerta;
    teclas.w = normalY < -zonaMuerta;
    teclas.s = normalY > zonaMuerta;
  }
  function soltarJoystick(){
    punteroActivo = null;
    joystickActivo = false;
    palanca.style.transform = "translate(0, 0)";
    teclas.w = false;
    teclas.a = false;
    teclas.s = false;
    teclas.d = false;
  }
  joystick.addEventListener("pointerdown", evento => {
    evento.preventDefault();
    if(!jugando || pausado || punteroActivo !== null) return;
    punteroActivo = evento.pointerId;
    joystickActivo = true;
    try{
      joystick.setPointerCapture(evento.pointerId);
    }catch(error){}
    actualizarDireccion(evento);
  });
  joystick.addEventListener("pointermove", evento => {
    if(evento.pointerId !== punteroActivo) return;
    evento.preventDefault();
    actualizarDireccion(evento);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(tipo => {
    joystick.addEventListener(tipo, soltarJoystick);
  });
  joystick.addEventListener("contextmenu", evento => evento.preventDefault());
  // El botón de acción conserva su funcionamiento original.
  accionTactil.addEventListener("pointerdown", evento => {
    evento.preventDefault();
    if(jugando && !pausado) interactuarConTarea();
    accionTactil.classList.add("pressed");
    try{
      accionTactil.setPointerCapture(evento.pointerId);
    }catch(error){}
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(tipo => {
    accionTactil.addEventListener(tipo, () => {
      accionTactil.classList.remove("pressed");
    });
  });
}
instalarControlesTactiles();

actualizarOpcionesDificultad();
actualizarVidas();

document.getElementById("btnJugar").addEventListener("click",()=>mostrarPantalla("dificultad"));
document.getElementById("btnDificultadFacil").addEventListener("click",()=>iniciarJuego("facil"));
document.getElementById("btnDificultadNormal").addEventListener("click",()=>iniciarJuego("normal"));
document.getElementById("btnDificultadDificil").addEventListener("click",()=>iniciarJuego("dificil"));
document.getElementById("btnVolverDificultad").addEventListener("click",()=>mostrarPantalla("menu"));
document.getElementById("btnInstrucciones").addEventListener("click",()=>mostrarPantalla("instrucciones"));
document.getElementById("btnVolverMenu").addEventListener("click",()=>mostrarPantalla("menu"));
document.getElementById("btnPausa").addEventListener("click",pausarJuego);
document.getElementById("btnContinuar").addEventListener("click",continuarJuego);
document.getElementById("btnReiniciarPausa").addEventListener("click",iniciarJuego);
document.getElementById("btnSalirPausa").addEventListener("click",()=>{detenerJuego();mostrarPantalla("menu");});
document.getElementById("btnSiguienteNivel").addEventListener("click",siguienteNivel);
document.getElementById("btnSalirNivel").addEventListener("click",()=>{detenerJuego();mostrarPantalla("menu");});
document.getElementById("btnReiniciar").addEventListener("click",iniciarJuego);
document.getElementById("btnMenuVictoria").addEventListener("click",()=>mostrarPantalla("menu"));
document.getElementById("btnReintentarNivel").addEventListener("click",reintentarNivel);
document.getElementById("btnMenuDerrota").addEventListener("click",()=>{detenerJuego();mostrarPantalla("menu");});


window.addEventListener("blur",()=>{
  teclas={};
  joystickActivo=false;
  document.querySelectorAll(".touch-direction.pressed").forEach(b=>b.classList.remove("pressed"));
});
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    teclas={};
    joystickActivo=false;
    if(jugando && !pausado) pausarJuego();
  }
});

// Render de fondo inicial.
dibujarFondo();

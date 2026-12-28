// Los proyectos del pozo, en el orden de la vuelta en el cilindro (de arriba hacia abajo). El pozo tiene 30 tarjetas
// (3 filas de 10): con menos proyectos, se repiten en orden hasta cerrar el cilindro; con más, los que pasan de 30
// quedan solo en la lista "Todos los proyectos".
// Cada uno tiene el id (el nombre de la carpeta de las imágenes), el nombre, el tipo (el nicho o qué es el proyecto), el
// año, el papel (lo que se hizo), el link al sitio en línea (el botón "Ver sitio" del case; sin link, el botón no aparece)
// y el texto del case en dos párrafos.
// Imágenes en public/projetos/<id>/: capa.webp (1600), card.webp (1024), card-p.webp (512, celular), 1.webp y 2.webp.
// El fonte/projetos.mjs genera las cinco a partir de tres capturas por proyecto (ver la guía).

export const PROJETOS = [
  {
    id: "pendenza-tattoos",
    nome: "Pendenza Tattoos",
    tipo: "Página para estudio de tatuajes",
    ano: 2026,
    papel: "Diseño y desarrollo de la página",
    link: "https://pendenza-tattoos.com/",
    texto: [
      "Creé la página de Pendenza Tattoos, un estudio que diseña piezas únicas.",
      "El objetivo: que el estudio muestre sus trabajos y reciba consultas desde un solo lugar.",
    ],
  },
  {
    id: "animus",
    nome: "Animus",
    tipo: "Página inspirada en Assassin’s Creed",
    ano: 2026,
    papel: "Diseño y desarrollo de la página",
    link: "https://juanpendenza.github.io/animus/",
    texto: [
      "Creé una página inspirada en el Animus, el lugar entre la realidad y los recuerdos de Assassin’s Creed.",
      "Tiene el nombre en metal líquido, una escena en 3D y una malla que se arma y se deshace al mover el ratón.",
    ],
  },
  {
    id: "pokemon-game",
    nome: "Pokemon game",
    tipo: "Juego para divertirse",
    ano: 2024,
    papel: "Diseño y desarrollo del juego",
    link: "https://juanpendenza.github.io/pokemon-game",
    texto: [
      "Realicé un juego de batalla de Pokémon.",
      "Básico, con los personajes principales y mis preferidos.",
    ],
  },
  {
    id: "portfolio",
    nome: "Portfolio",
    tipo: "Portfolio personal",
    ano: 2026,
    papel: "Diseño y desarrollo de mi portfolio personal",
    link: "https://portfolio-juan-dev.vercel.app/",
    texto: [
      "Creé y desarrollé este portfolio que estás visitando.",
      "Creado con el objetivo de mostrar mis capacidades y nuevas habilidades.",
    ],
  },
  {
    id: "generador-de-frases",
    nome: "Generador de frases",
    tipo: "Página web para buscar frases",
    ano: 2024,
    papel: "Diseño y desarrollo de la página",
    link: "https://juanpendenza.github.io/quote-generator/",
    texto: [
      "Realicé un generador de frases al azar en inglés.",
      "Muy básico, con el objetivo de practicar React js e inglés.",
    ],
  },
  {
    id: "expense-tracker",
    nome: "Expense tracker",
    tipo: "Sitio para registrar gastos e ingresos",
    ano: 2024,
    papel: "Desarrollé la página en su totalidad",
    link: "https://juanpendenza.github.io/expense-tracker/",
    texto: [
      "Realicé un anotador de gastos e ingresos.",
      "Hecho con el objetivo de controlar el dinero personal.",
    ],
  },
  {
    id: "caja-registradora",
    nome: "Caja registradora",
    tipo: "Caja registradora online",
    ano: 2024,
    papel: "Desarrollo total de la página",
    link: "https://juanpendenza.github.io/caja-registradora/",
    texto: [
      "Hice una caja registradora en la web.",
      "Muy básica, para quien desee utilizarla como caja registradora de su negocio.",
    ],
  },
];

export const COLUNAS = 10;
export const FILEIRAS = 3;

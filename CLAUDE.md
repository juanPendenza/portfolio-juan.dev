# Guía del proyecto — Magma

(Guárdala como `CLAUDE.md` en la raíz del proyecto si usas Claude Code, o como `AGENTS.md` si usas Codex, Cursor u otro agente. El contenido es el mismo.)

Portafolio de un diseñador web ficticio, Caio (estudio magma). Vite sin framework, Three.js 0.187, Lenis, Geist por Fontsource y Zodiak de Fontshare. **La página entera es una escena 3D: un pozo de 30 portadas de sitios en tres filas, visto desde arriba, se vuelve tres anillos alrededor del título "Hola, soy Caio. Diseñador web."; al hacer scroll, la cámara se sumerge girando hasta Caio, de pie en una piedra en medio de un suelo de lava, con la pared curva de proyectos detrás. Toda tarjeta abre el case del proyecto, y la portada sale exactamente de encima de la tarjeta en la que se hizo clic. La lista de proyectos, el menú y el contacto son páginas encima de la escena.** El código ya viene listo en `arquivos/src/`, la página en el `arquivos/index.html`, el avatar y las imágenes en `arquivos/public/`, las herramientas de cambio en `arquivos/fonte/`. El trabajo es montar, revisar y, después, personalizar. La vara es sitio de premiación: el movimiento es el producto, y los tiempos, los resortes y las medidas están ajustados. Si algo parece "ok", todavía no está listo.

## Arquitectura
- **Una sección por archivo.** El `index.html` solo tiene el `<head>`, el `<canvas class="palco">` y el orden de las secciones (`<!-- @secao hero -->` etc.); el plugin `secoes` del `vite.config.js` cambia cada marca por el `src/sections/<nome>.html` en el dev y en el build. Los textos fijos están en esos HTML; los de los proyectos, en `src/projetos.js`.
- **El CSS es una sola hoja**, `src/styles/site.css` (por `@import`: las fuentes, `tokens.css`, `base.css` y una hoja por sección), enlazada por `<link>` en el `<head>`. Antes de ella, inline: el script que marca `js` y `reduzido` en el `<html>` (con el seguro que quita el `js` en 4 s si el JS no carga), el fondo grafito y el color del texto. Nunca importes CSS por el JS: en el dev de Vite llega después de los módulos y la página se pinta cruda por un instante en cada recarga.
- **Una sola escena, detrás de todo.** El canvas es fijo y ocupa la pantalla; la página se desplaza encima de él solo para dar el progreso del descenso (el `<main class="trilho">` tiene la altura del camino). El hero, la barra y el pie son fijos encima. El case y los paneles son ventanas encima de la escena, que se congela mientras una de ellas está abierta.
- **Secciones** (`src/sections/`): `barra` (la marca y las píldoras de arriba), `hero` (el título y los textos de los lados), `pe` (Todos los proyectos y las redes), `etiqueta` (la que sigue el cursor sobre una tarjeta), `case`, `obras` (la lista de todos los proyectos), `menu` y `contato`; `pilulas.css` dibuja los botones, y `paineis.css` sirve a la lista, al menú y al contacto.
- **Módulos** (cada uno explica lo que hace en el encabezado):

  | archivo | qué hace |
  |---|---|
  | `src/main.js` | conecta todo: el escenario, el scroll, la apertura (la luz que se enciende), la etiqueta, el clic en las tarjetas, el case, los paneles y las barras de scroll |
  | `src/config.js` | el personaje: el `.glb` de la computadora y el del celular, la altura, el giro y los clips de respiración |
  | `src/projetos.js` | la lista de los proyectos (id, nombre, tipo, año, papel y el texto del case) y el tamaño del pozo (`COLUNAS`, `FILEIRAS`) |
  | `src/gl/palco.js` | el renderizador, la escena, el bucle, la luz de la apertura, la resolución que se ajusta sola y la tarjeta bajo el cursor |
  | `src/gl/poco.js` | el cilindro de tarjetas: la geometría curva, el shader de la tarjeta y del halo, el giro de las filas, las portadas |
  | `src/gl/chao.js` | el suelo de lava, la piedra y la pared de luz (los shaders y el horneado de las texturas en la apertura) |
  | `src/gl/cores.js` | los colores de la escena que salen de `--brasa` (el oscuro y la punta de las grietas, la pared, el tono de las pantallas) |
  | `src/gl/caio.js` | el personaje: carga el `.glb`, lo encaja en la piedra, alterna los clips y enciende sus luces |
  | `src/gl/camera.js` | el camino de la cámara de lo alto del pozo hasta la sala, el lente del home y de la sala, y el `AJUSTE` |
  | `src/motion/rolagem.js` | el scroll que se vuelve progreso: Lenis con freno, el resorte con tope y los atajos (inicio y sala) |
  | `src/motion/case.js` | la página del proyecto: el vuelo de la portada desde la tarjeta, el cambio entre proyectos, "Próximos proyectos" y la vuelta |
  | `src/motion/paineis.js` | la lista, el menú y el contacto: abrir, cerrar, Esc, la cuadrícula de la lista y el "Copiar correo" |
  | `src/motion/etiqueta.js` | la etiqueta del hover, con el resorte corto detrás del cursor |
  | `src/motion/barra-rolagem.js` | la barra de scroll propia (página, case y paneles) |
  | `src/motion/foco.js` | el Tab atrapado dentro de la ventana abierta |
- **Scripts de apoyo** (`fonte/`, corren desde la raíz del proyecto, nunca al montar la demo): `projetos.mjs` (las capturas de los proyectos se vuelven las cinco imágenes de cada uno) y `avatar/` (`troca.mjs` cambia el personaje por otro de Rocketbox de punta a punta; `monta.py` es la parte de Blender; `comprime.sh` comprime un `.glb`; `teste.html` muestra un modelo solo; `LEIA.md` explica los tres caminos del cambio). Ver "Personalizar".

## Design system
- **Colores en papeles** (`tokens.css`): `--grafite` `#2a2521` (antes de la luz), `--fundo` `#120a07` (alrededor del pozo encendido), `--brasa` `#ff5a1a` (la luz, la lava y el acento), `--brasa-quente` `#ffb15c` (hover de los links), `--texto` `#f5eee8` con `--texto-2` (64%) y `--texto-3` (42%), `--linha`, `--vidro`, `--painel` `#140c09` y `--barra-acesa` `#1a0b06`. La escena 3D lee `--brasa`, `--grafite` y `--fundo` de aquí. El grafito también está en el estilo inline y en el `theme-color` del `index.html` (cargan antes de la hoja): si cambias uno, cambia los otros.
- **Tipo**: Geist variable en todo; el título en peso 400, tracking −0.045em, hasta 64 px. Zodiak itálica solo en las palabras destacadas (`<em>`): "Caio" y "web" en el título, "tu" en el contacto.
- **Escala**: `--su` es 1 px real a partir de 1280 y solo se encoge (en el celular, base 390). `--margem` es el margen de la página. El título del home acompaña a la pantalla (en vertical, el tamaño sale del hueco del anillo); botones, textos de los lados y pie en px fijos.
- **Forma**: píldoras de 38 px (brasa, clara, vidrio y contorno), botones redondos de 38 px en el case, marcos de 18 px de radio con hilo claro y brillo del color de la brasa en las imágenes del case y de la lista.
- **Tono**: primera persona, frases cortas, sin jerga de agencia.
- **Imagen**: las tarjetas son portadas de sitios de verdad (la primera pantalla de cada proyecto), con los colores de los propios proyectos; la escena alrededor es toda brasa y basalto.

## Reglas del 3D
- **El suelo y la piedra se hornean una vez.** El Voronoi de las placas y de las grietas se dibuja en una textura en la apertura (dos fases del pulso), y el shader de cada cuadro solo lee y mezcla. No vuelvas a calcular el ruido por pixel en cada cuadro: era lo que pesaba en la tarjeta de video.
- **La escena solo dibuja lo que cambió de costo**: la resolución baja sola si los cuadros pasan de 24 ms (`palco.js`), y con una ventana abierta el bucle se congela. Al reabrir la escena debajo de una ventana que desaparece, llama a `palco.redesenha()` antes de mostrarla (si no, aparece el último cuadro viejo).
- **Los colores de la escena salen de `--brasa`** (`cores.js`): no pongas color fijo en los shaders. Para cambiar el clima, cambia el token.
- **La tarjeta es la portada**: la proporción 1.74 (ancho ÷ alto) está en el pozo, en el case y en las imágenes. Una portada en otra proporción sale estirada: genera las imágenes con el `fonte/projetos.mjs`, que corta en la proporción correcta.
- **El personaje se encaja solo**: cualquier `.glb` se escala a `AVATAR.altura`, se pone con los pies en la piedra y centrado. No toques la escala dentro de `caio.js`; cambia la config.
- **La cámara tiene un solo camino** (`camera.js`); los números finos están en el `AJUSTE`. Si cambias el lente del home, revisa el anillo entero en horizontal y en vertical (las cuentas de 150 px arriba y 80 abajo también están en el `hero.css`).

## Reglas de movimiento
- **El scroll es la cámara, con freno y resorte.** Lenis no deja que el objetivo pase de 0.24 pantallas delante, y la cámara tiene tope de 0.85 del camino por segundo. Sin snap ni pausa que se trague el gesto.
- **El texto entra por hito, nunca atado al scrub**: el título sale en 0.03 del descenso y vuelve arriba; los textos de los lados y el pie entran con la luz.
- **El vuelo del case es exacto**: la imagen nace con las cuatro esquinas de la tarjeta en la pantalla (`matrix3d`) y aterriza en la portada medida; cerrar con la portada arriba hace el camino de vuelta. Si cambias el layout del case, la portada sigue siendo el destino del vuelo.
- **El case siempre abre arriba** (su scroll vuelve a 0 después de aparecer: el navegador ignora el scroll de un elemento escondido).
- **Hover solo con mouse** (`@media (hover: hover)`); en el táctil, la tarjeta abre directo.
- `prefers-reduced-motion`: el pozo quieto, sin el paralaje de la sala, la luz se enciende en 0.3 s y el case abre y cierra sin el vuelo.

## Rendimiento
- **La apertura espera lo que importa**: la luz se enciende cuando llegaron las portadas y el personaje (como máximo 7 s); hasta entonces, la página es el grafito con el título.
- **Imágenes por dispositivo**: en el celular, portadas de 512 px y el personaje con texturas de 1024 (`caio-celular.glb`).
- **Personaje liviano**: hasta ~3 MB en la computadora y ~1 MB en el celular. Un modelo más grande atrasa la luz de la apertura; comprímelo (ver "El personaje").
- **Nada de `backdrop-filter`, `filter: blur` ni `drop-shadow`** en una pieza que se mueve con el scroll: traba el scroll en tarjetas de video integradas. El fondo desenfocado del case es un solo cuadro, desenfocado una vez.

## Celular: reglas que no se rompen
- **Nunca desplazarse hacia el lado**, en ningún momento.
- **En el táctil, el scroll es el del dispositivo.** Lenis solo conduce la rueda del mouse; ningún `scrollTo` durante el gesto.
- **El canvas en `100lvh`**, para que la barra de Safari no realoque el WebGL; el resto en `svh`, nunca `100vh` solo ni `dvh`.
- **Composición propia en vertical**: el texto de la izquierda arriba, el anillo en el hueco entre él y el pie, el título en el hueco del anillo, el texto de la derecha fuera, solo "Todos los proyectos" en el pie; el lente de la sala más abierto.
- Áreas táctiles de 44 px o más (las píldoras tienen un área táctil mayor que el dibujo).
- Revisar en 390 × 844, 393 × 659, 375 × 553 y 360 × 640, y en una tablet vertical (768 × 1024).

## Cómo revisar
- `npm run build` sin error y sin aviso de archivo faltante.
- `npx vite preview`: el primer cuadro ya es el grafito con el título; la brasa se enciende; consola limpia.
- Página arriba, en 1440 × 900, 1440 × 810, 1280 × 720 y 1920 × 1080: el anillo entero, los textos y los botones sin tocarlo.
- Mouse: la tarjeta se enciende, la etiqueta la sigue, el clic abre el case con el vuelo; anterior, siguiente, "Próximos proyectos" y la vuelta a la tarjeta.
- Haciendo scroll de arriba abajo, despacio y rápido, y de vuelta: el descenso sin saltos, el personaje respirando en la sala.
- Teclado: Tab en todo, con el foco visible y atrapado en la ventana abierta; Esc cierra; las flechas cambian el proyecto en el case.
- Celular en los tamaños de arriba y el `dist/` en una subcarpeta, con un servidor estático de verdad (el prompt dice cómo): sin 404, el personaje y las portadas cargando.

## Personalizar

Vale para cualquier cambio, ahora o después.

### Las tres preguntas
1. ¿Es la demo, el portafolio de la persona o piezas sueltas?
2. ¿Qué material ya tiene (nombre y marca, qué hace y para quién, los proyectos con nombre, tipo, año, lo que hizo y dos frases, tres imágenes de cada proyecto, los servicios, el correo y las redes, su color) y qué falta?
3. ¿Qué quiere mantener de la demo (el pozo, el descenso, el personaje en la piedra, la lava, el case que nace de la tarjeta)?

### Qué cambia y dónde

Las rutas son de `src/` salvo cuando se indica.

| qué | dónde | ¿necesita material nuevo? |
|---|---|---|
| Nombre y marca | el "magma" y el punto en `sections/barra.html`, `sections/case.html` y `sections/menu.html` (y los `aria-label`); "Caio" en el título de `sections/hero.html`, en la bio de `sections/menu.html`; el `<title>` y la `description` del `index.html`; `public/marca.svg` (el favicon) | no. La marca es texto: un nombre corto en minúsculas con el punto cabe en su lugar; un logo en SVG puede entrar en lugar del texto, con la misma altura (23 px) |
| Título del home | las dos líneas de `sections/hero.html` (el `<em>` se vuelve Zodiak itálica) | no. Dos líneas cortas: vive en el hueco del anillo; más de ~22 letras por línea toca las tarjetas |
| Textos de los lados | `.hero-esq` y `.hero-dir` en `sections/hero.html` | no. Hasta ~110 caracteres cada uno; en el celular, el de la derecha no aparece |
| Proyectos | `projetos.js` (la lista) y `public/projetos/<id>/` (las imágenes) | tres imágenes por proyecto (ver "Los proyectos") |
| Etiquetas del case | "Año", "Lo que hice" y "Próximos proyectos" en `sections/case.html` | no |
| Menú | los links, la bio, los servicios y el correo en `sections/menu.html` | no |
| Contacto | la etiqueta de la agenda, el título, el texto, el correo del `mailto:` y el `data-copia` del botón en `sections/contato.html` | el correo de verdad |
| Redes | las tres píldoras de `sections/pe.html` (texto y `href`) | los links de verdad. Más de tres no caben en una línea en la esquina |
| Personaje | `config.js` (`AVATAR`) y `public/modelo/` | ver "El personaje" |
| Colores | `--brasa` (y los otros) en `styles/tokens.css`; el grafito también en el estilo inline y en el `theme-color` del `index.html` | no. Ver "Los colores" |
| Fuentes | el `@import` y el `@font-face` de `styles/fontes.css`; `--f-texto` y `--f-destaque` en `styles/tokens.css` | no. Fuente nueva solo gratuita para uso comercial |

### Los proyectos
Dilo sin rodeos: **los 30 proyectos de la demo (Sopro, Lastro, Drip, Sumiço y los otros) son marcas ficticias hechas para la demo.** En un portafolio de verdad, salen todos antes de publicar. Del más simple al más trabajoso:
1. **Mantener los de la demo** mientras no llega el material, avisando que son ficticios y que no pueden quedar en línea como trabajo suyo.
2. **Sus proyectos, a partir de capturas** (el camino normal): para cada proyecto, una carpeta `fonte/prints/<id>/` (el `id` en minúsculas, sin acentos ni espacios, como `panaderia-juana`) con tres imágenes: `capa.png` (la primera pantalla del sitio, en una computadora, con 1440 px de ancho o más; se corta desde arriba en la proporción 1.74 : 1, así que lo que importa tiene que estar arriba) y `1.png` y `2.png` (otras dos partes del sitio, mostradas enteras en el case). Vale `.jpg` y `.webp`. Corre `npm run projetos` (o `node fonte/projetos.mjs <id>` para uno solo): graba las cinco imágenes en `public/projetos/<id>/`. Después, en `projetos.js`, cambia la lista: un objeto por proyecto, con el mismo `id`, `nome`, `tipo` (el nicho o qué es el proyecto), `ano`, `papel` (lo que hizo) y `texto` (dos párrafos cortos: el pedido y la solución). Borra las carpetas de la demo que ya no están en la lista (`public/projetos/<id>/`) para que el `dist/` no lleve imágenes de sobra. Para sacar la captura de un sitio en línea: la persona lo abre en el navegador de la computadora, en pantalla completa, y toma la captura; o, si tienes un navegador headless a mano, sácala tú en 1440 × 828.
3. **Trabajo que no es sitio** (identidad visual, foto, arquitectura, producto): la portada puede ser cualquier imagen horizontal del trabajo (el corte es 1.74 : 1, desde arriba), y `1` y `2` otras imágenes de él, en cualquier proporción.
- **Cuántos**: de 3 a 30 es lo ideal. El pozo tiene siempre 30 lugares (3 filas de 10): con menos proyectos, se repiten en orden, cada fila empezando más adelante que la de arriba (con 1 o 2, la repetición salta a la vista: usa al menos 3); con más de 30, los que sobran quedan solo en la lista "Todos los proyectos" y en los "Próximos proyectos". `COLUNAS` y `FILEIRAS` en `projetos.js` cambian el tamaño del pozo, pero la cámara y el encuadre se ajustaron para 10 × 3: no los toques sin revisar el home y la sala de nuevo.
- El orden de la lista es el orden en el pozo (de arriba hacia abajo) y en los "Próximos proyectos".

### El personaje
El personaje de la demo es Caio, un avatar gratuito de la colección Microsoft Rocketbox (licencia MIT: el `fonte/avatar/LICENCA-ROCKETBOX.txt` acompaña al modelo). Dilo sin rodeos: **no es la persona**, y nada aquí convierte una foto en avatar. Las salidas, de la más simple a la más trabajosa (paso a paso en `fonte/avatar/LEIA.md`):
1. **Mantener a Caio.**
2. **Otra persona de Rocketbox** (el camino normal para quien quiere a alguien más parecido): son 117 (19 mujeres y 21 hombres adultos, 73 con ropa de profesión, 4 niños), en https://github.com/microsoft/Microsoft-Rocketbox/tree/master/Assets/Avatars. Con Blender instalado (gratis, blender.org), un comando hace todo: `node fonte/avatar/troca.mjs Female_Adult_05 --nome ana` descarga el avatar y las dos respiraciones (las de mujer para `Female_*`, las de hombre para el resto), lo arma en Blender, lo comprime y graba `public/modelo/ana.glb` y `ana-celular.glb` (~1 minuto y unos 100 MB de descarga la primera vez, guardados en `fonte/avatar/baixados/`, que se puede borrar después). En `config.js`: `arquivo: 'ana.glb'`, `celular: 'ana-celular.glb'` y su `altura` en metros. Si Blender no está en el lugar estándar, `BLENDER_BIN="/ruta/de/blender" node fonte/avatar/troca.mjs ...`. Ayuda a la persona a elegir: cada carpeta del GitHub tiene una imagen del avatar con su nombre (`Female_Adult_05/Female_Adult_05.png`): muéstrale algunas opciones antes de correrlo.
3. **Un modelo 3D propio** (`.glb`, con o sin animación: un avatar hecho a partir de una selfie en un servicio de avatares 3D, un personaje de Mixamo, una mascota, un escaneo): ponlo en `public/modelo/`, comprímelo con el comando del `fonte/avatar/LEIA.md` y apunta la config. El sitio lo escala a `altura`, pone los pies en la piedra y lo centra; `giro: 180` voltea un modelo que llega de espaldas, `90` uno de lado. Si las animaciones tienen otros nombres, lístalas en `clipes`; si no coincide ningún nombre, se turnan todas; sin animación, el modelo queda quieto. Para ver el modelo solo: con el `npm run dev` en marcha, abre `/fonte/avatar/teste.html?m=<archivo>.glb&cam=frente`.
4. **Sin personaje**: `arquivo: null`. La piedra queda vacía en medio de la sala, y el resto funciona.
- Después de cambiarlo, revisa la sala en la computadora y en el celular: el personaje entero, de frente, con los pies en la piedra, sin perderse en la luz (la luz de frente a la cara es débil a propósito; un modelo muy oscuro puede pedir una textura más clara, no más luz).

### Los colores
- **La escena entera sale de `--brasa`**: cambia el token en `styles/tokens.css` y la lava, las grietas, la pared de luz, los halos, el tono de las pantallas, la píldora principal, el punto de la marca y los brillos del case cambian juntos (`gl/cores.js` mantiene las proporciones de la demo). Prefiere un color cálido o vivo y saturado (naranja, rojo, magenta, un azul eléctrico, un verde ácido): un color apagado se vuelve lava sin brillo.
- Junto con la brasa, ajusta `--brasa-quente` (el hover, una versión más clara de ella) y, si el color es frío, el `--fundo` y el `--grafite` a un oscuro que tire hacia él (un azul casi negro para una brasa azul), sin olvidar el estilo inline y el `theme-color` del `index.html` y el `--barra-acesa`.
- El color del texto oscuro dentro de la píldora principal (`.pilula-brasa` en `sections/pilulas.css`, `#1d0b03`) necesita contraste con la brasa nueva: en una brasa oscura, cámbialo por texto claro.

### Piezas sueltas
- **El pozo con el descenso**: `gl/` entero, `motion/rolagem.js`, `projetos.js`, `config.js`, el `<canvas class="palco">` y el `<main class="trilho">` del `index.html`, y `public/projetos/` y `public/modelo/`. Sin el personaje, `arquivo: null`.
- **El suelo de lava solo**: `gl/chao.js` con `gl/cores.js` (el `criaFundo` pide el renderizador y los colores).
- **El case que nace de la tarjeta**: `motion/case.js`, `sections/case.html` y `.css`; pide desde dónde volar (una tarjeta del 3D, por las cuatro esquinas en la pantalla, o cualquier elemento de la página, como en la lista).
- **La etiqueta que sigue el cursor**: `motion/etiqueta.js`, `sections/etiqueta.html` y `.css`.
- **La barra de scroll propia**: `motion/barra-rolagem.js` y su parte en `styles/base.css`.

### Reglas al cambiar
- Nada de datos inventados como si fueran de la persona: cliente, año, lo que hizo, plazo, correo y link que no mandó quedan `[completar]` (nunca en un título) o salen. El plazo y la agenda del contacto ("cuatro a ocho semanas", "a partir de febrero") son de la demo: confírmalos con ella.
- Un proyecto de cliente ficticio no queda en línea como portafolio suyo: los 30 de la demo salen antes de publicar.
- Marca de cliente real solo con autorización del cliente para mostrar el trabajo.
- Mantén lo que da el efecto: la portada en la proporción 1.74, la escena sacando el color de `--brasa`, el suelo horneado una vez, el scroll con freno y resorte, el título por hito, el vuelo exacto del case, la página que abre en lo alto del pozo.
- Nada de ciudades reales en la demo; en el sitio de la persona, usa lo que ella quiera mostrar.
- Termina con la lista de lo que todavía es de la demo: el nombre Caio y la marca magma, el título y los textos de los lados, los 30 proyectos ficticios y sus imágenes, el personaje (si no se cambió), la bio y los servicios del menú, la etiqueta de la agenda y el plazo del contacto, el correo `hola@magma.ejemplo` y las redes apuntando a las páginas de inicio.

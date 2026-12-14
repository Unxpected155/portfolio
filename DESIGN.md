---
version: alpha
name: Grana
description: Marca personal de Gabriel Porras. Un solo tema oscuro en negro profundo neutro, texto crema y el grana como único acento, que vive sobre todo en el movimiento. Cercano, ordenado y hecho con cuidado.
colors:
  primary: "#F5F2EE"
  secondary: "#A8A4A0"
  tertiary: "#E85856"
  tertiary-hover: "#F07170"
  on-tertiary: "#0B0B0B"
  neutral: "#0B0B0B"
  surface: "#141414"
  surface-2: "#1C1C1C"
  border: "#262626"
  faint: "#8F8B87"
  cream: "#FAF6F1"
  grana: "#C51B32"
  status-pass: "#8FE0B0"
  status-fail: "#FFA3A1"
typography:
  invite:
    fontFamily: Figtree
    fontSize: 10rem
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  display:
    fontFamily: Figtree
    fontSize: 4rem
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  h1:
    fontFamily: Figtree
    fontSize: 2.75rem
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  h2:
    fontFamily: Figtree
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h3:
    fontFamily: Figtree
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0.005em"
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
  eyebrow:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.08em"
rounded:
  sm: 6px
  md: 10px
  lg: 12px
  button: 8px
  full: 9999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  tight: 6rem
  section: 10rem
  pause: 15rem
motion:
  ease-signature: "cubic-bezier(0.16, 1, 0.3, 1)"
  ease-on-screen: "cubic-bezier(0.2, 0, 0, 1)"
  ease-exit: "cubic-bezier(0.3, 0, 1, 1)"
  duration-instant: 120ms
  duration-quick: 200ms
  duration-standard: 450ms
  duration-signature: 700ms
  stagger: 60ms
  stagger-budget: 400ms
  entrance-distance: 16px
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  text-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
  text-faint:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.faint}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: 1rem 1.75rem
    height: 3.5rem
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.on-tertiary}"
  button-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: 1rem 1.75rem
    height: 3.5rem
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: 2.25rem
  panel-raised:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
  testimonial:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.md}"
    padding: 1.25rem 1.5rem
  tag:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 0.3rem 0.65rem
  status-pass:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.status-pass}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.sm}"
  status-fail:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.status-fail}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.sm}"
  eyebrow:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.faint}"
    typography: "{typography.eyebrow}"
  invite-heading:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.cream}"
    typography: "{typography.invite}"
  stone:
    backgroundColor: "{colors.grana}"
    size: 16px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

## Overview

Portafolio de marca personal de Gabriel Porras, ingeniero de software que hace páginas web, sistemas a la medida y automatizaciones con IA para dueños de negocio que no son técnicos. Fuente de verdad de la identidad: `GPorrasDev Branding/brand-identity/88_identidad-visual.md` y el kit de logo en `brand-identity/logo/kit/`. Contexto de producto en `PRODUCT.md`.

**Un solo tema: oscuro, en negro profundo (decidido en diciembre de 2026).** El sitio empezó en crema y azul noche con un modo oscuro opcional. Se cambió a un solo tema oscuro porque el movimiento y la luz grana (la línea de luz, la piedra que brilla, el fondo nocturno del inicio) son la firma del sitio y solo se ven bien sobre oscuro. Se probaron un gris grafito y un negro vino; quedó el negro profundo neutro (#0B0B0B) para toda la página, sin franjas de otro color entre secciones. Las secciones se separan con espacio y líneas finas.

**Estrategia de color: oscuro con firma.** Negro y crema cargan casi todo. El grana aparece en dosis pequeñas y con intención: el botón principal, un subrayado, la piedra del logo, la línea de luz. Si el grana aparece en más de un lugar fijo por pantalla, sobra uno. El grana vive sobre todo en el movimiento.

**Estrella del norte:** que quien entre piense "Este muchacho hace las cosas excelentes". La excelencia se demuestra en la ejecución (alineación exacta, ritmo de espaciado, carga rápida, movimiento fluido), no con adjetivos.

**El sitio se ordena desde el cliente:** títulos y orden responden las preguntas del dueño de negocio (qué hace, para quién, cómo es trabajar con él), no la historia de Gabriel. La parte técnica vive aparte, en `/ingenieria`.

**Significado interno (no se explica en el sitio):** grana remite a Isaías 1:18; el logo es una piedra angular (Salmo 118:22). La única señal visible es "S.D.G." en el pie de página.

## Colors

- **Negro profundo (#0B0B0B), `neutral`:** fondo de toda la página. Negro neutro, no puro (#000), para que el texto crema no vibre.
- **Negro elevado (#141414), `surface`:** paneles, tickets, testimonios y el menú. Un paso más arriba, **#1C1C1C** (`surface-2`), para lo que flota encima de un panel.
- **Borde (#262626):** separadores y bordes de panel. Decorativo, no lleva texto.
- **Crema (#F5F2EE), `primary`:** texto y titulares, 17.6:1 sobre el fondo. Para la palabra gigante "Hablemos." se usa el crema de marca **#FAF6F1**.
- **Secundario (#A8A4A0):** texto de apoyo, 8.0:1. **Tenue (#8F8B87):** etiquetas pequeñas y números de índice, 5.8:1; nunca para párrafos.
- **Grana claro (#E85856), `tertiary`:** el acento en pantalla. Botón principal con texto negro (5.6:1); al pasar el cursor, #F07170 (6.8:1). Como texto da 5.6:1 sobre el fondo y 5.2:1 sobre paneles.
- **Grana de marca (#C51B32):** el rojo del logo. Solo en la piedra, los brillos y los degradados de la línea de luz; nunca como color de texto (3.4:1 no alcanza).
- **Estados de revisión:** verde #8FE0B0 ("Resuelto", "Pasa la revisión") y rojo claro #FFA3A1 ("Abierto"), siempre con su ícono (✓, ✕) y sobre un fondo teñido del mismo color. Se usan como lenguaje de CI en `/ingenieria`, no como decoración.

Reglas:

- El único color de acento es el grana. Nada de verde neón, morado ni degradados de color en fondos o textos.
- Los logos de herramientas (Simple Icons) llevan su color de marca; los que son negros se pasan a crema y los azules oscuros se aclaran para que se lean sobre negro.
- El color nunca es la única señal: los enlaces van subrayados y los estados llevan texto o ícono.

## Typography

- **Figtree SemiBold (600)** para titulares, con tracking negativo que aumenta con el tamaño. Es la misma letra del logotipo. En el sitio se carga con `next/font/google`.
- **Atkinson Hyperlegible Next** para el texto. Fue diseñada por el Braille Institute para baja visión; atiende a los lectores mayores sin parecer letra de hospital. Se carga como fuente variable (200 a 800).
- **Texto base de 18 px (1.125rem) con interlineado 1.7:** el texto claro sobre oscuro se lee más fino y necesita más aire. Nunca menos de 16 px en texto corrido.
- Líneas de 60 a 70 caracteres como máximo.
- Los tamaños del YAML son los de computadora; en el sitio se escalan con `clamp()` (por ejemplo, display de 2.5rem a 4rem e "invite" de 3.5rem a 10rem).
- **Etiquetas pequeñas (eyebrow):** 12 px en mayúsculas con tracking 0.06 a 0.1em, solo para rótulos cortos ("CASO 03", "PROBLEMA"). Nunca mayúsculas sostenidas en párrafos.
- **El tracking depende del tamaño:** negativo y creciente en titulares (de -0.01em en h3 a -0.045em en "Hablemos."), cero en el texto y levemente positivo en 16 px o menos.
- **Respeta el tamaño de letra del usuario:** tipografía y espaciado en `rem`. Si alguien agranda la letra del celular, el diseño crece con ella sin romperse.
- La firma manuscrita escaneada ya no se usa en el sitio.

## Layout

- Contenedor máximo de 1200 px; el texto corrido no pasa de 680 px.
- **Ritmo en tres medidas** (para usar el espacio a favor): corto (`tight`, 4 a 6rem) entre partes de una misma idea, normal (`section`, 6 a 10rem) entre secciones, y pausa (`pause`, 8 a 15rem) antes de los momentos clave como "Hablemos.". El espacio vacío es intencional: le da peso a lo que viene.
- Celular primero: una columna, botón principal de ancho completo y objetivos táctiles de 44 a 48 px como mínimo (el botón mide 56 px). Entre dos elementos tocables hay al menos 8 px.
- La alineación es parte de la marca: los bordes de los bloques coinciden con el contenedor y nada genera scroll horizontal.
- **Alineado a la izquierda, asimétrico.** Nada de columna centrada de plantilla con tarjetas idénticas.
- **El ángulo del techo (45°) es el gesto de composición:** la escalera de "Mi recorrido", el plano inclinado bajo las capturas de los proyectos y el rombo de la piedra como viñeta.

## Elevation & Depth

- La profundidad viene de la luz, no de sombras: negro → negro elevado → el brillo grana de la piedra y la línea de luz.
- Sombras solo en lo que flota (menú, botón volver arriba), y brillos (`box-shadow` grana) solo en la piedra y en lo que se enciende.
- Nada de glassmorphism decorativo.
- **Encabezado:** entra suave al cargar; en computadora, al bajar se recoge en una pastilla "Menú" a un costado (nunca abajo). Letra sin negrita.
- **Preferencia de más contraste (`prefers-contrast: more`):** el texto secundario pasa a crema y los bordes se aclaran a #6B6B6B.

## Shapes

- El logo es geométrico: una piedra en rombo bajo un techo. Las formas del sitio lo acompañan con esquinas medidas (6, 10 y 12 px), sin manchas orgánicas.
- Botones con esquina de 8 px. Las píldoras (`rounded.full`) quedan para el menú recogido y las marcas de estado redondas.
- El rombo de la piedra sirve de viñeta, nodo de línea de tiempo y separador.
- Íconos de Lucide con trazo de 1.75 a 2 px. Logos de herramientas de Simple Icons (CC0). Nunca emojis como íconos.

## Imagery

- **Retrato de Gabriel:** foto de estudio en blanco y negro (manos juntas, lentes, camiseta oscura). Aparece junto a "Hablemos.", como avatar del chat, en "Mi historia" y a la derecha de la primera pantalla de cada servicio en computadora. En celular el retrato del servicio se oculta para no robar la primera pantalla.
- **Capturas reales de proyectos** dentro de un marco de navegador y de celular sobre el plano inclinado. Son imagen y prueba de trabajo a la vez. Las capturas de la app de finanzas se toman con datos ficticios.
- **Testimonios:** solo con las palabras y el permiso del cliente. Nada de reseñas, cifras ni logos inventados.
- **Prohibido:** fotos de banco con personas, personas generadas con IA y cuadros vacíos donde iría una foto.
- **Texto alternativo:** describe lo que pasa en la imagen, en la voz de la marca.

## Motion

**Personalidad: preciso y cálido.** Lo que se toca responde al instante (Corporate); lo que entra en pantalla lo hace con calma (Premium). El grana vive en el movimiento. Es un sistema, no una lista cerrada: cualquier animación nueva sigue estas reglas.

**Las tres constantes de marca:**

1. **Curva de firma** (`ease-signature`, ease-out-expo) en el 80% de las animaciones, sin rebote. `ease-on-screen` para lo que se mueve dentro de la pantalla y `ease-exit` para lo que sale.
2. **Duraciones:** 120 ms al tocar, 200 ms en cambios de estado y salidas, 450 ms en entradas, 700 ms en momentos grana. Las salidas duran 30 a 50% menos que las entradas.
3. **Entrada:** subir 16 px con desvanecido, escalonado cada 60 ms sin pasar de 400 ms en total. El protagonista entra primero.

**Una variable manda la escena.** Las animaciones ligadas al scroll (la línea de luz, el camino de un cambio, el chat de "Hablemos") se mueven con una sola variable de progreso que sigue al scroll con GSAP ScrollTrigger (`scrub`). Así el usuario controla el ritmo, puede devolverse y nada se adelanta a lo que está leyendo.

**Momentos grana** (uno por pantalla como máximo, 700 ms o menos, nunca bloquean leer ni tocar):
- La intro de la primera visita: la piedra estelar y el nombre.
- La línea de luz que se llena y la piedra brillante que la recorre.
- La compuerta de seguridad que destella al pasar la piedra.
- El subrayado que se dibuja bajo una frase clave y "Hablemos." que entra con firmeza.

**Capas:** principal (lo que se sigue con la vista), secundaria (brillos y marcas que acompañan) y ambiental (el halo de la piedra que respira, el fondo nocturno del inicio). La ambiental se apaga con movimiento reducido o con el botón de pausa.

**Reglas:**
- Solo `transform` y `opacity`; nunca propiedades que muevan el diseño.
- Nunca curvas lineales para mover cosas, salvo las que siguen al scroll.
- Nada de rebote ni efecto elástico.
- La respuesta ocurre al presionar, no al soltar.
- Lo que sigue al cursor usa resortes amortiguados (`quickTo`), sin tirones.
- Coherencia espacial: lo que entra por un lado sale por el mismo lado; un menú nace del botón que lo abrió.
- Nada cambia solo de contenido (sin carruseles ni pestañas con tiempo). Lo que se repite en bucle tiene pausa global (`html[data-paused]`).
- **Sin JavaScript o con `prefers-reduced-motion`, todo se ve completo:** la línea encendida, los casos resueltos, la piedra en su lugar. El estado final es el estado por defecto del CSS y la animación solo lo recorre.
- En celular de gama media debe ir a 60 cuadros por segundo; si algo se traba, se simplifica.
- Herramientas: GSAP (`useGSAP`, ScrollTrigger) para escenas y scroll; CSS para estados simples y secuencias cortas.

## Components

- **`button-primary`:** la acción principal ("Hablemos" / "Let's talk", abre WhatsApp). Un solo botón grana por pantalla. En computadora puede ser magnético; al presionar baja a 97%. El texto dice a dónde lleva.
- **`button-secondary`:** acciones de apoyo. Borde crema de 1.5 px, sin relleno.
- **`panel`:** tickets, chat y paneles vivos. No se anidan paneles dentro de paneles.
- **`testimonial`:** cita del cliente en un panel con la comilla grana colgada a la izquierda y la firma "Nombre · Oficio" en texto secundario.
- **`tag`:** etiquetas de herramientas con su logo, borde crema al 18%. En la parada de seguridad van teñidas de grana.
- **`status-pass` / `status-fail`:** etiquetas de estado tipo CI con ícono (✓ Resuelto, ✕ Abierto, ✓ Pasa la revisión).
- **Enlaces en texto:** crema con subrayado grana de 2 px; al pasar el cursor el texto se vuelve grana.
- **Foco:** contorno grana de 2 px con 3 px de separación, siempre visible con teclado; crema sobre fondos grana.
- **Pie de página:** logotipo, enlaces, el acceso "¿Eres de un equipo técnico?" y "S.D.G." en texto secundario.
- **Logo en el sitio:** SVG de `brand-identity/logo/kit/` con el texto en trazos.

Patrones de `/ingenieria`, reutilizables en otras páginas técnicas:

- **Camino de un cambio (`ChangePath`):** paradas en orden (Escribo, Guardo, Conecto, Reviso seguridad, Entrego) unidas por una línea que se llena de grana con el scroll; la piedra recorre la punta y la parada de seguridad es una compuerta que la detiene un momento.
- **Registro de casos (`CaseFile`):** pestañas a la izquierda (números en celular) y un ticket que pasa de "Abierto" a "Resuelto" con marcas ✕, llave y ✓.
- **Línea de luz (`LadderJourney`):** la escalera de "Mi recorrido" a 45° con un año que gira como odómetro.

## Do's and Don'ts

**Hacer:**

- Probar cada pantalla en celular (390 px) y en computadora (1440 px) antes de publicar, sin scroll horizontal ni errores en consola.
- Medir el contraste de cada pareja nueva de colores (4.5:1 para texto, 3:1 para íconos y bordes que dan información).
- Respetar `prefers-reduced-motion` y el botón de pausa.
- Escribir frases que Gabriel diría en voz alta, sin rayas largas, con el filtro "¿es verdad?".

**No hacer:**

- El cliché de portafolio de programador: verde neón, terminales falsas o código decorativo de relleno. El código solo aparece cuando enseña algo real (el Lab de `/ingenieria`).
- Negro puro (#000) o blanco puro (#FFF).
- Grana de marca (#C51B32) como color de texto sobre negro, o franjas grana a sección completa (se leen como alarma).
- Fotos de banco, personas generadas con IA, testimonios o cifras inventadas.
- Degradados morados, texto con degradado, glassmorphism decorativo o tarjetas idénticas.
- Bordes de color a un costado de tarjetas o avisos.
- Más de un elemento grana fijo compitiendo en la misma pantalla.

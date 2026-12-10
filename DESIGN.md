---
version: alpha
name: Grana
description: Marca personal de Gabriel Porras. Crema y azul noche dominan; el rojo grana firma en dosis pequeñas. Cercano, ordenado y hecho con cuidado.
colors:
  primary: "#182544"
  on-primary: "#FAF6F1"
  secondary: "#4A5470"
  tertiary: "#C51B32"
  tertiary-hover: "#A0172B"
  on-tertiary: "#FAF6F1"
  neutral: "#FAF6F1"
  surface: "#EDE3D6"
  border: "#D9CEBF"
  dark-background: "#13161C"
  dark-surface: "#1E2229"
  dark-border: "#2E3440"
  dark-text: "#FAF6F1"
  dark-text-secondary: "#BBB7B0"
  dark-tertiary: "#E85856"
  dark-tertiary-hover: "#F07170"
  on-dark-tertiary: "#13161C"
typography:
  display:
    fontFamily: Figtree
    fontSize: 4.5rem
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  h1:
    fontFamily: Figtree
    fontSize: 3.25rem
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  h2:
    fontFamily: Figtree
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  h3:
    fontFamily: Figtree
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.005em"
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
rounded:
  sm: 6px
  md: 12px
  lg: 20px
  button: 8px
  full: 9999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  2xl: 6.5rem
  3xl: 10rem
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
  page-light:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  page-dark:
    backgroundColor: "{colors.dark-background}"
    textColor: "{colors.dark-text}"
    typography: "{typography.body-md}"
  text-secondary-light:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
  text-secondary-dark:
    backgroundColor: "{colors.dark-background}"
    textColor: "{colors.dark-text-secondary}"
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
  button-primary-dark:
    backgroundColor: "{colors.dark-tertiary}"
    textColor: "{colors.on-dark-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: 1rem 1.75rem
    height: 3.5rem
  button-primary-dark-hover:
    backgroundColor: "{colors.dark-tertiary-hover}"
    textColor: "{colors.on-dark-tertiary}"
  button-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: 1rem 1.75rem
    height: 3.5rem
  button-secondary-dark:
    backgroundColor: "{colors.dark-background}"
    textColor: "{colors.dark-text}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: 1rem 1.75rem
    height: 3.5rem
  band-deep:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: 6.5rem 1.5rem
  band-grana:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.h1}"
    padding: 10rem 1.5rem
  button-on-grana:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: 1rem 1.75rem
    height: 3.5rem
  panel-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: 2.5rem
  panel-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-text}"
    rounded: "{rounded.lg}"
    padding: 2.5rem
  divider-light:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-dark:
    backgroundColor: "{colors.dark-border}"
    height: 1px
---

## Overview

Portafolio de marca personal de Gabriel Porras, desarrollador de software a la medida para dueños de negocio que no son técnicos. Fuente de verdad de la identidad: `GPorrasDev Branding/brand-identity/88_identidad-visual.md` y el kit de logo en `brand-identity/logo/kit/`. Contexto de producto en `PRODUCT.md`.

**Escena que decide el tema:** Su, dueña de un negocio, abre el enlace en su celular de día, entre una tarea y otra, después de ver un post en LinkedIn. Por eso se diseña primero en claro. El oscuro existe, sigue la configuración del sistema y tiene un botón para cambiar.

**Estrategia de color: sobrio con firma.** Crema y azul noche cargan casi todo. El rojo grana aparece en dosis pequeñas y siempre con intención: el botón "Conversemos", un subrayado, el aro de la foto, la piedra del logo. Si el rojo aparece en más de un lugar por pantalla, sobra uno.

**El cierre: "Conversemos" en azul noche.** La sección final es una banda azul noche con texto crema (14:1) y el botón grana con el ícono de WhatsApp como único punto cálido: por contraste, la mirada va directo a la acción. El azul noche transmite confianza y calma justo cuando la persona decide si escribir. Se probó el grana a sección completa y se descartó (2026-12-10): a esa escala se lee como alarma. La banda sigue en azul noche también en modo oscuro.

**Estrella del norte:** que quien entre piense "Este muchacho hace las cosas excelentes". La excelencia se demuestra en la ejecución (alineación exacta, ritmo de espaciado, carga rápida, movimiento fluido), no con adjetivos.

**Significado interno (no se explica en el sitio):** grana sobre blanco remite a Isaías 1:18; azul noche, a la fidelidad; el logo es una piedra angular (Salmo 118:22). La única señal visible es "S.D.G." en el pie de página.

## Colors

Modo claro:

- **Crema (#FAF6F1), `neutral`:** fondo de la página. Limpio, sin tono sepia; menos amarillo que un beige.
- **Azul noche (#182544), `primary`:** texto, titulares y bandas profundas. 14.1:1 sobre crema.
- **Azul pizarra (#4A5470), `secondary`:** texto secundario y metadatos. 7.0:1 sobre crema, 5.9:1 sobre arena.
- **Grana (#C51B32), `tertiary`:** firma de la marca. Botón principal con texto crema (5.5:1). Al pasar el cursor, grana profundo #A0172B (7.4:1).
- **Arena (#EDE3D6), `surface`:** paneles y zonas de apoyo. El grana sobre arena da 4.6:1, válido para texto.
- **Borde (#D9CEBF):** separadores decorativos. No lleva texto.

Modo oscuro (grafito azulado, no negro):

- **Fondo #13161C, superficie #1E2229, borde #2E3440.**
- **Texto crema #FAF6F1** (16.8:1) y **secundario #BBB7B0** (9.1:1).
- **Grana claro #E85856:** el grana original sobre grafito no llega al contraste. Botón con texto grafito (5.1:1); al pasar el cursor, #F07170 (6.3:1). Como texto sobre superficie da 4.5:1: es el mínimo, así que no se usa en letra pequeña.

Reglas:

- Nada de verde neón, morado ni degradados de color. El único color de acento es el grana.
- El color nunca es la única señal: los enlaces van subrayados y los estados llevan texto o ícono.
- Los colores de estado (error, éxito) solo se usan en formularios, nunca como decoración.
- **Sobre la banda azul noche, el grana normal no se usa:** da 2.6:1 y desaparece. Ahí los subrayados y detalles van en grana claro #E85856 (4.3:1) y el contorno de foco va en crema.
- **Sobre la sección grana,** el foco va en crema y no hay otros acentos.

## Typography

- **Figtree SemiBold (600)** para titulares, con tracking negativo que aumenta con el tamaño. Es la misma letra del logotipo. Archivo en `brand-identity/assets/fuentes/`; en el sitio se carga con `next/font/google`.
- **Atkinson Hyperlegible Next** para el texto. Fue diseñada por el Braille Institute para baja visión; atiende a los lectores mayores sin parecer letra de hospital.
- **Texto base de 18 px (1.125rem)**, más grande de lo usual, a pedido de PRODUCT.md. Nunca menos de 16 px.
- Líneas de 60 a 70 caracteres como máximo.
- Los tamaños de titular en el YAML son los de computadora; en celular se escalan con `clamp()` (por ejemplo, display de 2.75rem a 4.5rem).
- La firma manuscrita "gabriel" en grana es un momento especial (cierre de "Mi historia", pie de página), no una tipografía. Pendiente de vectorizar desde un escaneo limpio.
- Nada de mayúsculas sostenidas en párrafos. Las etiquetas pequeñas pueden ir en negrita, no en mayúsculas.
- **El tracking depende del tamaño, nunca es uno solo:** negativo y creciente en titulares (de -0.01em en h3 a -0.035em en display), cero en el texto y levemente positivo en tamaños de 16 px o menos.
- **Sobre fondos oscuros, el texto claro lleva +0.05 de interlineado:** la letra clara sobre oscuro se lee más fina y necesita más aire.
- **Respeta el tamaño de letra del usuario:** tipografía y espaciado en `rem`, no en px. Si alguien agranda la letra del celular, el diseño crece con ella sin romperse.

## Layout

- Contenedor máximo de 1200 px; el texto corrido no pasa de 680 px.
- Ritmo vertical variado: 104 px entre secciones en computadora y 64 px en celular, 160 px antes de "Conversemos" para darle aire. El mismo relleno en todas partes es monotonía.
- Celular primero: una columna, botón principal de ancho completo y objetivos táctiles de 48 px como mínimo (el botón mide 56 px). Entre dos elementos tocables hay al menos 8 px de separación.
- La alineación es parte de la marca. Todo cae en la retícula de 8 px y los bordes de los bloques coinciden.
- **Alineado a la izquierda, asimétrico.** Nada de la columna centrada de plantilla con título, subtítulo y tarjetas. El texto se alinea a la izquierda y las imágenes o paneles se desplazan hacia un lado para crear tensión.
- **El ángulo del techo (45°) es el gesto de composición.** Sale del logo y hace que el sitio se reconozca sin verlo:
  - Algunas transiciones entre secciones se cortan en diagonal a 45°, nunca más de dos o tres por página.
  - La viñeta y el separador usan el rombo de la piedra.
  - Los elementos que se desplazan en diagonal (por ejemplo, una flecha "siguiente") lo hacen a 45°.
  - En celular, los cortes diagonales se suavizan (menos altura) para no robar espacio de lectura.

## Elevation & Depth

- La profundidad viene del color, no de sombras: crema → arena → banda azul noche.
- Sombras solo en elementos que flotan (menú abierto, botón al presionar), suaves y teñidas de azul noche, nunca negras.
- Nada de glassmorphism ni desenfoques decorativos.
- **Encabezado fijo:** fondo sólido (crema o grafito), sin línea de borde. Donde el contenido pasa por debajo, un desvanecido corto del mismo color marca la separación.
- **Preferencia de más contraste (`prefers-contrast: more`):** el texto secundario pasa a azul noche (o crema en oscuro), los bordes se oscurecen y los paneles llevan un borde visible.

## Shapes

- El logo es geométrico: una piedra en rombo bajo un techo. Las formas del sitio lo acompañan con esquinas suaves y medidas (6, 12 y 20 px), sin círculos decorativos ni manchas orgánicas.
- Los botones tienen esquina de 8 px (`rounded.button`): se leen como algo que se puede tocar y conversan con las esquinas vivas del rombo. Las píldoras (`rounded.full`) quedan solo para etiquetas pequeñas.
- El rombo de la piedra puede servir de viñeta o separador, con moderación: una vez por sección como máximo.
- Íconos de Lucide, trazo de 1.75 px, en azul noche. Nunca emojis como íconos.

## Imagery

Una marca sin imágenes se ve incompleta, pero una foto mala o falsa hace más daño que ninguna. Por eso hay dos etapas.

**Etapa actual (sin fotos profesionales de Gabriel):**
- **Capturas reales de proyectos:** las apps y sistemas funcionando, dentro de un marco de celular o de navegador en los colores de la marca. Son la imagen principal y, además, prueba de trabajo.
- **Tipografía y forma como imagen:** frases grandes en Figtree, el rombo de la piedra y los cortes a 45° cargan el peso visual donde iría una foto.
- **La firma "gabriel"** en grana cierra "Mi historia" y pone la presencia humana sin foto.
- **Avatar:** el símbolo de la piedra angular en el lugar de la foto de perfil, hasta tener retrato.
- **Prohibido:** fotos de banco de imágenes con personas ("equipo sonriendo en oficina"), personas generadas con IA y cuadros de color vacíos donde iría una foto.

**Etapa con fotos (cuando haya sesión):**
- **Retrato cálido:** medio cuerpo, luz de ventana, fondo liso claro, ropa azul noche o crema, mirada a cámara. Para "Mi historia" y el perfil.
- **Reportaje real:** con clientes, mostrando una app, tomando notas, sin posar. Para "Cómo te ayudo" y los proyectos.
- **Tratamiento:** color natural y cálido, sin filtros de moda. Las fotos recortadas pueden ir sobre crema, arena o grafito, igual que en `brand-identity/assets/fotos/`.
- **Texto alternativo:** describe lo que pasa en la foto, en la voz de la marca.

## Components

- **`button-primary`:** la única acción principal, "Conversemos" (abre WhatsApp). Un solo botón grana por pantalla. En computadora puede tener el efecto magnético; en celular responde al tocar con una leve escala. El texto siempre dice a dónde lleva.
- **`button-secondary`:** acciones de apoyo ("Ver proyecto"). Borde de 1.5 px en azul noche, sin relleno de color.
- **`band-deep`:** banda azul noche a todo el ancho para un momento de énfasis (por ejemplo, la frase de cierre antes de "Conversemos"). Una o dos por página.
- **`panel-light` / `panel-dark`:** para proyectos y "Cómo te ayudo". No se anidan paneles dentro de paneles. Si son varios, varían de tamaño o de composición: nada de grillas de tarjetas idénticas con ícono, título y texto.
- **Enlaces en texto:** azul noche con subrayado grana de 2 px; al pasar el cursor el subrayado se engrosa. Sobre azul noche o grafito, el texto es crema y el subrayado grana claro.
- **Foco:** contorno de 2 px con 3 px de separación, visible siempre con teclado. Grana sobre crema y arena; grana claro sobre grafito; crema sobre azul noche y sobre la sección grana.
- **`band-cierre`:** la sección final "Conversemos": fondo azul noche, titular crema grande, `button-primary` grana con el ícono de WhatsApp, rombos y subrayados en grana claro (solo decorativos: 4.3:1 sobre azul noche no alcanza para texto). En celular las preguntas van debajo del botón.
- **`button-secondary-dark`:** igual que el secundario, con borde crema sobre grafito.
- **Pie de página:** logotipo horizontal, enlaces y "S.D.G." en texto secundario, pequeño.
- **Logo en el sitio:** usar los SVG de `brand-identity/logo/kit/` (texto ya convertido a trazos). Espacio libre alrededor igual al ancho de la piedra; tamaño mínimo de 120 px para el horizontal.

## Motion

**Personalidad: preciso y cálido (decidido 2026-12-10).** Se mezclan dos personalidades del skill motion-design en proporción 90/10. Lo que se toca responde al instante, como en la personalidad Corporate. Lo que entra en pantalla lo hace con calma, como en la Premium. El color grana vive en el movimiento. Esto es un sistema, no una lista cerrada: cualquier animación nueva se diseña con estas reglas.

**Las tres constantes de marca:**

1. **Curva de firma** (`ease-signature`, ease-out-expo): se usa en el 80% de las animaciones. Arranca rápido y aterriza suave, sin rebote. Para algo que se mueve dentro de la pantalla se usa `ease-on-screen`; para lo que sale, `ease-exit`.
2. **Paleta de duraciones:**
   - Instantánea, 120 ms: respuesta al tocar o pasar el cursor.
   - Rápida, 200 ms: cambios de estado y salidas.
   - Estándar, 450 ms: entradas de contenido.
   - Firma, 700 ms: solo momentos grana.
   - Las salidas duran entre 30% y 50% menos que las entradas.
3. **Entrada:** subir 16 px con desvanecido y la curva de firma. Siempre desde abajo, en la misma dirección en todo el sitio. Si hay varios elementos, entran escalonados cada 60 ms, sin pasar de 400 ms en total. El protagonista entra primero.

**Momentos grana.** Son las animaciones donde aparece el rojo de marca. Los primeros son:
- El subrayado que se dibuja bajo una frase clave.
- La piedra del logo, que cae y se asienta sin rebotar porque es un material rígido. Es la única excepción a propósito a "todo entra desde abajo": la piedra baja por gravedad para asentarse en su lugar.
- El botón "Conversemos", que se acerca al cursor en computadora.

Se pueden crear más si cumplen las cuatro reglas:
- Marcan algo importante para el cliente, no adornan.
- Hay uno por pantalla como máximo, igual que el color.
- Duran 700 ms o menos y no bloquean leer, tocar ni desplazarse.
- Tienen una versión táctil en celular, o son un extra que en celular no hace falta.

**Capas.** La capa principal (lo que el usuario sigue con la vista) siempre existe. La secundaria (sombras, íconos que acompañan) es opcional y discreta. La ambiental (el fondo que reacciona al cursor) existe solo en computadora y se apaga cuando el usuario pide reducir movimiento.

**Reglas:**
- Solo se anima `transform` y `opacity`, nunca propiedades que muevan el diseño de la página.
- Nunca curvas lineales para mover cosas.
- Nada de rebote ni efecto elástico.
- Toda animación se puede interrumpir: si el usuario toca o hace scroll, manda el usuario. Al interrumpir, la animación nueva parte de la posición actual en pantalla, nunca del destino, para que no salte.
- **La respuesta ocurre al presionar, no al soltar:** el botón baja a 97% de escala en 100 ms apenas el dedo o el cursor lo presiona.
- **Lo que sigue al dedo o al cursor usa resortes sin rebote,** no curvas fijas. El botón magnético usa un resorte amortiguado (en GSAP, `quickTo`), así se puede soltar y volver en cualquier momento sin tirones.
- **Coherencia espacial:** lo que entra por un lado sale por el mismo lado. Un menú o panel nace del botón que lo abrió.
- **Como máximo dos grupos animados por pantalla**, sin contar la respuesta al tocar.
- **Nada se mueve en bucle,** salvo un indicador de carga. El fondo que reacciona al cursor solo se mueve cuando el cursor se mueve.
- **El cambio entre modo claro y oscuro** se hace con un fundido de 200 ms, nunca con un salto brusco de brillo.
- Nada recorre más de un tercio de la pantalla y nunca se mueve más de un tercio de los elementos a la vez.
- Con `prefers-reduced-motion` se quitan los desplazamientos y el movimiento ambiental; queda solo un desvanecido corto de 200 ms. Los momentos grana se muestran ya terminados: el subrayado aparece dibujado y la piedra ya está en su lugar.
- En celular de gama media debe ir a 60 cuadros por segundo. Si una animación se traba, se simplifica o se quita.
- Herramientas: GSAP (con `useGSAP`) para escenas y scroll, CSS para estados simples (hover y foco).

## Do's and Don'ts

**Hacer:**

- Probar cada pantalla en celular, con luz de día, antes que en computadora.
- Medir el contraste de cada pareja nueva de colores (mínimo 4.5:1 para texto, 3:1 para íconos y bordes que dan información).
- Respetar `prefers-reduced-motion`: apagar el movimiento decorativo y dejar solo cambios de opacidad.
- Escribir frases que Gabriel diría en voz alta, sin rayas largas.

**No hacer:**

- Fondo negro, verde neón, terminales o código decorativo (portafolio de programador).
- Fotos de banco de imágenes, ni azul con gris sin personalidad (corporativo frío).
- Degradados morados, texto con degradado o tarjetas idénticas (plantilla hecha con IA).
- Colores chillones o ilustraciones de caricatura.
- Bordes de color a un costado de tarjetas o avisos.
- Más de un elemento grana compitiendo en la misma pantalla.
- Rojo grana sobre negro puro (se acerca demasiado a Netflix).

### Navegación

- Enlaces del encabezado y selector de idioma: Atkinson Hyperlegible Next **600** (seminegrita), en el tono secundario; la sección activa pasa a azul noche con subrayado grana. Los botones se quedan en 700, para que la acción principal sea lo más fuerte del encabezado. Atkinson se carga como fuente variable (200 a 800).

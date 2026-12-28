/* =========================================================
   LISTA DE ARTÍCULOS DEL BLOG
   Cada artículo nuevo se agrega aquí (el más reciente arriba)
   y su página va en /blog/<slug>/index.html (copiar plantilla.html).
   Campos:
     slug       → dirección: aqfinanzas.com/blog/<slug>/
     titulo     → título del artículo
     resumen    → 1–2 frases para la tarjeta
     categoria  → una de las CATEGORIAS de abajo
     fecha      → "AAAA-MM-DD"
     minutos    → tiempo de lectura
     imagen     → ruta de la portada (ej. "/blog/img/mi-articulo.jpg")
     destacado  → true para mostrarlo grande arriba (solo uno)
   ========================================================= */
window.CATEGORIAS = [
  "Primeros pasos",
  "Bolsa de Nueva York",
  "Método RCR",
  "Finanzas personales",
  "Mentalidad",
  "Emprendimiento",
  "Economía"
];

window.ARTICULOS = [
 {
  "slug": "interes-compuesto",
  "titulo": "Interés compuesto: qué es, cómo se calcula y por qué es tu mejor aliado para invertir",
  "resumen": "La fuerza que hace crecer tu patrimonio mientras duermes: qué es, la fórmula, la regla del 72 y un ejemplo con aportes mensuales.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/interes-compuesto.jpg"
 },
 {
  "slug": "fondo-de-emergencia",
  "titulo": "Fondo de emergencia: cuánto dinero tener y dónde guardarlo antes de invertir",
  "resumen": "Cuántos meses de gastos guardar, dónde tenerlo para que no pierda valor y por qué es el paso que va antes de invertir en bolsa.",
  "categoria": "Finanzas personales",
  "fecha": "2026-12-09",
  "minutos": 5,
  "imagen": "/blog/img/fondo-de-emergencia.jpg"
 },
 {
  "slug": "spy-vs-qqq",
  "titulo": "SPY o QQQ: diferencias entre el S&P 500 y el Nasdaq 100 para invertir",
  "resumen": "Los dos ETF más famosos de Wall Street, comparados: qué índice siguen, qué empresas tienen, costos, riesgo y cómo los combino en el Método RCR.",
  "categoria": "Bolsa de Nueva York",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/spy-vs-qqq.jpg"
 },
 {
  "slug": "day-trading-vs-swing-trading",
  "titulo": "Day trading vs swing trading: diferencias, tiempo, riesgo y cuál elegir",
  "resumen": "Uno cierra todo en el mismo día; el otro aguanta días o semanas. Diferencias reales de tiempo, gráficos, riesgo y stop loss, con las reglas del Método RCR.",
  "categoria": "Método RCR",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/day-trading-vs-swing-trading.jpg"
 },
 {
  "slug": "velas-japonesas",
  "titulo": "Cómo leer un gráfico de velas japonesas: guía para principiantes",
  "resumen": "Qué es una vela, cómo leer el cuerpo y las mechas, qué significa el color y por qué la temporalidad lo cambia todo. Sin tecnicismos.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/velas-japonesas.jpg"
 },
 {
  "slug": "diversificar-portafolio-con-poco-dinero",
  "titulo": "Cómo diversificar tu portafolio con poco dinero",
  "resumen": "No necesitas miles de dólares para no tener todos los huevos en la misma canasta. Cómo diversificar con ETF y fracciones, y qué errores evitar.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-09",
  "minutos": 5,
  "imagen": "/blog/img/diversificar-portafolio-con-poco-dinero.jpg"
 },
 {
  "slug": "cuenta-demo-para-invertir",
  "titulo": "Cuenta demo para invertir en bolsa: para qué sirve y cuánto tiempo practicar",
  "resumen": "Practicar con precios reales y dinero ficticio es el mejor primer paso. Para qué sirve una demo, cuánto tiempo practicar y cuándo pasar a dinero real.",
  "categoria": "Método RCR",
  "fecha": "2026-12-09",
  "minutos": 5,
  "imagen": "/blog/img/cuenta-demo-para-invertir.jpg"
 },
 {
  "slug": "errores-al-invertir-por-primera-vez",
  "titulo": "10 errores comunes al invertir por primera vez en la bolsa (y cómo evitarlos)",
  "resumen": "Invertir sin plan, sin stop loss, con dinero que necesitas o siguiendo consejos de redes: los errores que más veo y cómo evitarlos.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/errores-al-invertir-por-primera-vez.jpg"
 },
 {
  "slug": "proteger-ahorros-de-la-inflacion",
  "titulo": "Cómo proteger tus ahorros de la inflación y la devaluación en Latinoamérica",
  "resumen": "El dinero quieto pierde valor cada año. Cómo proteger tus ahorros de la inflación y la devaluación con dólares, ETF y un plan, desde cualquier país de Latinoamérica.",
  "categoria": "Finanzas personales",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/proteger-ahorros-de-la-inflacion.jpg"
 },
 {
  "slug": "que-es-una-accion",
  "titulo": "Qué es una acción y cómo se gana dinero con ella",
  "resumen": "Ser dueño de un pedacito de una empresa: qué es una acción, cómo se gana dinero con ella, qué riesgos tiene y cómo comprarla desde Latinoamérica.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-09",
  "minutos": 5,
  "imagen": "/blog/img/que-es-una-accion.jpg"
 },
 {
  "slug": "podcast-stop-loss-cuanto-arriesgar-por-operacion",
  "titulo": "Stop loss: cuánto arriesgar por operación sin perder tu cuenta (podcast)",
  "resumen": "Episodio 4 de mi podcast La Arquitectura del Dinero: cuánto arriesgar por operación, dónde poner el stop loss y cómo calcular el tamaño de la posición con el Método RCR. Con transcripción completa.",
  "categoria": "Método RCR",
  "fecha": "2026-12-28",
  "minutos": 9,
  "imagen": "/blog/img/podcast-stop-loss-cuanto-arriesgar-por-operacion.jpg"
 },
 {
  "slug": "podcast-metodo-rcr-rentabilidad-sola-te-puede-quebrar",
  "titulo": "Método RCR: por qué la rentabilidad sola te puede quebrar (podcast)",
  "resumen": "Episodio 3 de mi podcast La Arquitectura del Dinero: la matemática de las pérdidas y los tres filtros del Método RCR para cuidar tu cuenta. Con transcripción completa.",
  "categoria": "Método RCR",
  "fecha": "2026-12-21",
  "minutos": 8,
  "imagen": "/blog/img/podcast-metodo-rcr-rentabilidad-sola-te-puede-quebrar.jpg"
 },
 {
  "slug": "podcast-empezar-a-invertir-con-poco-dinero",
  "titulo": "¿Cómo empezar a invertir en la bolsa de EE. UU. desde Latinoamérica con poco dinero? (podcast)",
  "resumen": "Episodio 2 de mi podcast La Arquitectura del Dinero: el orden para empezar a invertir en la bolsa de EE. UU. con poco dinero desde Latinoamérica. Con transcripción completa.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-14",
  "minutos": 8,
  "imagen": "/blog/img/podcast-empezar-a-invertir-con-poco-dinero.jpg"
 },
 {
  "slug": "podcast-aguinaldo-prima-utilidades",
  "titulo": "Aguinaldo, prima o utilidades: qué hacer con el dinero extra de diciembre (podcast)",
  "resumen": "Episodio 1 de mi podcast La Arquitectura del Dinero: una regla de cuatro partes para que el dinero extra de fin de año no se esfume. Con transcripción completa.",
  "categoria": "Finanzas personales",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/podcast-aguinaldo-prima-utilidades.jpg"
 },
 {
  "slug": "metodo-rcr",
  "titulo": "Qué es el Método RCR: Rentabilidad, Consistencia y Riesgo explicado paso a paso",
  "resumen": "La metodología que creé para invertir en la bolsa de Nueva York con reglas claras: los tres filtros, el stop loss, las cuatro fases de salida y cómo se aplica en largo plazo, swing y day trading.",
  "categoria": "Método RCR",
  "fecha": "2026-12-09",
  "minutos": 7,
  "imagen": "/blog/img/metodo-rcr.jpg"
 },
{
  "slug": "mentor-para-invertir-en-bolsa",
  "titulo": "Mentor para invertir en la bolsa de Estados Unidos en español: cómo elegir el correcto",
  "resumen": "Ocho criterios para elegir a un mentor de inversión en español, las preguntas que debes hacerle antes de pagar y las señales que delatan a un falso experto.",
  "categoria": "Primeros pasos",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/mentor-para-invertir-en-bolsa.jpg"
 },
{
  "slug": "gestion-del-riesgo-stop-loss",
  "titulo": "Stop loss y gestión del riesgo: cómo invertir en bolsa sin poner en peligro tu capital",
  "resumen": "Qué es un stop loss, dónde ponerlo, cómo decidir cuánto invertir en cada operación y cómo moverlo para proteger tus ganancias.",
  "categoria": "Método RCR",
  "fecha": "2026-12-09",
  "minutos": 6,
  "imagen": "/blog/img/gestion-del-riesgo-stop-loss.jpg"
 },
{
  "slug": "la-arquitectura-del-dinero",
  "titulo": "La Arquitectura del Dinero: el libro para ordenar tus finanzas antes de invertir",
  "resumen": "De qué trata mi libro, por qué usa la analogía de una construcción y cómo conecta el orden de tus finanzas con la inversión en bolsa.",
  "categoria": "Finanzas personales",
  "fecha": "2026-12-09",
  "minutos": 5,
  "imagen": "/blog/img/la-arquitectura-del-dinero.jpg"
 },
 {
   "slug": "curso-de-inversiones-online",
   "titulo": "Curso de inversiones online: cómo elegir uno para invertir en la bolsa desde Latinoamérica",
   "resumen": "Qué debe tener un buen curso de inversiones online, las alertas que delatan una estafa y cómo aprender a invertir en Wall Street desde cualquier país hispanohablante.",
   "categoria": "Primeros pasos",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/curso-de-inversiones-online.jpg"
 },
 {
   "slug": "invertir-en-la-bolsa-de-estados-unidos-desde-colombia",
   "titulo": "Cómo invertir en la bolsa de Estados Unidos desde Colombia (guía 2026)",
   "resumen": "Las opciones reales para invertir en Wall Street desde Colombia, cómo mover tu dinero, qué pasa con los impuestos y cómo dar tu primer paso con riesgo controlado.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/invertir-en-la-bolsa-de-estados-unidos-desde-colombia.jpg"
 },
 {
   "slug": "invertir-en-la-bolsa-de-estados-unidos-desde-mexico",
   "titulo": "Cómo invertir en la bolsa de Estados Unidos desde México (guía 2026)",
   "resumen": "GBM, Hapi, Fintual e Interactive Brokers comparados: cuánto cobran, qué pasa con el tipo de cambio y quién le paga al SAT.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 8,
   "imagen": "/blog/img/invertir-en-la-bolsa-de-estados-unidos-desde-mexico.jpg"
 },
 {
   "slug": "invertir-en-la-bolsa-de-estados-unidos-desde-argentina",
   "titulo": "Cómo invertir en la bolsa de Estados Unidos desde Argentina (guía 2026)",
   "resumen": "Las opciones reales para invertir en Wall Street desde Argentina, cómo mover tu dinero, qué pasa con los impuestos y cómo dar tu primer paso con riesgo controlado.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/invertir-en-la-bolsa-de-estados-unidos-desde-argentina.jpg"
 },
 {
   "slug": "invertir-en-la-bolsa-de-estados-unidos-desde-peru",
   "titulo": "Cómo invertir en la bolsa de Estados Unidos desde Perú (guía 2026)",
   "resumen": "Las opciones reales para invertir en Wall Street desde Perú, cómo mover tu dinero, qué pasa con los impuestos y cómo dar tu primer paso con riesgo controlado.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/invertir-en-la-bolsa-de-estados-unidos-desde-peru.jpg"
 },
 {
   "slug": "invertir-en-la-bolsa-de-estados-unidos-desde-chile",
   "titulo": "Cómo invertir en la bolsa de Estados Unidos desde Chile (guía 2026)",
   "resumen": "Las opciones reales para invertir en Wall Street desde Chile, cómo mover tu dinero, qué pasa con los impuestos y cómo dar tu primer paso con riesgo controlado.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/invertir-en-la-bolsa-de-estados-unidos-desde-chile.jpg"
 },
 {
   "slug": "invertir-en-la-bolsa-de-estados-unidos-desde-ecuador",
   "titulo": "Cómo invertir en la bolsa de Estados Unidos desde Ecuador (guía 2026)",
   "resumen": "Las opciones reales para invertir en Wall Street desde Ecuador, cómo mover tu dinero, qué pasa con los impuestos y cómo dar tu primer paso con riesgo controlado.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/invertir-en-la-bolsa-de-estados-unidos-desde-ecuador.jpg"
 },
 {
   "slug": "comprar-acciones-de-estados-unidos-desde-venezuela",
   "titulo": "Cómo comprar acciones de Estados Unidos desde Venezuela en 2026",
   "resumen": "Bróker internacional, Binance o apps: los tres caminos reales para invertir en Wall Street desde Venezuela, cómo fondear tu cuenta y qué errores evitar.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 7,
   "imagen": "/blog/img/comprar-acciones-de-estados-unidos-desde-venezuela.jpg"
 },
 {
   "slug": "aprender-a-invertir-en-acciones-en-venezuela",
   "titulo": "Aprender a invertir en acciones en Venezuela paso a paso (guía para principiantes)",
   "resumen": "Siete pasos para empezar desde cero: ordenar tus finanzas, entender qué compras, elegir mercado y bróker, practicar y hacer tu primera inversión con riesgo controlado.",
   "categoria": "Primeros pasos",
   "fecha": "2026-11-27",
   "minutos": 7,
   "imagen": "/blog/img/aprender-a-invertir-en-acciones-en-venezuela.jpg"
 },
 {
   "slug": "curso-de-inversiones-en-venezuela",
   "titulo": "Curso de inversiones en Venezuela: cómo elegir el mejor (y no caer en una estafa)",
   "resumen": "Las 7 señales de un buen curso de inversiones, las alertas que delatan una estafa y el temario mínimo que debe enseñarte para invertir en la bolsa de Nueva York.",
   "categoria": "Primeros pasos",
   "fecha": "2026-11-27",
   "minutos": 6,
   "imagen": "/blog/img/curso-de-inversiones-en-venezuela.jpg"
 },
 {
   "slug": "mejores-apps-para-invertir-en-la-bolsa",
   "titulo": "Mejores apps para invertir en la bolsa en 2026: cómo elegir desde Latinoamérica",
   "resumen": "Interactive Brokers, Hapi, Binance, eToro y las locales: qué ofrece cada una, para quién sirve y los 5 criterios para elegir sin equivocarte.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-27",
   "minutos": 7,
   "imagen": "/blog/img/mejores-apps-para-invertir-en-la-bolsa.jpg"
 },
 {
   "slug": "como-invertir-en-la-bolsa-de-nueva-york-desde-latinoamerica",
   "titulo": "Cómo invertir en la bolsa de Nueva York desde Latinoamérica: guía 2026",
   "resumen": "Desde Colombia, Venezuela, México o cualquier país: qué necesitas, cómo elegir el bróker, cómo hacer tu primera compra y los errores que debes evitar.",
   "categoria": "Primeros pasos",
   "fecha": "2026-11-02",
   "minutos": 6,
   "imagen": "/blog/img/como-invertir-en-la-bolsa-de-nueva-york-desde-latinoamerica.jpg",
   "destacado": true
 },
 {
   "slug": "interactive-brokers-desde-latinoamerica",
   "titulo": "Interactive Brokers desde Latinoamérica: cómo abrir tu cuenta y si es seguro",
   "resumen": "¿Es seguro? ¿Qué necesito para abrir la cuenta? ¿Cómo deposito? Lo que debes saber antes de usar el bróker más usado por los latinoamericanos.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/interactive-brokers-desde-latinoamerica.jpg",
   "destacado": false
 },
 {
   "slug": "que-es-un-etf",
   "titulo": "Qué es un ETF y por qué es la mejor puerta de entrada a la bolsa",
   "resumen": "Con una sola compra puedes ser socio de cientos de empresas. Qué es un ETF, cómo funciona y por qué lo recomiendo a quien empieza.",
   "categoria": "Primeros pasos",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/que-es-un-etf.jpg",
   "destacado": false
 },
 {
   "slug": "como-invertir-en-el-sp-500",
   "titulo": "Cómo invertir en el S&P 500 desde Latinoamérica (y por qué tanta gente lo hace)",
   "resumen": "El índice más famoso del mundo, explicado: qué es, cómo invertir en él con un ETF y qué debes saber sobre sus caídas.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/como-invertir-en-el-sp-500.jpg",
   "destacado": false
 },
 {
   "slug": "burbuja-de-la-ia-que-hacer-con-tus-inversiones",
   "titulo": "¿Burbuja de la IA? Qué hacer con tus inversiones cuando todos hablan de crash",
   "resumen": "Los videos más vistos de bolsa hablan de burbujas y caídas. Qué nos enseña la historia y cómo proteger tu portafolio sin dejarte llevar por el miedo.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-02",
   "minutos": 6,
   "imagen": "/blog/img/burbuja-de-la-ia-que-hacer-con-tus-inversiones.jpg",
   "destacado": false
 },
 {
   "slug": "cuanto-dinero-necesito-para-invertir-en-bolsa",
   "titulo": "¿Cuánto dinero necesitas para empezar a invertir en bolsa? La respuesta real",
   "resumen": "No necesitas miles de dólares. Te explico con números cuánto necesitas, qué son las acciones fraccionadas y por qué la constancia vale más que el monto.",
   "categoria": "Primeros pasos",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/cuanto-dinero-necesito-para-invertir-en-bolsa.jpg",
   "destacado": false
 },
 {
   "slug": "invertir-en-dividendos",
   "titulo": "Invertir en dividendos: cómo construir ingresos pasivos con acciones y ETF",
   "resumen": "Cobrar por ser socio de grandes empresas. Qué son los dividendos, cómo elegir buenas pagadoras y las trampas que debes evitar.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/invertir-en-dividendos.jpg",
   "destacado": false
 },
 {
   "slug": "tasas-de-interes-de-la-fed-y-la-bolsa",
   "titulo": "Tasas de interés de la Fed y la bolsa: qué pasa con tus acciones cuando se mueven",
   "resumen": "Cada anuncio de la Reserva Federal mueve los mercados. Te explico por qué pasa, qué sectores sufren o ganan y cómo no perder la cabeza.",
   "categoria": "Economía",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/tasas-de-interes-de-la-fed-y-la-bolsa.jpg",
   "destacado": false
 },
 {
   "slug": "impuestos-invertir-en-estados-unidos-desde-latinoamerica",
   "titulo": "Impuestos al invertir en Estados Unidos desde Latinoamérica: lo que debes saber",
   "resumen": "W-8BEN, retenciones sobre dividendos y el impuesto que casi nadie menciona. Lo básico que debes saber antes de invertir en Estados Unidos.",
   "categoria": "Bolsa de Nueva York",
   "fecha": "2026-11-02",
   "minutos": 5,
   "imagen": "/blog/img/impuestos-invertir-en-estados-unidos-desde-latinoamerica.jpg",
   "destacado": false
 },
 {
   "slug": "trading-o-inversion-a-largo-plazo",
   "titulo": "Trading o inversión a largo plazo: cuál es para ti (y por qué no tienes que elegir uno)",
   "resumen": "Day trading, swing o largo plazo: diferencias reales de tiempo, riesgo y capital, y cómo combinarlos con un método.",
   "categoria": "Método RCR",
   "fecha": "2026-11-02",
   "minutos": 6,
   "imagen": "/blog/img/trading-o-inversion-a-largo-plazo.jpg",
   "destacado": false
 },
 {
  "slug": "verdades-y-mentiras-del-network-marketing",
  "titulo": "Verdades y mentiras del network marketing: lo que debes saber antes",
  "resumen": "¿Vale la pena el network marketing? Conozco la industria desde adentro: estas son las verdades y mentiras que debes conocer antes de entrar en ella.",
  "categoria": "Emprendimiento",
  "fecha": "2020-06-04",
  "minutos": 2,
  "imagen": "/blog/img/verdades-y-mentiras-del-network-marketing.jpg",
  "destacado": false
 },
 {
  "slug": "senales-de-que-estas-quebrado",
  "titulo": "Señales de que estás quebrado y debes hacer cambios en tus finanzas",
  "resumen": "Estar quebrado es temporal; ser pobre es permanente. Estas señales te avisan que tocaste fondo y que es hora de hacer cambios en tus finanzas.",
  "categoria": "Finanzas personales",
  "fecha": "2020-05-26",
  "minutos": 2,
  "imagen": "/blog/img/senales-de-que-estas-quebrado.jpg",
  "destacado": false
 },
 {
  "slug": "error-tipico-del-emprendedor",
  "titulo": "El error típico del emprendedor promedio: vender sin crear un activo",
  "resumen": "Muchos emprendedores saltan de idea en idea buscando el producto estrella. El verdadero error es no entender la diferencia entre vender y crear un activo.",
  "categoria": "Emprendimiento",
  "fecha": "2020-05-14",
  "minutos": 2,
  "imagen": "/blog/img/error-tipico-del-emprendedor.jpg",
  "destacado": false
 },
 {
  "slug": "venezolano-en-el-exterior",
  "titulo": "Venezolano en el exterior: 5 rasgos que lo delatan a distancia",
  "resumen": "La energía, la ética de trabajo y el amor por su tierra delatan al venezolano en cualquier país. Estos son cinco rasgos que lo hacen único en el exterior.",
  "categoria": "Mentalidad",
  "fecha": "2020-05-07",
  "minutos": 2,
  "imagen": "/blog/img/venezolano-en-el-exterior.jpg",
  "destacado": false
 },
 {
  "slug": "trading-antes-de-empezar",
  "titulo": "Trading: 6 cosas que debes saber antes de invertir tu primer dólar",
  "resumen": "Antes de entrar al trading necesitas saber esto: vas a invertir tiempo, cuidarte de falsos expertos y desarrollar un sistema. Seis claves desde mi experiencia.",
  "categoria": "Bolsa de Nueva York",
  "fecha": "2020-04-28",
  "minutos": 2,
  "imagen": "/blog/img/trading-antes-de-empezar.jpg",
  "destacado": false
 },
 {
  "slug": "pagar-el-precio-marca-personal",
  "titulo": "¿Estás dispuesto a pagar el precio para crear tu marca personal?",
  "resumen": "Crear una marca personal o empresarial tiene un precio alto. La diferencia entre quienes se posicionan y quienes no está en sus ganas de pagarlo.",
  "categoria": "Emprendimiento",
  "fecha": "2019-10-09",
  "minutos": 2,
  "imagen": "/blog/img/pagar-el-precio-marca-personal.jpg",
  "destacado": false
 },
 {
  "slug": "creencias-limitantes-sobre-el-dinero",
  "titulo": "Al demonio las creencias limitantes sobre el dinero y la riqueza",
  "resumen": "«Seguro se lo robó», «mejor pobre pero honrado». Estas creencias pasan de generación en generación y te alejan de la riqueza. Así puedes romperlas.",
  "categoria": "Mentalidad",
  "fecha": "2019-10-02",
  "minutos": 2,
  "imagen": "/blog/img/creencias-limitantes-sobre-el-dinero.jpg",
  "destacado": false
 },
 {
  "slug": "empresario-quejon-reinventarse",
  "titulo": "Para el empresario quejón: reinventarte vale más que quejarte",
  "resumen": "Siempre habrá motivos para quejarse de las ventas, los impuestos o el país. El empresario que crece es el que se reinventa mientras los demás se lamentan.",
  "categoria": "Emprendimiento",
  "fecha": "2019-09-26",
  "minutos": 2,
  "imagen": "/blog/img/empresario-quejon-reinventarse.jpg",
  "destacado": false
 },
 {
  "slug": "fitness-financiero",
  "titulo": "Fitness financiero: cómo entrenar tu dinero igual que entrenas tu cuerpo",
  "resumen": "Lograr un cuerpo sano y lograr el éxito financiero exigen lo mismo: disciplina, hábitos y pagar un precio. Así se aplica el fitness a tu dinero.",
  "categoria": "Finanzas personales",
  "fecha": "2019-09-19",
  "minutos": 2,
  "imagen": "/blog/img/fitness-financiero.jpg",
  "destacado": false
 },
 {
  "slug": "modelo-de-negocios",
  "titulo": "Explícame tu modelo de negocios y te diré cuánto vale tu empresa",
  "resumen": "Uber no es dueña de un solo taxi y vale miles de millones. Hoy la riqueza la crea un modelo de negocios que resuelve problemas, no los activos que posees.",
  "categoria": "Emprendimiento",
  "fecha": "2019-09-04",
  "minutos": 2,
  "imagen": "/blog/img/modelo-de-negocios.jpg",
  "destacado": false
 },
 {
  "slug": "marcas-debiles-vs-marcas-fuertes",
  "titulo": "Marcas débiles vs. marcas fuertes: 8 diferencias en tu marca personal",
  "resumen": "Todos somos una marca, lo sepamos o no. Estas 8 diferencias entre marcas débiles y marcas fuertes te ayudarán a fortalecer tu marca personal y tus ingresos.",
  "categoria": "Emprendimiento",
  "fecha": "2019-08-28",
  "minutos": 2,
  "imagen": "/blog/img/marcas-debiles-vs-marcas-fuertes.jpg",
  "destacado": false
 },
 {
  "slug": "venezuela-es-mucho-mas",
  "titulo": "Para que nunca se te olvide: Venezuela es mucho más que su crisis",
  "resumen": "Cuando alguien reduce a Venezuela a su crisis, vale recordar a sus héroes, artistas, científicos y deportistas. Esto es lo que somos de verdad.",
  "categoria": "Mentalidad",
  "fecha": "2019-08-21",
  "minutos": 2,
  "imagen": "/blog/img/venezuela-es-mucho-mas.jpg",
  "destacado": false
 },
 {
  "slug": "venezuela-carencias-y-oportunidades",
  "titulo": "Venezuela, llena de carencias y oportunidades para emprender",
  "resumen": "Los espacios vacíos que deja una crisis también son nichos de mercado. Así veía las carencias de Venezuela como oportunidades para emprender con éxito.",
  "categoria": "Economía",
  "fecha": "2019-07-24",
  "minutos": 2,
  "imagen": "/blog/img/venezuela-carencias-y-oportunidades.jpg",
  "destacado": false
 },
 {
  "slug": "emprender-en-tiempos-de-crisis",
  "titulo": "Emprender en tiempos de crisis: lo que necesita un empresario hoy",
  "resumen": "Emprender por necesidad no basta: de cada 10 negocios, solo 2 llegan a los 10 años. Esto es lo que debe tener un empresario para avanzar con éxito.",
  "categoria": "Emprendimiento",
  "fecha": "2019-06-17",
  "minutos": 2,
  "imagen": "/blog/img/emprender-en-tiempos-de-crisis.jpg",
  "destacado": false
 },
 {
  "slug": "tu-valor-comercial-es-tu-mayor-activo",
  "titulo": "Tu valor comercial es tu mayor activo: cómo construirlo en el mercado",
  "resumen": "El activo más importante que tienes eres tú. Así se construye un valor comercial fuerte: generar valor, crear confianza y unir modelo de negocio con marca.",
  "categoria": "Emprendimiento",
  "fecha": "2019-06-02",
  "minutos": 3,
  "imagen": "/blog/img/tu-valor-comercial-es-tu-mayor-activo.jpg",
  "destacado": false
 },
 {
  "slug": "aprender-la-leccion-de-la-crisis",
  "titulo": "La crisis pasará si y solo si aprendemos la lección como sociedad",
  "resumen": "O aprendemos la lección o estamos condenados a repetirla. Lo que los países que superaron sus crisis nos enseñan sobre educación, integridad y justicia.",
  "categoria": "Mentalidad",
  "fecha": "2018-08-15",
  "minutos": 3,
  "imagen": "/blog/img/aprender-la-leccion-de-la-crisis.jpg",
  "destacado": false
 },
 {
  "slug": "antes-si-se-podia-es-falso",
  "titulo": "«Antes sí se podía, ahora no»: por qué esa creencia es falsa",
  "resumen": "Muchos creen que para sus padres era más fácil prosperar. Es falso: nunca hubo tantas herramientas ni oportunidades para generar dinero como hoy.",
  "categoria": "Mentalidad",
  "fecha": "2018-07-24",
  "minutos": 2,
  "imagen": "/blog/img/antes-si-se-podia-es-falso.jpg",
  "destacado": false
 },
 {
  "slug": "flor-de-la-abundancia-estafa",
  "titulo": "Flor de la abundancia: la estafa disfrazada de oportunidad de negocio",
  "resumen": "En tiempos de crisis abundan las estafas que prometen dinero fácil y rápido. La única defensa real es la educación financiera. Así puedes reconocerlas.",
  "categoria": "Finanzas personales",
  "fecha": "2018-07-16",
  "minutos": 3,
  "imagen": "/blog/img/flor-de-la-abundancia-estafa.jpg",
  "destacado": false
 },
 {
  "slug": "solo-la-educacion-nos-hara-libres",
  "titulo": "Solo la educación nos hará libres: la base para transformar un país",
  "resumen": "Ninguna propuesta de país funciona sin una educación que nos enseñe a pensar y a convivir. Por qué la educación transformadora es la base de todo cambio.",
  "categoria": "Mentalidad",
  "fecha": "2018-07-09",
  "minutos": 3,
  "imagen": "/blog/img/solo-la-educacion-nos-hara-libres.jpg",
  "destacado": false
 },
 {
  "slug": "reglas-del-juego-del-dinero",
  "titulo": "Enfócate en las reglas del juego del dinero, no en los jugadores",
  "resumen": "Si te enfocas en los jugadores perderás; si te enfocas en las reglas ganarás. La educación financiera es lo que te permite nadar entre tiburones.",
  "categoria": "Mentalidad",
  "fecha": "2018-05-22",
  "minutos": 3,
  "imagen": "/blog/img/reglas-del-juego-del-dinero.jpg",
  "destacado": false
 },
 {
  "slug": "trabajar-por-dinero-o-crear-riqueza",
  "titulo": "O trabajas por dinero, o trabajas para crear riqueza: la diferencia",
  "resumen": "Trabajar por dinero no es lo mismo que crear riqueza. Estos cuatro principios te ayudan a dar el salto: servir, construir un activo, planificar y tener fe.",
  "categoria": "Mentalidad",
  "fecha": "2018-05-07",
  "minutos": 2,
  "imagen": "/blog/img/trabajar-por-dinero-o-crear-riqueza.jpg",
  "destacado": false
 },
 {
  "slug": "presupuesto-familiar-punto-de-partida",
  "titulo": "Presupuesto familiar: nadie sabe hacia dónde va si no sabe dónde está",
  "resumen": "El presupuesto familiar es tu punto de partida: te muestra dónde estás, te ayuda a manejar deudas y a crear excedentes. Así puedes empezar hoy.",
  "categoria": "Finanzas personales",
  "fecha": "2018-04-24",
  "minutos": 2,
  "imagen": "/blog/img/presupuesto-familiar-punto-de-partida.jpg",
  "destacado": false
 },
 {
  "slug": "balance-familiar",
  "titulo": "Balance familiar: la herramienta para medir la salud de tus finanzas",
  "resumen": "El balance familiar muestra si tus finanzas están sanas. Aprende a distinguir activos de pasivos como lo hacen los ricos y a planificar tu vida financiera.",
  "categoria": "Finanzas personales",
  "fecha": "2018-04-19",
  "minutos": 2,
  "imagen": "/blog/img/balance-familiar.jpg",
  "destacado": false
 },
 {
  "slug": "deuda-positiva-y-deuda-negativa",
  "titulo": "Caras vemos, deudas no sabemos: deuda positiva vs. deuda negativa",
  "resumen": "¿Endeudarse o no? La pregunta correcta es qué compras con el dinero prestado. Conoce la diferencia entre deuda positiva y negativa antes de pedir un crédito.",
  "categoria": "Finanzas personales",
  "fecha": "2018-04-19",
  "minutos": 2,
  "imagen": "/blog/img/deuda-positiva-y-deuda-negativa.jpg",
  "destacado": false
 },
 {
  "slug": "secretos-de-una-mente-millonaria",
  "titulo": "Secretos de una mente millonaria: 5 principios para crear riqueza",
  "resumen": "El dinero por sí solo no te hace millonario. Estos principios de una mente millonaria te ayudan a construir riqueza: pasión, ser-hacer-tener, proceso y tiempo.",
  "categoria": "Mentalidad",
  "fecha": "2018-04-19",
  "minutos": 2,
  "imagen": "/blog/img/secretos-de-una-mente-millonaria.jpg",
  "destacado": false
 },
 {
  "slug": "dinero-facil-no-es-rentable",
  "titulo": "¿Ser chanchullero es rentable? Por qué el dinero fácil empobrece",
  "resumen": "Vivir de chanchullo en chanchullo parece rentable, pero te deja ahogado financieramente. Los problemas de dinero se resuelven con educación financiera.",
  "categoria": "Emprendimiento",
  "fecha": "2018-03-13",
  "minutos": 2,
  "imagen": "/blog/img/dinero-facil-no-es-rentable.jpg",
  "destacado": false
 },
 {
  "slug": "riqueza-detras-de-un-cafe",
  "titulo": "La riqueza o la pobreza puede estar detrás de un simple café",
  "resumen": "Un pequeño hábito diario, como dos cafés, puede cambiar tus finanzas a largo plazo. Así se combinan el cambio de hábitos, la inversión y el interés compuesto.",
  "categoria": "Finanzas personales",
  "fecha": "2018-02-26",
  "minutos": 3,
  "imagen": "/blog/img/riqueza-detras-de-un-cafe.jpg",
  "destacado": false
 },
 {
  "slug": "la-tartamudez-mi-mayor-bendicion",
  "titulo": "La tartamudez, mi mayor bendición: vivir tu pasión pese a tus límites",
  "resumen": "Durante años la tartamudez me causó miedo y vergüenza. Así aprendí a enfrentarla y a convertir mi mayor limitación en el motor para vivir mi pasión.",
  "categoria": "Mentalidad",
  "fecha": "2018-02-12",
  "minutos": 4,
  "imagen": "/blog/img/la-tartamudez-mi-mayor-bendicion.jpg",
  "destacado": false
 },
 {
  "slug": "todo-lo-que-sube-tiene-que-bajar",
  "titulo": "Todo lo que sube tiene que bajar: cómo invertir cuando cae la bolsa",
  "resumen": "Cuando Wall Street cae, ¿quién pierde? El éxito en bolsa depende de la información. Tres áreas que todo inversionista debe dominar antes de poner su dinero.",
  "categoria": "Bolsa de Nueva York",
  "fecha": "2018-02-05",
  "minutos": 3,
  "imagen": "/blog/img/todo-lo-que-sube-tiene-que-bajar.jpg",
  "destacado": false
 },
 {
  "slug": "el-dinero-compra-la-felicidad",
  "titulo": "¿El dinero compra la felicidad? Lo que dice un estudio de Harvard",
  "resumen": "Un estudio de Harvard sugiere que pagar por tener más tiempo libre aumenta la satisfacción con la vida. El dinero sí puede ayudarte a ser más feliz.",
  "categoria": "Finanzas personales",
  "fecha": "2018-01-29",
  "minutos": 2,
  "imagen": "/blog/img/el-dinero-compra-la-felicidad.jpg",
  "destacado": false
 },
 {
  "slug": "como-empezar-a-invertir",
  "titulo": "Todos podemos generar riqueza: 4 consejos para empezar a invertir",
  "resumen": "Invertir ya no es solo para ricos: vivimos la democratización de las inversiones. Estos son cuatro consejos para dar tus primeros pasos como inversionista.",
  "categoria": "Primeros pasos",
  "fecha": "2018-01-22",
  "minutos": 3,
  "imagen": "/blog/img/como-empezar-a-invertir.jpg",
  "destacado": false
 },
 {
  "slug": "la-crisis-no-es-economica-es-educativa",
  "titulo": "La crisis no es económica, es educativa: por qué educarte en finanzas",
  "resumen": "Los problemas de dinero no se resuelven con más dinero, sino con educación financiera. Por qué la verdadera crisis es educativa y cómo prepararte para ella.",
  "categoria": "Finanzas personales",
  "fecha": "2018-01-07",
  "minutos": 3,
  "imagen": "/blog/img/la-crisis-no-es-economica-es-educativa.jpg",
  "destacado": false
 },
 {
  "slug": "metas-financieras-como-lograrlas",
  "titulo": "Metas financieras: 5 pasos para planificar y lograr tus objetivos",
  "resumen": "Lo que no se planifica no se logra. Estos 5 pasos te ayudan a cumplir tus metas financieras: define tu meta, controla tus gastos, revisa, recorta e invierte.",
  "categoria": "Finanzas personales",
  "fecha": "2017-12-18",
  "minutos": 2,
  "imagen": "/blog/img/metas-financieras-como-lograrlas.jpg",
  "destacado": false
 },
 {
  "slug": "finanzas-en-hiperinflacion",
  "titulo": "Consejos financieros extremos para sobrevivir a la hiperinflación",
  "resumen": "Cinco consejos que di a finales de 2017 para enfrentar la hiperinflación en Venezuela: dolarizar, no pagar por adelantado, manejar deuda y diversificar.",
  "categoria": "Economía",
  "fecha": "2017-12-11",
  "minutos": 3,
  "imagen": "/blog/img/finanzas-en-hiperinflacion.jpg",
  "destacado": false
 },
 {
  "slug": "oportunidades-se-ven-con-la-mente",
  "titulo": "Las oportunidades no se ven con los ojos, se ven con una mente educada",
  "resumen": "Las oportunidades casi nunca llegan como un diamante pulido, sino como un carbón por transformar. Solo una mente educada financieramente sabe verlas.",
  "categoria": "Mentalidad",
  "fecha": "2017-11-27",
  "minutos": 3,
  "imagen": "/blog/img/oportunidades-se-ven-con-la-mente.jpg",
  "destacado": false
 },
 {
  "slug": "habito-de-la-lectura",
  "titulo": "El hábito de la lectura: por qué es vital para una sociedad próspera",
  "resumen": "Una persona que no lee no tiene ventaja sobre quien no sabe leer. Por qué la lectura es el hábito de éxito más importante para una persona y para un país.",
  "categoria": "Mentalidad",
  "fecha": "2017-11-06",
  "minutos": 2,
  "imagen": "/blog/img/habito-de-la-lectura.jpg",
  "destacado": false
 },
 {
  "slug": "no-es-la-falta-de-dinero-es-la-falta-de-un-sueno",
  "titulo": "No es la falta de dinero, es la falta de un sueño: cómo salir adelante",
  "resumen": "La falta de dinero es pasajera; la falta de un sueño es lo que nos lleva al fracaso. Por qué un sueño claro es el combustible para salir de la pobreza.",
  "categoria": "Mentalidad",
  "fecha": "2017-10-30",
  "minutos": 3,
  "imagen": "/blog/img/no-es-la-falta-de-dinero-es-la-falta-de-un-sueno.jpg",
  "destacado": false
 },
 {
  "slug": "dime-de-que-presumes-cuanto-debes",
  "titulo": "Dime de qué presumes y te diré cuánto debes: la trampa del estatus",
  "resumen": "Vivir de apariencias y comprar lujos que no puedes pagar te aleja de la riqueza. Así funciona la trampa del estatus y cómo construir cimientos sólidos.",
  "categoria": "Finanzas personales",
  "fecha": "2017-10-16",
  "minutos": 3,
  "imagen": "/blog/img/dime-de-que-presumes-cuanto-debes.jpg",
  "destacado": false
 },
 {
  "slug": "llenar-el-vaso-gratificacion-diferida",
  "titulo": "Aprende a llenar el vaso: el principio de vivir de lo que se desborda",
  "resumen": "Un principio financiero que cambió mi forma de ver el dinero: llena el vaso con disciplina y paciencia, y vive solo de lo que se desborda. Así se aplica.",
  "categoria": "Finanzas personales",
  "fecha": "2017-10-08",
  "minutos": 3,
  "imagen": "/blog/img/llenar-el-vaso-gratificacion-diferida.jpg",
  "destacado": false
 },
 {
  "slug": "habitos-financieros-que-llevan-a-la-quiebra",
  "titulo": "5 hábitos financieros que te pueden llevar a la quiebra: evítalos",
  "resumen": "No conocer tus gastos, no ahorrar el 10 % o comprar lo que no puedes pagar te mantiene quebrado. Estos son 5 errores financieros que debes evitar a toda costa.",
  "categoria": "Finanzas personales",
  "fecha": "2017-10-02",
  "minutos": 3,
  "imagen": "/blog/img/habitos-financieros-que-llevan-a-la-quiebra.jpg",
  "destacado": false
 },
 {
  "slug": "el-dinero-si-crece-en-los-arboles",
  "titulo": "El dinero sí crece en los árboles: la historia del fin del patrón oro",
  "resumen": "¿El dinero no crece en los árboles? Bretton Woods y el fin del patrón oro en 1971 explican por qué el dinero es papel y por qué debes construir activos.",
  "categoria": "Economía",
  "fecha": "2017-09-25",
  "minutos": 3,
  "imagen": "/blog/img/el-dinero-si-crece-en-los-arboles.jpg",
  "destacado": false
 },
 {
  "slug": "mercado-bursatil-al-alcance-de-todos",
  "titulo": "El mercado bursátil: un mundo financiero al alcance de cualquiera",
  "resumen": "Invertir en bolsa ya no es solo para ricos ni expertos: con una computadora, internet y educación financiera puedes acceder a los mercados del mundo.",
  "categoria": "Bolsa de Nueva York",
  "fecha": "2017-08-21",
  "minutos": 3,
  "imagen": "/blog/img/mercado-bursatil-al-alcance-de-todos.jpg",
  "destacado": false
 },
 {
  "slug": "control-emocional-en-tiempos-de-crisis",
  "titulo": "El control emocional es oro en tiempos de crisis: decide con cabeza",
  "resumen": "Las decisiones apresuradas y emocionales cavan un hoyo muy grande. Por qué el control emocional marca la diferencia en tus finanzas en plena crisis.",
  "categoria": "Mentalidad",
  "fecha": "2017-08-07",
  "minutos": 3,
  "imagen": "/blog/img/control-emocional-en-tiempos-de-crisis.jpg",
  "destacado": false
 },
 {
  "slug": "muchos-miedos-pocos-ingresos",
  "titulo": "Muchos miedos, pocos ingresos: cómo superar el miedo y ganar más",
  "resumen": "Tus resultados financieros son inversamente proporcionales a tus miedos. Cómo enfrentarlos con inteligencia emocional para que tus ingresos empiecen a crecer.",
  "categoria": "Mentalidad",
  "fecha": "2017-07-17",
  "minutos": 2,
  "imagen": "/blog/img/muchos-miedos-pocos-ingresos.jpg",
  "destacado": false
 },
 {
  "slug": "marca-personal-salir-de-la-crisis",
  "titulo": "Cómo salir de la crisis financiera si eres profesional independiente",
  "resumen": "Si eres profesional independiente y no te das a conocer, tendrás problemas financieros. La salida está en tu marca personal y en saber venderte.",
  "categoria": "Emprendimiento",
  "fecha": "2017-07-10",
  "minutos": 3,
  "imagen": "/blog/img/marca-personal-salir-de-la-crisis.jpg",
  "destacado": false
 },
 {
  "slug": "mercadeo-en-redes-oportunidad-o-piramide",
  "titulo": "Mercadeo en redes: ¿oportunidad de negocio o pirámide? 7 claves",
  "resumen": "¿El mercadeo en redes es una oportunidad real o una pirámide? Desde mi experiencia en la industria, te comparto siete claves para evaluar una empresa.",
  "categoria": "Emprendimiento",
  "fecha": "2017-07-03",
  "minutos": 3,
  "imagen": "/blog/img/mercadeo-en-redes-oportunidad-o-piramide.jpg",
  "destacado": false
 },
 {
  "slug": "dime-con-quien-andas-entorno-y-dinero",
  "titulo": "Dime con quién andas: cómo tu entorno define tus finanzas",
  "resumen": "Tus resultados financieros dependen de los libros que lees y de las personas con las que andas. Cómo elegir tu entorno y por qué buscar un mentor.",
  "categoria": "Mentalidad",
  "fecha": "2017-06-27",
  "minutos": 3,
  "imagen": "/blog/img/dime-con-quien-andas-entorno-y-dinero.jpg",
  "destacado": false
 },
 {
  "slug": "la-pobreza-es-una-decision",
  "titulo": "La pobreza no es una condición, es una decisión que puedes cambiar",
  "resumen": "Tu capacidad para generar riqueza no depende del entorno, sino de tu relación con el dinero. Por qué la pobreza es una decisión y cómo empezar a cambiarla.",
  "categoria": "Mentalidad",
  "fecha": "2017-06-19",
  "minutos": 3,
  "imagen": "/blog/img/la-pobreza-es-una-decision.jpg",
  "destacado": false
 },
 {
  "slug": "educacion-financiera-para-tus-hijos",
  "titulo": "Educación financiera para tus hijos: 5 consejos para enseñarles",
  "resumen": "La relación con el dinero se aprende en casa. Cinco recomendaciones prácticas para enseñarles educación financiera a tus hijos desde pequeños.",
  "categoria": "Finanzas personales",
  "fecha": "2017-06-12",
  "minutos": 2,
  "imagen": "/blog/img/educacion-financiera-para-tus-hijos.jpg",
  "destacado": false
 },
 {
  "slug": "bitcoin-oro-digital",
  "titulo": "¿Bitcoin es el oro digital? Lo que debes saber antes de invertir",
  "resumen": "Qué es Bitcoin, por qué nació tras la crisis de 2008 y qué tener en cuenta antes de invertir: la diferencia entre precio y valor y el riesgo de estafas.",
  "categoria": "Economía",
  "fecha": "2017-06-04",
  "minutos": 3,
  "imagen": "/blog/img/bitcoin-oro-digital.jpg",
  "destacado": false
 },
 {
  "slug": "dinero-activos-y-apalancamiento",
  "titulo": "Dinero, activos y apalancamiento: los 3 pilares de tus finanzas",
  "resumen": "Los problemas de dinero no se resuelven con más dinero. Entiende el dinero, los activos y el apalancamiento, los tres pilares para crear riqueza.",
  "categoria": "Finanzas personales",
  "fecha": "2017-05-29",
  "minutos": 2,
  "imagen": "/blog/img/dinero-activos-y-apalancamiento.jpg",
  "destacado": false
 },
 {
  "slug": "ojos-en-el-cielo-pies-en-la-tierra",
  "titulo": "Emprender con los ojos en el cielo, pero con los pies en la tierra",
  "resumen": "Soñar no basta para emprender: el éxito exige equilibrio entre pasión y pragmatismo, con planificación financiera, sistema y metas medibles.",
  "categoria": "Emprendimiento",
  "fecha": "2017-04-02",
  "minutos": 2,
  "imagen": "/blog/img/ojos-en-el-cielo-pies-en-la-tierra.jpg",
  "destacado": false
 },
 {
  "slug": "como-progresa-un-pais",
  "titulo": "¿Cómo progresa un país? 3 hábitos que empiezan en cada persona",
  "resumen": "Gran parte de nuestra falta de resultados no viene de afuera, sino de adentro. Tres hábitos personales que transforman a un país desde cada individuo.",
  "categoria": "Mentalidad",
  "fecha": "2017-03-19",
  "minutos": 3,
  "imagen": "/blog/img/como-progresa-un-pais.jpg",
  "destacado": false
 },
 {
  "slug": "negocios-son-negocios-nada-personal",
  "titulo": "Negocios son negocios, no es nada personal: emociones y emprendimiento",
  "resumen": "Muchos no emprenden por miedo a la carga emocional. Así desarrollas la inteligencia emocional para separar lo personal de las decisiones de tu negocio.",
  "categoria": "Emprendimiento",
  "fecha": "2017-03-12",
  "minutos": 2,
  "imagen": "/blog/img/negocios-son-negocios-nada-personal.jpg",
  "destacado": false
 },
 {
  "slug": "gastos-variables-cancer-financiero",
  "titulo": "Gastos variables: el cáncer financiero que no ves en tu presupuesto",
  "resumen": "¿A dónde se fue tu dinero? Los gastos variables que no controlas pueden consumir gran parte de tus ingresos. Este ejercicio de 30 días te mostrará la verdad.",
  "categoria": "Finanzas personales",
  "fecha": "2017-02-27",
  "minutos": 2,
  "imagen": "/blog/img/gastos-variables-cancer-financiero.jpg",
  "destacado": false
 },
 {
  "slug": "aparentar-lo-que-no-eres-quiebra",
  "titulo": "Aparentar lo que no eres te llevará a la quiebra: cómo evitarlo",
  "resumen": "Mantener un estilo de vida que no puedes pagar te aleja de la riqueza. Tres consejos para sincerar tus finanzas y crear activos que no dependan de ti.",
  "categoria": "Finanzas personales",
  "fecha": "2017-02-19",
  "minutos": 3,
  "imagen": "/blog/img/aparentar-lo-que-no-eres-quiebra.jpg",
  "destacado": false
 },
 {
  "slug": "activos-como-el-bambu-chino",
  "titulo": "Los activos son como el bambú chino: paciencia para crear riqueza",
  "resumen": "Crear un activo es como sembrar bambú chino: durante años no ves nada, pero las raíces crecen. Así se pasa de trabajar por dinero a que trabaje por ti.",
  "categoria": "Emprendimiento",
  "fecha": "2017-02-05",
  "minutos": 2,
  "imagen": "/blog/img/activos-como-el-bambu-chino.jpg",
  "destacado": false
 },
 {
  "slug": "juventud-emprendedora-leccion",
  "titulo": "La juventud emprendedora nos da una lección sobre la nueva economía",
  "resumen": "Las reglas del dinero cambiaron. Una generación de jóvenes que rompe el molde demuestra que el resultado financiero depende de cada uno. Esta es su lección.",
  "categoria": "Emprendimiento",
  "fecha": "2017-01-29",
  "minutos": 3,
  "imagen": "/blog/img/juventud-emprendedora-leccion.jpg",
  "destacado": false
 },
 {
  "slug": "el-talento-no-es-suficiente",
  "titulo": "El talento te abre las puertas, pero no te mantiene adentro",
  "resumen": "Todos tenemos un talento, pero no basta para tener éxito. El miedo, el conformismo y la falta de disciplina lo frenan. Así se convierte en un éxito duradero.",
  "categoria": "Mentalidad",
  "fecha": "2017-01-01",
  "minutos": 2,
  "imagen": "/blog/img/el-talento-no-es-suficiente.jpg",
  "destacado": false
 },
 {
  "slug": "planificacion-financiera-de-fin-de-ano",
  "titulo": "No hay viento favorable sin rumbo: planifica tus finanzas del año",
  "resumen": "Diciembre es para compartir, no para endeudarte todo el año. Cómo controlar tus gastos y planificar objetivos, metas y un plan financiero para el año nuevo.",
  "categoria": "Finanzas personales",
  "fecha": "2016-12-25",
  "minutos": 2,
  "imagen": "/blog/img/planificacion-financiera-de-fin-de-ano.jpg",
  "destacado": false
 },
 {
  "slug": "mujer-financieramente-independiente",
  "titulo": "Una mujer financieramente independiente: por qué y cómo lograrlo",
  "resumen": "La independencia financiera le da a la mujer la libertad de decidir sin presiones. Por qué es tan importante y cómo dar el primer paso para generar ingresos.",
  "categoria": "Finanzas personales",
  "fecha": "2016-12-18",
  "minutos": 2,
  "imagen": "/blog/img/mujer-financieramente-independiente.jpg",
  "destacado": false
 },
 {
  "slug": "alimentar-tu-mente-llenara-tu-bolsillo",
  "titulo": "Alimentar tu mente llenará tu bolsillo: 4 consejos para tu riqueza",
  "resumen": "Trabajar solo por dinero te deja en la rueda del ratón. Cuatro consejos para alimentar tu mente con la información correcta y empezar a construir riqueza.",
  "categoria": "Mentalidad",
  "fecha": "2016-12-11",
  "minutos": 2,
  "imagen": "/blog/img/alimentar-tu-mente-llenara-tu-bolsillo.jpg",
  "destacado": false
 },
 {
  "slug": "ganas-dinero-por-lo-que-vendes",
  "titulo": "Ganas dinero por lo que vendes, no por lo que sabes: 3 claves",
  "resumen": "El conocimiento vale poco si no sabes venderlo. Tres recomendaciones para desarrollar tu inteligencia comercial: análisis FODA, imagen propia y comunicación.",
  "categoria": "Emprendimiento",
  "fecha": "2016-12-04",
  "minutos": 2,
  "imagen": "/blog/img/ganas-dinero-por-lo-que-vendes.jpg",
  "destacado": false
 },
 {
  "slug": "dinero-en-pareja",
  "titulo": "El dinero en pareja: 4 claves para convertirlo en apalancamiento",
  "resumen": "El dinero es una de las principales causas de conflicto en pareja. Cuatro claves para hablar de finanzas, fijar metas comunes y trabajar en equipo.",
  "categoria": "Finanzas personales",
  "fecha": "2016-11-27",
  "minutos": 2,
  "imagen": "/blog/img/dinero-en-pareja.jpg",
  "destacado": false
 }
];

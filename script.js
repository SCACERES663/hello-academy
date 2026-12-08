/**
 * Hello Academy - Inglés | La Falda, Córdoba
 * WhatsApp personalizado (+54 351 511-4131), mini-juego de sonidos, galería polaroid y blog
 */

const WA_PHONE = '5493515114131';

function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
         window.innerWidth <= 768;
}

function openWhatsAppWithMessage(message) {
  const encoded = encodeURIComponent(message);
  if (isMobileDevice()) {
    window.location.href = `https://wa.me/${WA_PHONE}?text=${encoded}`;
  } else {
    window.open(`https://web.whatsapp.com/send?phone=${WA_PHONE}&text=${encoded}`, '_blank', 'noopener,noreferrer');
  }
}

const BLOG_POSTS = [
  {
    "title": "Building Early English Vocabulary Through Animals and Sounds",
    "date": "2026-08-10",
    "url": "https://helloenglishs.blogspot.com/2026/08/building-early-english-vocabulary.html",
    "excerpt": "Why simple words, repetition and playful experiences matter in the early years When children begin learning a new language, vocabulary is one of the first building blocks they need. Before children can form sentences, re",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-bklgPbt10lDKu7EALosGcTWYQBPLGKOeT6_66cDOiXryYv-DwM7QXTBFJebO8Kmt_1sOZVawRAXct8pi7FmW6woE0bTNLhqEWs2FXT3qKCjUvt-rjrrKcn7hMyNyuGF33YHeuCGdYRUKiHNjkmQRnzZIbP0bj14GpbzDzgo8s-jF-QMXrApxSRkS5Lk/s640/WhatsApp%20Image%202026-03-20%20at%2012.54.35(1).jpeg",
    "cat": "vocabulario"
  },
  {
    "title": "El poder del juego en el aprendizaje del inglés",
    "date": "2025-11-04",
    "url": "https://helloenglishs.blogspot.com/2025/10/que-es-una-forest-school-y-por-que-se.html",
    "excerpt": "Aprender un nuevo idioma puede ser un desafío para los niños, pero también puede convertirse en una aventura emocionante si se hace de manera lúdica. En Hello Academy , creemos que el juego no es solo un momento de diver",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAT1CBbb0qLgQ9uaJa54usNoJkQZgmjwJsYhQ8Lgn3GhcjPiZ9n78jyTs1GMapQWTA8dNASZ1X9gSfXKw2iZSfWUHbfDFk3LBK0yMP1FGZAxtyqj53RHqg4ztlGGIqCb0-bCo9BGlr7M0Myhl_C8KeUkblWUQyM2bZpv1kEzasyyMiNDLOzg13tOhIfDs/s640/WhatsApp%20Image%202025-11-04%20at%2009.21.14.jpeg",
    "cat": "juego"
  },
  {
    "title": "Contextos para aprender inglés: ¿Cómo aprenden los niños cuando el inglés no es el idioma que los rodea?",
    "date": "2025-10-16",
    "url": "https://helloenglishs.blogspot.com/2025/10/contextos-para-aprender-ingles-como.html",
    "excerpt": "A menudo me preguntan cómo es posible que los niños aprendan inglés si no lo escuchan en su casa, en la calle o en la televisión. ¿De verdad pueden aprender un idioma que no forma parte de su entorno diario? La respuesta",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiGPcm6HYop1lhKov5mRqGosQ0mvTLXgI9oRj-9R-FPyfcpVBN2x0LKzeKunAwRp5Gu4F_lZg6KdQipkd2HUuqLaFKe_MoPcXlRaH5vYWl-q2YNPKb2R7aNdyhENLUQTGzBd98fiqZ4Mry2lSWRd6hVzduKa5nERztjExOU0Zjula47ccu8j-qooB-oIEY/s640/WhatsApp%20Image%202025-10-01%20at%2010.29.35.jpeg",
    "cat": "juego"
  },
  {
    "title": "Aprender inglés con niños: Inspiraciones de Jayne Moon y la mirada de Hello Academy",
    "date": "2025-09-26",
    "url": "https://helloenglishs.blogspot.com/2025/09/aprender-ingles-con-ninos-inspiraciones.html",
    "excerpt": "En el mundo de la enseñanza del inglés a niños, uno de los textos más influyentes es Children Learning English de Jayne Moon (1992). Este libro ha inspirado a generaciones de docentes al mostrar que los más pequeños no a",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiTRrgBI84STXyhIZaE7znxlCFyzgmHmIMHXoAJ_RuCFxWbe9NLb2cMyb4cFwfVX-Qr9tYh0RFmLHbNjTP1LIKjmKi9DrGm7Ob_Vc5CY2mFfBIyybqM9lLTZKDK0MUUah7KlbZNVjq3pmw3ErdToSEqcGfxXmgR4tLvIwXX5YWI-19KNgeV2mkfwOwPw8s/s640/En%20Hello%20Academy.jpg",
    "cat": "pedagogia"
  },
  {
    "title": "Arriba en el jardín, abajo en la tierra: crecer en inglés como un jardín",
    "date": "2025-09-24",
    "url": "https://helloenglishs.blogspot.com/2025/09/arriba-en-el-jardin-abajo-en-la-tierra.html",
    "excerpt": "En Hello Academy creemos que los cuentos son semillas que germinan en la mente de los niños. Al leer historias como Up in the Garden, Down in the Dirt por Kate Messner, los pequeños descubren mundos visibles —el jardín, ",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0Ap6ZtzUa8T8zJPB7T8UDi4M9SKpr9ihghMb5rkOn1-NWrH8j_cN_cZdct6w1z_k51K-SePUaKzKxCiax9B5b6NNj5geeV0ISfrKjdRpQlU5X-l7NK5-RB7c9dXMf-sztbq8_3YASN5NG0DhsLCQWPlBq1W2gprG5o5CRPDUTrN-NvD0WKCsNseF0Fjw/s640/WhatsApp%20Image%202025-09-24%20at%2013.45.00.jpeg",
    "cat": "pedagogia"
  },
  {
    "title": "The Power of Phonics: 4 Key Steps in a Child’s Reading Journe",
    "date": "2025-06-06",
    "url": "https://helloenglishs.blogspot.com/2025/06/the-power-of-phonics-4-key-steps-in.html",
    "excerpt": "As educators and parents, we all want to help children become confident readers. But how does that process begin? One of the most essential tools in early literacy is phonics — the method of teaching children the relatio",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj__Xdt1HFSXnSrXjpduFFoa6bS-OMAiopxjY8b7XIT7dF_bbJCYL2WUiijh8btgdiGhA6AefmoatTyPGG1fkj5zbdG660g_OPgQJCPvFoFV1pNj440KIEdfemw9FfiYrGXPl4HO4N-1N72xKGVRTGahWsSJGoRxYC0aYwFVDz4NAC6VGsjgBx6gbJU73Q/s640/Historia%20de%20Instagram%20proceso%20creativodibujos%20doodle%20azul.png",
    "cat": "vocabulario"
  },
  {
    "title": "Aprender jugando: Descubriendo las formas con LEGO en Hello Academy",
    "date": "2025-06-03",
    "url": "https://helloenglishs.blogspot.com/2025/06/aprender-jugando-descubriendo-las.html",
    "excerpt": "En Hello Academy creemos que los niños aprenden mejor cuando están en movimiento, curiosos y comprometidos con lo que hacen. Por eso, decidimos llevar un concepto que puede parecer abstracto para los más pequeños —las fo",
    "img": "",
    "cat": "juego"
  },
  {
    "title": "It’s Never Too Late: 7 Friendly Tips for Learning English as an Adult",
    "date": "2025-05-23",
    "url": "https://helloenglishs.blogspot.com/2025/05/its-never-too-late-7-friendly-tips-for.html",
    "excerpt": "Hello, wonderful learners! If you're reading this, chances are you're an adult bravely stepping into the world of English learning. First of all— yay you! 🎉 It takes courage to start something new, and I’m here to remind",
    "img": "",
    "cat": "adultos"
  },
  {
    "title": "The Power of Play: Learning English by Doing//El poder del juego: aprender inglés haciendo",
    "date": "2025-05-07",
    "url": "https://helloenglishs.blogspot.com/2025/05/the-power-of-play-learning-english-by.html",
    "excerpt": "At Hello Academy, I believe the best way to learn a language is to live it—and for children, that means learning through play. In my recent activity, students built a house together. It may look like just a fun game, but",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjobZP4YNOHH6rpkhuwPdt0vIgRAZJOTS9-ClrcQTEldPHv0FenK4eUVKp8stdSb4Y_trF5nTlvgmsc6BKe2syUlp0W7Cm2NtAKhKyhvJFTBECvHt2PfhxVJQTwH2WJmw3CXAmyTu6rpO_WZIGhQEUearnEA-g8x3XN3N1SJ1JCDkfTGg8B2iz6hzGHFI8/s640/WhatsApp%20Image%202025-05-06%20at%2016.17.50.jpeg",
    "cat": "juego"
  },
  {
    "title": "¿Qué tienen en común la enseñanza del Inglés y las hermanas Cossettini?",
    "date": "2025-04-07",
    "url": "https://helloenglishs.blogspot.com/2025/04/que-tienen-en-comun-la-ensenanza-del.html",
    "excerpt": "Cuando pensamos en enseñar inglés, muchas veces lo asociamos con listas de vocabulario, estructuras gramaticales y repeticiones. Pero quienes nos dedicamos a la educación desde un lugar más humano y creativo sabemos que ",
    "img": "",
    "cat": "vocabulario"
  },
  {
    "title": "La importancia de la planificación conjunta en la enseñanza del inglés en primaria",
    "date": "2025-03-19",
    "url": "https://helloenglishs.blogspot.com/2025/03/la-importancia-de-la-planificacion.html",
    "excerpt": "La enseñanza del inglés en la educación primaria es un proceso que requiere no solo creatividad y dinamismo, sino también una planificación estructurada que garantice un aprendizaje significativo para los estudiantes. En",
    "img": "",
    "cat": "pedagogia"
  },
  {
    "title": "Top 5 ESL Activities Kids Love",
    "date": "2024-12-06",
    "url": "https://helloenglishs.blogspot.com/2024/12/top-5-esl-activities-kids-love.html",
    "excerpt": "Teaching English as a Second Language (ESL) to children can be both fun and effective when you incorporate engaging activities. Here are five tried-and-true activities that kids adore and that help them learn naturally: ",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijXsdOHVkQgLddtcYsMbtOjZQPUxFHs__eieU64AX48vRud1aGu0vGMpp3NPu0el2XWLb1Cjuog6O8aupL-pJq1kKW3LwwBVWMZeUo6Cro8M4nzHgxlZR3890pApipu7pu7ovKzHgfDiT5h0zHQueA7zBAMLi3oJ67Pk27hD5yjxO8lmlJwtO8DWvSyls/s640/Top%205%20ESL%20Activities%20Kids%20Love(1).png",
    "cat": "juego"
  },
  {
    "title": "Step by Step, Day by Day: El Método Semilla de Hello Academy",
    "date": "2024-12-06",
    "url": "https://helloenglishs.blogspot.com/2024/12/step-by-step-day-by-day-el-metodo.html",
    "excerpt": "En Hello Academy , creemos que el aprendizaje debe ser un viaje lleno de descubrimiento, creatividad y conexión. Con nuestro Método Semilla , diseñamos un enfoque único para enseñar inglés que se basa en la idea de que e",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgtW2ZQEY8P3bjB0-dyDflBMBy7r3jcxjkrDLNguDHD3W4fHUjR5J0c-8hjevRs64bjKj1xEfuc8oFP6vT2KsceT-TwVvG88dS8mt5EwlLAGJRwJnz45Ujqqt9e6fumI6rh1qRKhfwv7VEdJjLo91YS2mNqaBtr5MqtoTWD8C-nXuaCmSKRftGvIrcwY5s/s640/WhatsApp%20Image%202024-12-06%20at%2011.10.14.jpeg",
    "cat": "pedagogia"
  },
  {
    "title": "Aprender Haciendo con Materiales Abiertos: Explorando el Mundo a Través de la Curiosidad",
    "date": "2024-11-13",
    "url": "https://helloenglishs.blogspot.com/2024/11/aprender-haciendo-con-materiales.html",
    "excerpt": "En el mundo de la enseñanza de inglés como segunda lengua (ESL), siempre estoy buscando nuevas maneras de hacer que el aprendizaje sea emocionante y significativo para mis estudiantes. Una de las metodologías que más dis",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikbk59Tn5eidgakPPopIhyLvnNyRP6JvoU2tNREcbFh5iB07iLaQVcm-fDFClRyl0E6Bk4StT3iF-sW_HtR3g9ii4GhQO5aCKEeaePAkGI4NcWfyWwCXESSJlmVjDfhv3FhTU6YeLFIhhuIanwrQPr4ezDegP4apgXqnnkfUuc0LFDPYDQle8DBS755a8/s640/WhatsApp%20Image%202024-11-08%20at%2017.30.38.jpeg",
    "cat": "juego"
  },
  {
    "title": "Domina el Tiempo: Guia Facil de los Tiempos Verbales en Ingles",
    "date": "2024-11-06",
    "url": "https://helloenglishs.blogspot.com/2024/11/domina-el-tiempo-guia-facil-de-los.html",
    "excerpt": "https://www.canva.com/design/DAGVsmRfvcA/U8sv__Vww4vP-2kwuKSWnw/view? utm_content=DAGVsmRfvcA&utm_campaign=designshare&utm_medium=link&utm_source=editor",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi43LvfOy9p2VoDibI98db1dIRGbLYEtPNoOPtSdju6S0YEAkUs5lSRuMGF0lB3RQGX0hSULRDP7nAgxb-_Fu9_DDi8G7z2ba67YOlqGkRicBuECXPpcCVq0JEbiOaRRQ8E5EEJ7TyLaLIU5WuXoQjv9RBHf8ezS9NOmEsSt79pLxHqU2yA-vQDEp5HoJ8/s640/Screenshot%202024-11-06%20at%2014-37-05%20English%20Tenses%20Se%C3%B1o%20Hello.png",
    "cat": "recursos"
  },
  {
    "title": "Las Palabras como Bloques de Construcción del Idioma en Niños: Aprender a través del Juego y el Arte",
    "date": "2024-11-05",
    "url": "https://helloenglishs.blogspot.com/2024/11/las-palabras-como-bloques-de.html",
    "excerpt": "El aprendizaje de un idioma es como construir una casa: se comienza desde los cimientos y se va añadiendo poco a poco. En este caso, las palabras son los bloques de construcción que los niños necesitan para construir su ",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj5iRjIpbYFltZ8Pyt2yuVbHh3_Ai4rBWd5gjRAp85WYcuwP68bKZBFZqj9lL1Ugn9yLDuaQF7ABq7knstlPPxVke14r40Vacsd8Q_lh8GHh-9SQHuc04BU61v5y-l9qVJlQevFKJc5fv7IXFr12071kSsFisl6A4WacW7sg12FUtvagmcEVEtrXIYqTEU/s640/WhatsApp%20Image%202024-11-05%20at%2018.30.07.jpeg",
    "cat": "vocabulario"
  },
  {
    "title": "Enseñar Conversación a Niños de 6 Años: \"The Farm\" y \"The Forest\"",
    "date": "2024-10-31",
    "url": "https://helloenglishs.blogspot.com/2024/10/ensenar-conversacion-ninos-de-6-anos.html",
    "excerpt": "Introducir la conversación en inglés para niños de 6 años puede ser una experiencia divertida y llena de aprendizaje cuando se utiliza el contexto adecuado. En Seño Hello, nos encanta usar temas como The Farm y The Fores",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMRyeGhDXygaj3JPTrurzaEUR5AjN6DUYH9ggTH5zGhssLGvxmlIBmqrF0MKlBVPYXAkT3PxAzuG-Gx_44EdULExlvgXdnYs_E13Nefv1T7W74BmHZ596cQUn09AZI1y8-5GR2tzLt-N2xBHeSF5Zrnmr5pxLNtUcxFtTM311LdMY5LBtt-jNpavdMdRc/s640/WhatsApp%20Image%202024-10-31%20at%2016.11.51(1).jpeg",
    "cat": "vocabulario"
  },
  {
    "title": "Involucrar a los Niños de ESL en el Proceso de Aprendizaje de un Nuevo Idioma: Un Camino al Éxito",
    "date": "2024-10-16",
    "url": "https://helloenglishs.blogspot.com/2024/10/involucrar-los-ninos-de-esl-en-el.html",
    "excerpt": "Cuando se enseña inglés como segundo idioma (ESL) a los más pequeños, una de las estrategias más efectivas es involucrarlos activamente en el proceso de aprendizaje. Los niños son naturalmente curiosos, y su capacidad pa",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAuZVPRQaPW-_dCtayf0cl5arLukMM2IFrzvjbfvteBMQwwefzu0t2MZPpCcd5ijysQlxXAjfsoo2L2c3H-Cw7sYqRtkiQlN-8XnlJirnzJWiam2MLAjpfnXGKiAsIy96RndpTtS2ci1Os8iwpGACD3kCLpLEAl08KoxPC_pu5aEjLPnE-ZeVK_0U-62I/s640/WhatsApp%20Image%202024-10-04%20at%2010.39.39.jpeg",
    "cat": "juego"
  },
  {
    "title": "¡Descarga Gratis! 📚✨ eBook \"What Sound does the Animal Make?\" para Niños ESL",
    "date": "2024-10-07",
    "url": "https://helloenglishs.blogspot.com/2024/10/descarga-gratis-ebook-what-sound-does.html",
    "excerpt": "¡Estoy emocionada de poder acercarles el eBook: \"What Sound does the Animal Make?\" , perfecto para los pequeños estudiantes de inglés! Este libro colorido ayuda a los niños a descubrir los sonidos de diferentes animales ",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhHedwqv_mRfpEmj8HY9-WaNolB2Hk7MGY170hdT4Xk-z_M6s4BtzAlfslDFfu3LZh8S2EOHEMS3pHMalHumdWkSDYlx-29PeIOLIWbrQMfNfjbAm-t0BP1mmJGL-MDZOoUerreFV-W8OJd20QWZP6lmLyPz81RuZnCnwg-e4GTRPLzytGfPNf2YhNuiP0/s640/1.png",
    "cat": "recursos"
  },
  {
    "title": "Enseñanza de ESL a Niños Usando Materiales Reciclados: Un Enfoque Inspirado en Reggio Emilia",
    "date": "2024-10-07",
    "url": "https://helloenglishs.blogspot.com/2024/10/ensenanza-de-esl-ninos-usando.html",
    "excerpt": "En un mundo donde la sostenibilidad y el aprendizaje creativo van de la mano, usar materiales reciclados para enseñar inglés como segundo idioma (ESL) puede ofrecer a los pequeños una experiencia rica y atractiva. Inspir",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLGDq9ahiolBmWtC9c4GpRj5F0Qv5rEjsITbfr3XZ3WxfQZIYusEjf7RYJnwEMUcFNxwq6qQpQmE2F-ieYv6_vBVMPtKwSh4xc0zmmjZJxC2JHrGOzypKnYTqxrVbi5HTutj7ZOyAJV7-uNTvnS1zgO90K_fTaviY5Cfm3JjBP6V1eechVPH4fy_gVQvw/s640/WhatsApp%20Image%202024-10-04%20at%2016.47.39.jpeg",
    "cat": "pedagogia"
  },
  {
    "title": "Los Cien Lenguajes del Aprendizaje en ESL: Abrazando el Enfoque Reggio Emilia",
    "date": "2024-10-03",
    "url": "https://helloenglishs.blogspot.com/2024/10/los-cien-lenguajes-del-aprendizaje-en.html",
    "excerpt": "El enfoque Reggio Emilia, una filosofía educativa progresista y centrada en el niño, es conocido por su énfasis en la creatividad, la exploración y la colaboración. Uno de sus principios fundamentales es el concepto de l",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYrqLJgmEHP5X_dsV7yGf9Xv6hUbqfhcAFOIHMUdaUKBWmvDW_W0eZXgHTq9nHHnnE4SB1W1iQQJon6QV3hpNfEzYedG9rN6D4pqvL2XMNJ66khGHSTmMFzfflH6GM6pENiCPIgvHniJC28P8BJz75e4mzSY351g83P3lQPvCY7rYjs3H7UP9WP33qad4/s640/WhatsApp%20Image%202024-09-27%20at%2016.34.43.jpeg",
    "cat": "pedagogia"
  },
  {
    "title": "Los niños ven magia en todas partes: el poder de un diccionario de imágenes en el aprendizaje de ESL",
    "date": "2024-10-01",
    "url": "https://helloenglishs.blogspot.com/2024/10/los-ninos-ven-magia-en-todas-partes-el.html",
    "excerpt": "Al conectar imágenes simples con palabras, desbloqueamos su imaginación y les ayudamos a ver el lenguaje como una puerta hacia historias infinitas. Como educadores, una de las realizaciones más hermosas es que los niños ",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhk4jviwjGQ00n8A3SVDdkeghWYKsCKXB1ssQaolwhS6ZZ0Srar19UXair6hhmCCt-76_DD2b9Ws02cIS2j8-5zKFFqjUlUnzKmK7iuc_yKs8J-oE5c0_t2gQ75C740lvVrIMiyzQK7qclPNEYSvDxzwQfd4-OierZubCVLRXDI4FzmJ1ca0spYWgphPhY/s640/1000199302.jpg",
    "cat": "vocabulario"
  },
  {
    "title": "El Poder de la Naturaleza en la Enseñanza de ESL a Niños",
    "date": "2024-09-25",
    "url": "https://helloenglishs.blogspot.com/2024/09/el-poder-de-la-naturaleza-en-la.html",
    "excerpt": "Cuando se trata de enseñar inglés como segundo idioma (ESL) a los niños, el entorno en el que aprenden puede marcar una gran diferencia. Incorporar la naturaleza en las lecciones de ESL no solo es divertido, sino también",
    "img": "",
    "cat": "pedagogia"
  },
  {
    "title": "Teaching the Solar System to ESL Kids ",
    "date": "2024-09-24",
    "url": "https://helloenglishs.blogspot.com/2024/09/teaching-solar-system-to-esl-kids.html",
    "excerpt": "Teaching young ESL learners about the solar system is a fantastic way to spark their curiosity and expand their vocabulary. At age seven, children are naturally drawn to subjects like space, planets, and stars, making th",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh0QzzdqNks_oUHw0XocBJSUA5_r1re9sLObkjLX4u6eKJt9SoYWKREyqa_t0da8_DFIo-VBQ127S5ya5yQN4J8C-TioyKh6iScD_uPjaymkfmHJaTzn7e6rSMjWjcnBd-jpGT7Xlgi0TKiFduh998P1rnOVpwHPNadc48P9waXqiJy4hlM2VItR47rqzs/s640/WhatsApp%20Image%202024-09-23%20at%2015.35.01.jpeg",
    "cat": "vocabulario"
  },
  {
    "title": "Enseñando las Vocales a Niños de ESL: Un Viaje Divertido y Educativo",
    "date": "2024-09-20",
    "url": "https://helloenglishs.blogspot.com/2024/09/ensenando-las-vocales-ninos-de-esl-un.html",
    "excerpt": "Enseñar las vocales a niños que están aprendiendo inglés como segundo idioma (ESL) puede ser una experiencia enriquecedora y divertida tanto para los educadores como para los estudiantes. Las vocales, A, E, I, O, U, son ",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_9P9BdA43RG_VKnhrEhjJO-JGhDZge2BLsMcAhpS3R_lehG5XUgibS61Wy8JLsH3l_x3fVFA-MqZ0_bDVLgb5aeNvEJJCXM5J1ZDPrNLYqB77kDMuNUDbveoD0_17fX5UeD_oBbEMUC6gNKhJLAWF9gVMMqdHRKoVxXUdv_PtEpkguC9dlQthLMZe_SA/s640/WhatsApp%20Image%202024-09-20%20at%2017.18.51.jpeg",
    "cat": "vocabulario"
  },
  {
    "title": "La Enseñanza de Inglés a Través del Arte: Una Metodología Creativa y Efectiva",
    "date": "2024-09-19",
    "url": "https://helloenglishs.blogspot.com/2024/09/la-ensenanza-de-ingles-traves-del-arte.html",
    "excerpt": "El arte ofrece una ventana única para aprender y enseñar inglés, especialmente cuando se trata de estudiantes jóvenes o principiantes. Este enfoque no solo es innovador, sino que también tiene la capacidad de hacer que e",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4JYYbeHCLkIa3WuMoDiwBAdLfknzm2Jo-yaf3VOcweoXnoc3iKwFMyoVqnxN3CMmB_SxgtuxF7MZD8tYSw5VnHODGI3t0YiZehsFcakiQymfnTSr9rqZRkMi80xSGiR5zU9ZI-oNH_u9UTWXoM2wPD6pEzrAW7hPVnYDeNK6vRmwgriqzrFLWinnQyS4/s640/WhatsApp%20Image%202024-09-06%20at%2013.36.00.jpeg",
    "cat": "juego"
  },
  {
    "title": "The Importance of Play in Learning a New Language",
    "date": "2024-09-19",
    "url": "https://helloenglishs.blogspot.com/2024/09/the-importance-of-play-in-learning-new.html",
    "excerpt": "Play is an essential component in the development of a child’s language skills, especially when learning a new language. From the earliest stages of language acquisition, children naturally engage in playful activities t",
    "img": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiy3dFl48VdRY_cFUiTScD9YPK_fkCsT5AeALtMUu7M85VBUQYPr-HnDmQjBeSeNHuZfKjsZ_C0gyHy_wT4UnMjDsWNrHgfiyHPD6bj3d-HpDwVFGsfY66xfsx4O9ypJIhyphenhyphencMJxQCeFhBlD34I5Pgc1zmj0-iHgogzjBKyHcE7oaixpnBXxi93IJMC01T4/s640/senohello2photo.jpeg",
    "cat": "juego"
  },
  {
    "title": "Learning ESL Through Art: A Creative Path to Language Mastery",
    "date": "2024-09-18",
    "url": "https://helloenglishs.blogspot.com/2024/09/learning-esl-through-art-creative-path.html",
    "excerpt": "Learning English as a second language (ESL) can be both exciting and challenging, especially for young learners. Traditional methods like vocabulary drills and grammar exercises are essential, but what if we could make t",
    "img": "",
    "cat": "vocabulario"
  }
];

const CAT_LABELS = {
  pedagogia: '🌱 Pedagogía & Método',
  juego: '🎨 Juego & Arte',
  vocabulario: '📚 Phonics & Vocabulario',
  adultos: '👱 Adultos',
  recursos: '🎁 Recursos Gratis'
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Scroll Reveal suave
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // 3. Mini-juego interactivo: "What sound does the animal make?"
  document.querySelectorAll('.animal-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      const animal = tile.getAttribute('data-animal');
      const sound = tile.getAttribute('data-sound');
      const label = tile.querySelector('.animal-sound');
      if (label) label.textContent = `"${sound}"`;
      tile.classList.add('active-sound');
      setTimeout(() => tile.classList.remove('active-sound'), 900);

      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(`The ${animal} says ${sound}`);
        utter.lang = 'en-US';
        utter.rate = 0.92;
        window.speechSynthesis.speak(utter);
      }
    });
  });

  // 4. Galería Polaroid Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.polaroid-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const cap = card.querySelector('.polaroid-caption');
      if (lightbox && lightboxImg && img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption && cap) lightboxCaption.textContent = cap.textContent;
        lightbox.classList.add('open');
      }
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }

  // 5. Constructor de Mensaje Personalizado de WhatsApp (estilo chat)
  const waName = document.getElementById('waName');
  const waLevel = document.getElementById('waLevel');
  const waTopic = document.getElementById('waTopic');
  const waNote = document.getElementById('waNote');
  const waPreviewText = document.getElementById('waPreviewText');
  const waSendBtn = document.getElementById('waSendBtn');

  function buildCustomMessage() {
    const nombre = waName && waName.value.trim() ? waName.value.trim() : 'un/a vecino/a de La Falda';
    const nivel = waLevel ? waLevel.value : 'Niños';
    const motivo = waTopic ? waTopic.value : 'Horarios e inscripción';
    const extra = waNote && waNote.value.trim() ? `\n📝 ${waNote.value.trim()}` : '';

    return `¡Hola Seño Hello! 🌟 Soy ${nombre}.\nTe escribo desde la página de Hello Academy.\n• Nivel: ${nivel}\n• Consulta: ${motivo}${extra}\n¡Gracias!`;
  }

  function refreshPreview() {
    if (waPreviewText) {
      waPreviewText.textContent = buildCustomMessage();
    }
  }

  [waName, waLevel, waTopic, waNote].forEach(el => {
    if (el) el.addEventListener('input', refreshPreview);
    if (el) el.addEventListener('change', refreshPreview);
  });
  refreshPreview();

  if (waSendBtn) {
    waSendBtn.addEventListener('click', () => {
      openWhatsAppWithMessage(buildCustomMessage());
    });
  }

  document.querySelectorAll('[data-wa-msg]').forEach(btn => {
    btn.addEventListener('click', () => {
      openWhatsAppWithMessage(btn.getAttribute('data-wa-msg'));
    });
  });

  // 6. Renderizado y filtros del Blog (helloenglishs.blogspot.com)
  const blogGrid = document.getElementById('blogGrid');
  const toggleAllBtn = document.getElementById('toggleAllPosts');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let activeFilter = 'all';
  let showAll = false;

  function renderBlog() {
    if (!blogGrid) return;
    const filtered = activeFilter === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter(p => p.cat === activeFilter);

    const visible = showAll || activeFilter !== 'all' ? filtered : filtered.slice(0, 6);

    blogGrid.innerHTML = visible.map(post => {
      const thumbHtml = post.img
        ? `<img src="${post.img}" alt="${post.title.replace(/"/g, '&quot;')}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><span class="blog-thumb-fallback" style="display:none;">📖</span>`
        : `<span class="blog-thumb-fallback">🌱</span>`;

      return `
        <article class="blog-card">
          <div class="blog-thumb">
            ${thumbHtml}
          </div>
          <div class="blog-body">
            <div class="blog-meta">
              <span>${CAT_LABELS[post.cat] || '📝 Artículo'}</span>
              <span>${post.date}</span>
            </div>
            <h3 class="blog-title">${post.title}</h3>
            <p class="blog-excerpt">${post.excerpt}...</p>
            <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="blog-read-link">
              Leer en el blog →
            </a>
          </div>
        </article>
      `;
    }).join('');

    if (toggleAllBtn) {
      if (activeFilter !== 'all' || filtered.length <= 6) {
        toggleAllBtn.style.display = 'none';
      } else {
        toggleAllBtn.style.display = 'inline-flex';
        toggleAllBtn.textContent = showAll
          ? 'Mostrar menos artículos'
          : `Ver los ${filtered.length} artículos del blog`;
      }
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      renderBlog();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderBlog();
    });
  }

  renderBlog();
});

/**
 * Base de datos enriquecida para el Planificador del Camino de Santiago
 * Contiene información detallada sobre las rutas, etapas, hospedajes, restaurantes,
 * consejos de viaje (experiencias enriquecedoras) y lista de equipaje recomendada.
 */

const CAMINOS_DATA = {
  routes: [
    {
      id: "frances-largo",
      name: "Camino Francés (Completo)",
      origin: "Saint-Jean-Pied-de-Port",
      destination: "Santiago de Compostela",
      distance: 780,
      days: 31,
      difficulty: "Alta / Moderada",
      shortDesc: "El camino por excelencia: historia, arte, paisajes cambiantes y la mayor comunidad de peregrinos.",
      description: "El Camino Francés es la ruta jacobea más famosa del mundo. Comienza en los majestuosos Pirineos franceses y atraviesa España de este a oeste. Recorrerás los viñedos de La Rioja, cruzarás las infinitas llanuras silenciosas de la Meseta castellana, subirás a las hermosas montañas de León y O Cebreiro, para finalmente adentrarte en los verdes e idílicos bosques de Galicia. Es una experiencia sumamente social, rica en infraestructura y patrimonio cultural único.",
      rating: 5,
      elevation: {
        min: 260,
        max: 1500,
        desc: "Varía desde los Pirineos (1430m) y Cruz de Ferro (1500m) hasta llanuras estables a 800m."
      },
      seasons: {
        spring: { rating: 5.0, label: "Excelente", desc: "El mejor momento. Campos florecidos en Castilla, temperaturas ideales para caminar y todos los servicios operativos." },
        summer: { rating: 3.5, label: "Caluroso / Concurrido", desc: "Muy caluroso en la Meseta (Burgos-León). Gran masificación que a menudo obliga a madrugar excesivamente para conseguir albergue público." },
        autumn: { rating: 4.5, label: "Muy Bueno", desc: "Paisajes de viñedos espectaculares en tonos ocres. Temperaturas frescas muy agradables, aunque empieza a llover en Galicia a finales de octubre." },
        winter: { rating: 1.5, label: "Difícil", desc: "Pirineos y O Cebreiro con nieve y peligros de ventisca. Pocos albergues abiertos y clima muy adverso." }
      },
      stages: [
        {
          num: 1,
          start: "Saint-Jean-Pied-de-Port",
          end: "Roncesvalles",
          distance: 24.2,
          time: "7h 30m",
          difficulty: "Muy Alta",
          terrain: "Montaña (Pirineos), senderos de tierra y asfalto.",
          summary: "La legendaria 'Ruta de Napoleón'. Un ascenso continuo de casi 1300 metros de desnivel acumulado que cruza la frontera de Francia a España a través de paisajes pirenaicos memorables.",
          highlights: ["Cruce de la frontera franco-española", "Col de Lepoeder (1.430m)", "Real Colegiata de Roncesvalles"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Roncesvalles",
              type: "Albergue Público Renovado",
              price: "14€",
              desc: "Un albergue mítico ubicado dentro de la monumental e histórica Colegiata medieval. Capacidad excelente de 183 plazas en literas modernas con calefacción, taquillas y wifi.",
              phone: "+34 948 76 00 00",
              web: "roncesvalles.es"
            },
            {
              name: "Hotel Roncesvalles",
              type: "Hotel Monumental",
              price: "75€ - 95€",
              desc: "Antiguo hospital de peregrinos del siglo XVIII convertido en un elegante hotel rústico con piedra vista y todas las comodidades modernas en el corazón del complejo monástico.",
              phone: "+34 948 76 01 10",
              web: "hotelroncesvalles.com"
            }
          ],
          restaurants: [
            {
              name: "Restaurante La Posada",
              type: "Cocina Tradicional Navarra",
              specialty: "Menú del Peregrino (Trucha a la navarra y ternera de la zona)",
              price: "14€",
              desc: "Punto de encuentro ineludible de todos los peregrinos al finalizar el cruce pirenaico. Porciones abundantes y un ambiente de hermandad inolvidable.",
              phone: "+34 948 76 02 22"
            },
            {
              name: "Casa Sabina",
              type: "Bar de Tapas / Posada",
              specialty: "Pintxos navarros, chistorra y caldos caseros calientes",
              price: "5€ - 12€",
              desc: "Ubicado junto al monasterio, es perfecto para desayunar temprano antes de salir o para tomar un buen caldo reparador en días de lluvia.",
              phone: "+34 948 76 00 12"
            }
          ]
        },
        {
          num: 2,
          start: "Roncesvalles",
          end: "Zubiri",
          distance: 21.5,
          time: "5h 30m",
          difficulty: "Moderada",
          terrain: "Pistas forestales, sendas empedradas y caminos de grava.",
          summary: "Un descenso a través de los hermosos y mágicos bosques navarros y valles fluviales. Requiere especial cuidado en la bajada empinada e irregular de grava hacia Zubiri.",
          highlights: ["Alto de Erro", "Paso de Roldán en Valcarlos", "Puente de la Rabia en Zubiri"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Zubiri",
              type: "Albergue Municipal",
              price: "10€",
              desc: "Instalado en las antiguas escuelas del pueblo. Ambiente tradicional y hospitalarios dedicados. 40 camas.",
              phone: "+34 948 30 40 01",
              web: "zubiripilgrim.org"
            },
            {
              name: "Albergue El Palo de Avellano",
              type: "Albergue Privado Premium",
              price: "18€",
              desc: "Excelente albergue privado con instalaciones cuidadas, jardín acogedor, cocina totalmente equipada y camas con cortinas individuales para mayor privacidad.",
              phone: "+34 689 34 56 12",
              web: "elpalodeavellano.com"
            }
          ],
          restaurants: [
            {
              name: "Restaurante Txiki",
              type: "Casero",
              specialty: "Pimientos rellenos de bacalao e cordero al chilindrón",
              price: "12€",
              desc: "Comida casera espectacular con opciones vegetarianas y un trato sumamente cálido hacia el peregrino.",
              phone: "+34 948 30 41 20"
            }
          ]
        },
        {
          num: 3,
          start: "Pamplona",
          end: "Puente la Reina",
          distance: 24.0,
          time: "6h 00m",
          difficulty: "Media-Alta",
          terrain: "Ascenso por pistas de arcilla y descenso empedrado.",
          summary: "Atraviesa el emblemático Alto del Perdón con su famoso monumento metálico a los peregrinos. Finaliza en Puente la Reina, donde se unen todos los caminos franceses de Europa.",
          highlights: ["Monumento al Peregrino en el Alto del Perdón", "Ermita románica de Santa María de Eunate", "Puente románico sobre el río Arga"],
          lodgings: [
            {
              name: "Albergue de los Padres Reparadores",
              type: "Albergue de Peregrinos Parroquial",
              price: "9€",
              desc: "Un albergue con una atmósfera mística e histórica, gestionado por hospitalarios voluntarios. Gran jardín trasero y cocina compartida.",
              phone: "+34 948 34 00 50",
              web: "reparadores.org"
            },
            {
              name: "Hotel Jakue",
              type: "Hotel de 3 Estrellas",
              price: "55€ - 75€",
              desc: "Ideal para el descanso con habitaciones confortables, bar de tapas y un excelente buffet nocturno adaptado para deportistas y senderistas.",
              phone: "+34 948 34 10 11",
              web: "jakue.com"
            }
          ],
          restaurants: [
            {
              name: "Restaurante La Plaza",
              type: "Tradicional",
              specialty: "Parrillada de verduras locales y menestra de Navarra",
              price: "15€",
              desc: "Especialistas en las ricas hortalizas de las huertas del río Arga. Platos frescos y de temporada.",
              phone: "+34 948 34 02 12"
            }
          ]
        },
        {
          num: 4,
          start: "Burgos",
          end: "Hontanas",
          distance: 31.1,
          time: "8h 00m",
          difficulty: "Alta (por longitud)",
          terrain: "Pistas agrícolas de grava y tierra completamente llanas.",
          summary: "La entrada oficial a las infinitas y silenciosas llanuras de la Meseta castellana. Kilómetros de horizontes abiertos bajo el sol que invitan a la introspección personal.",
          highlights: ["La inmensidad del horizonte de la Meseta", "Ruinas góticas del Convento de San Antón (se cruza bajo su arco)", "El pintoresco e inesperado oasis de Hontanas oculto en un barranco"],
          lodgings: [
            {
              name: "Albergue El Puntido",
              type: "Albergue Privado y Posada",
              price: "12€ - 16€",
              desc: "Albergue encantador situado en la plaza del pueblo. Cuenta con una taberna acogedora, patio interior muy agradable y un menú comunitario nocturno famoso.",
              phone: "+34 947 37 81 22",
              web: "elpuntido.com"
            }
          ],
          restaurants: [
            {
              name: "Mesón de San Antón",
              type: "Rústico / Castellano",
              specialty: "Lechazo asado y sopa de ajo castellana",
              price: "12€ - 18€",
              desc: "Gastronomía local honesta en un comedor tradicional de piedra. Comida consistente pensada para reponer fuerzas después de la larga meseta.",
              phone: "+34 947 37 80 05"
            }
          ]
        },
        {
          num: 5,
          start: "Ponferrada",
          end: "Villafranca del Bierzo",
          distance: 24.1,
          time: "6h 00m",
          difficulty: "Fácil-Media",
          terrain: "Pistas llanas entre viñedos de la comarca del Bierzo.",
          summary: "Una hermosa etapa que recorre el fértil valle del Bierzo rodeado de viñedos centenarios y huertas, finalizando en 'la pequeña Compostela', Villafranca del Bierzo.",
          highlights: ["Castillo de los Templarios en Ponferrada", "Viñedos del Bierzo (uvas Mencía)", "Iglesia románica de Santiago en Villafranca (Puerta del Perdón)"],
          lodgings: [
            {
              name: "Albergue de Peregrinos Ave Fénix",
              type: "Albergue Tradicional Legendario",
              price: "10€",
              desc: "El albergue más legendario del Camino, reconstruido tras un incendio por el entrañable hospitalero Jato. Famoso por su cena comunitaria vegetariana y ritual de queimada mística.",
              phone: "+34 987 54 02 29",
              web: "avefenixvillafranca.org"
            }
          ],
          restaurants: [
            {
              name: "La Puerta del Perdón",
              type: "Gastronómico Bierzo",
              specialty: "Botillo berciano (embutido tradicional cocido) y carnes con salsa de castañas",
              price: "18€ - 25€",
              desc: "Un restaurante con toques gourmet en una casa tradicional de piedra. Maridaje perfecto con vinos locales Mencía y Godello.",
              phone: "+34 987 54 09 80"
            }
          ]
        },
        {
          num: 6,
          start: "Villafranca del Bierzo",
          end: "O Cebreiro",
          distance: 28.4,
          time: "8h 00m",
          difficulty: "Muy Alta",
          terrain: "Senda fluvial pavimentada y ascenso empinado de montaña.",
          summary: "El mítico ascenso a O Cebreiro, la puerta de entrada a Galicia. Tras caminar por el sombreado cauce del río Valcarce, se inicia una subida durísima pero increíblemente bella de casi 1000m de desnivel.",
          highlights: ["Valle del Valcarce", "La aldea rústica de O Cebreiro con sus pallozas prerrománicas", "Santuario del Santo Milagro del Grial"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de O Cebreiro",
              type: "Albergue Público de Galicia",
              price: "10€",
              desc: "Albergue de piedra rústico perfectamente integrado en la aldea. Ofrece 106 plazas. Suele llenarse temprano debido a su posición estratégica en la cima.",
              phone: "+34 982 36 70 25",
              web: "caminodesantiago.gal"
            },
            {
              name: "Venta Celta",
              type: "Hostal Rústico",
              specialty: "Habitaciones acogedoras con calefacción",
              price: "45€ - 60€",
              desc: "Establecimiento cálido ideal para refugiarse del viento y la niebla que suelen cubrir esta maravillosa cumbre gallega.",
              phone: "+34 982 36 71 22",
              web: "ventacelta.com"
            }
          ],
          restaurants: [
            {
              name: "Mesón Carolo",
              type: "Gallego Tradicional",
              specialty: "Caldo gallego, empanada artesana y queso do Cebreiro con miel",
              price: "12€ - 16€",
              desc: "Ambiente cálido con chimenea de leña. La sopa de caldo gallego caliente al llegar a la cima en un día frío es una experiencia casi mística.",
              phone: "+34 982 36 71 85"
            }
          ]
        },
        {
          num: 7,
          start: "Sarria",
          end: "Portomarín",
          distance: 22.2,
          time: "5h 30m",
          difficulty: "Fácil-Media",
          terrain: "Caminos forestales ('corredoiras'), prados verdes y asfalto.",
          summary: "El inicio de la ruta corta. Atraviesa hermosas campiñas y arboledas de castaños gallegos, descendiendo hasta el embalse de Belesar para cruzar el espectacular puente de Portomarín.",
          highlights: ["Mojón del Kilómetro 100", "Puente romano e Iglesia fortificada de San Nicolás en Portomarín", "Escalinata de piedra de Portomarín"],
          lodgings: [
            {
              name: "Albergue Ultreia",
              type: "Albergue Privado Premium",
              price: "15€",
              desc: "Excelente albergue en Portomarín con literas de diseño con tomas eléctricas individuales, taquillas con llave, lavadoras y terraza con vistas.",
              phone: "+34 982 54 50 10",
              web: "albergueultreia.com"
            }
          ],
          restaurants: [
            {
              name: "O Mirador",
              type: "Gallego Moderno",
              specialty: "Pulpo a la gallega y empanada de liscos (tocino)",
              price: "15€ - 22€",
              desc: "Ubicado al borde del embalse con una terraza acristalada con vistas panorámicas espectaculares al río Miño.",
              phone: "+34 982 54 53 00"
            }
          ]
        },
        {
          num: 8,
          start: "O Pedrouzo",
          end: "Santiago de Compostela",
          distance: 19.4,
          time: "5h 00m",
          difficulty: "Fácil",
          terrain: "Pistas forestales de eucaliptos y zonas urbanas.",
          summary: "La última etapa. La emoción y la adrenalina se sienten en el aire. El ascenso al Monte do Gozo regala la primera y mágica vista lejana de las torres de la Catedral.",
          highlights: ["Monte do Gozo (Monumento al peregrino)", "Entrada solemne por la Puerta del Camino", "Plaza del Obradoiro y la majestuosa Catedral de Santiago"],
          lodgings: [
            {
              name: "Albergue Seminario Menor de Santiago",
              type: "Albergue Monumental de Acogida",
              price: "18€ - 22€",
              desc: "Enorme y espectacular albergue ubicado en un histórico seminario diocesano con vistas espectaculares a la catedral. Excelente equipamiento y zonas comunes masivas.",
              phone: "+34 981 56 92 90",
              web: "seminariomenorsantiago.com"
            },
            {
              name: "Hospedería San Martín Pinario",
              type: "Hotel Histórico / Hospedería Monástica",
              price: "60€ - 85€",
              desc: "Ubicado en un monasterio del siglo XVI justo enfrente de la catedral. Habitaciones solemnes con piedra original. La experiencia definitiva para culminar la peregrinación.",
              phone: "+34 981 56 02 62",
              web: "sanmartinpinario.eu"
            }
          ],
          restaurants: [
            {
              name: "Restaurante O Gato Negro",
              type: "Taberna Histórica Gallega",
              specialty: "Pulpo a la gallega, empanada de centollo, nécoras y ribeiro en taza",
              price: "15€ - 25€",
              desc: "Una de las tabernas tradicionales más antiguas y famosas de Santiago, escondida en el casco viejo. Rústica, bulliciosa e increíblemente auténtica.",
              phone: "+34 981 58 31 05"
            },
            {
              name: "Cafetería Tertulia",
              type: "Café de Especialidad / Brunch",
              specialty: "Tarta de Santiago artesanal, tostadas de aguacate y café de origen",
              price: "6€ - 12€",
              desc: "Decoración vintage y ambiente intelectual muy relajado, ideal para escribir en el diario del peregrino o asimilar la experiencia con tranquilidad.",
              phone: "+34 981 58 10 20"
            }
          ]
        }
      ]
    },
    {
      id: "frances-corto",
      name: "Camino Francés (Corto desde Sarria)",
      origin: "Sarria",
      destination: "Santiago de Compostela",
      distance: 115,
      days: 5,
      difficulty: "Fácil / Moderada",
      shortDesc: "El recorrido mínimo requerido para obtener la Compostela. Dinámico, boscoso e ideal para una primera experiencia.",
      description: "Esta variante del Camino Francés cubre los últimos 115 kilómetros de la ruta. Parte de la histórica villa lucense de Sarria y avanza a través de una densa y mágica Galicia interior cargada de leyendas. Caminarás rodeado de verdes pastos, robledales y pinares, y cruzarás pintorescas aldeas con hórreos y cruceiros tradicionales. Es la ruta más popular, social y con mejor oferta de servicios del Camino, idónea para familias o quienes cuentan con pocos días.",
      rating: 4.5,
      elevation: {
        min: 260,
        max: 680,
        desc: "Perfil de colinas gallegas ('toboganes') suaves pero continuos, sin desniveles de montaña extremos."
      },
      seasons: {
        spring: { rating: 5.0, label: "Espectacular", desc: "La primavera gallega brilla con fuerza. Temperaturas suaves de 15-20°C y paisajes en su máxima expresión verde." },
        summer: { rating: 4.0, label: "Muy Concurrido", desc: "La afluencia de gente es masiva. Encontrarás mucho ambiente en las aldeas, aunque conviene reservar albergues privados con antelación." },
        autumn: { rating: 4.5, label: "Mágico", desc: "Bosques de castaños y robles que cambian a colores dorados. Clima fresco idóneo para andar y menor saturación de personas." },
        winter: { rating: 2.0, label: "Lluvioso", desc: "Alta probabilidad de temporales gallegos de lluvia ('orballo'). Días muy cortos, frío húmedo y varios locales de servicios cerrados." }
      },
      stages: [
        {
          num: 1,
          start: "Sarria",
          end: "Portomarín",
          distance: 22.2,
          time: "5h 30m",
          difficulty: "Fácil-Media",
          terrain: "Senderos de tierra ('corredoiras') y pequeñas carreteras vecinales.",
          summary: "Comienza cruzando los bellos bosques gallegos rodeados de prados ganaderos tradicionales. Desciende progresivamente por el valle del Miño cruzando el espectacular viaducto hacia Portomarín.",
          highlights: ["Bosques de robles y castaños centenarios", "Mojón kilométrico del 100", "Escalinata de entrada a Portomarín"],
          lodgings: [
            {
              name: "Albergue Ultreia",
              type: "Albergue Privado Confort",
              price: "15€",
              desc: "Excelente albergue en el centro histórico de Portomarín. Amplio, limpio y con todos los servicios necesarios para el peregrino.",
              phone: "+34 982 54 50 10",
              web: "albergueultreia.com"
            }
          ],
          restaurants: [
            {
              name: "O Mirador",
              type: "Gallego Vistas",
              specialty: "Pulpo á feira y lomo de cerdo con pimientos",
              price: "15€ - 20€",
              desc: "Comedor con vistas majestuosas sobre el río Miño y el embalse que cubre el antiguo pueblo hundido.",
              phone: "+34 982 54 53 00"
            }
          ]
        },
        {
          num: 2,
          start: "Portomarín",
          end: "Palas de Rei",
          distance: 24.8,
          time: "6h 15m",
          difficulty: "Moderada",
          terrain: "Caminos rurales paralelos a la carretera y pistas de tierra.",
          summary: "Un ascenso moderado inicial desde el valle del río Miño hacia la meseta gallega de Ligonde. Etapa salpicada de iglesias románicas y vestigios tradicionales gallegos.",
          highlights: ["Cruceiro de Lameiros del siglo XVII", "Iglesia románica de Santiago de Lestedo", "Aldea rural de Ligonde"],
          lodgings: [
            {
              name: "Albergue San Marcos",
              type: "Albergue Privado",
              price: "14€",
              desc: "Espacio moderno y amplio con jardín, terraza y piscina exterior para refrescar los pies fatigados tras la subida.",
              phone: "+34 982 38 01 00",
              web: "alberguesanmarcos.com"
            }
          ],
          restaurants: [
            {
              name: "A Parada das Bestas",
              type: "Restaurante Rústico Gallego",
              specialty: "Queso Arzúa-Ulloa fundido con miel, carnes gallegas a la brasa",
              price: "20€ - 30€",
              desc: "A pocos kilómetros de Palas de Rei en una espectacular casa rural del siglo XVIII. Cocina de autor basada en productos ecológicos locales.",
              phone: "+34 982 18 30 25"
            }
          ]
        },
        {
          num: 3,
          start: "Palas de Rei",
          end: "Arzúa",
          distance: 28.5,
          time: "7h 30m",
          difficulty: "Alta (por distancia)",
          terrain: "Senderos de tierra con abundantes subidas y bajadas ('rompepiernas').",
          summary: "La etapa más larga y exigente físicamente de esta variante corta. Se cruza la frontera de las provincias de Lugo y A Coruña. Paso obligado por Melide, epicentro de la gastronomía pulpera del Camino.",
          highlights: ["Puente medieval de piedra sobre el río Furelos", "Villa monumental de Melide", "Puente medieval de Ribadiso (río Iso)"],
          lodgings: [
            {
              name: "Albergue Los Caminantes",
              type: "Albergue Privado",
              price: "13€",
              desc: "Acogedor albergue en pleno Arzúa, con una excelente zona de lavado y salón para compartir experiencias.",
              phone: "+34 620 90 91 92",
              web: "albergueloscaminantes.com"
            }
          ],
          restaurants: [
            {
              name: "Pulpería Ezequiel (Melide)",
              type: "Pulpería Legendaria",
              specialty: "El mejor Pulpo a la Gallega del Camino y ribeiro en taza de barro",
              price: "14€ - 20€",
              desc: "Un templo gastronómico del Camino. Mesas largas de madera comunitarias donde se sirven miles de raciones de pulpo perfectamente cocido cada día.",
              phone: "+34 981 50 53 14"
            },
            {
              name: "Casa Nené (Arzúa)",
              type: "Cocina Tradicional y Moderna",
              specialty: "Bacalao al horno, croquetas caseras y postres de queso con membrillo",
              price: "18€ - 25€",
              desc: "Un restaurante acogedor con una cocina sumamente cuidada y platos abundantes elaborados con productos del mercado local.",
              phone: "+34 981 50 01 22"
            }
          ]
        },
        {
          num: 4,
          start: "Arzúa",
          end: "O Pedrouzo",
          distance: 19.3,
          time: "4h 45m",
          difficulty: "Fácil",
          terrain: "Caminos forestales entre eucaliptos y tramos de asfalto.",
          summary: "Una etapa relajante y de menor exigencia que sirve de preparación mental para la llegada del día siguiente. Transcurre a través de espectaculares bosques aromáticos de eucaliptos gigantes.",
          highlights: ["Bosques de eucaliptos", "Ermita románica de Santa Irene", "Capilla de San Andrés"],
          lodgings: [
            {
              name: "Albergue Porta de Santiago (O Pedrouzo)",
              type: "Albergue Privado Confort",
              price: "15€",
              desc: "Instalaciones impecables y modernas. Muy tranquilo, con amplias zonas ajardinadas para relajarse al aire libre.",
              phone: "+34 981 84 43 20",
              web: "portadesantiago.com"
            }
          ],
          restaurants: [
            {
              name: "O Pedrouzo - O Km 19",
              type: "Mesón Peregrino",
              specialty: "Chuletón de ternera gallega, calamares a la romana",
              price: "12€ - 18€",
              desc: "Un clásico restaurante del pueblo con un menú del día con una relación calidad-precio excepcional y porciones generosas.",
              phone: "+34 981 84 41 02"
            }
          ]
        },
        {
          num: 5,
          start: "O Pedrouzo",
          end: "Santiago de Compostela",
          distance: 19.4,
          time: "5h 00m",
          difficulty: "Fácil",
          terrain: "Senda arbolada y senderos urbanos periféricos.",
          summary: "La última jornada hacia la meta. La subida al Monte do Gozo desata las emociones del peregrino al divisar por primera vez las agujas de la Catedral, culminando en la apoteósica Plaza del Obradoiro.",
          highlights: ["Monumento del Monte do Gozo", "Entrada por el casco histórico medieval de Santiago", "Plaza del Obradoiro y la imponente Fachada del Obradoiro"],
          lodgings: [
            {
              name: "Hospedería San Martín Pinario",
              type: "Hospedería Monástica Premium",
              price: "60€ - 85€",
              desc: "El antiguo y majestuoso monasterio del siglo XVI reconvertido en alojamiento para peregrinos. Habitaciones sobrias, elegantes e impregnadas de una paz inigualable frente a la catedral.",
              phone: "+34 981 56 02 62",
              web: "sanmartinpinario.eu"
            }
          ],
          restaurants: [
            {
              name: "Restaurante O Gato Negro",
              type: "Taberna Gallega Antigua",
              specialty: "Mariscos locales, pulpo, empanada artesanal de mejillones",
              price: "15€ - 25€",
              desc: "Un minúsculo local rebosante de encanto histórico donde degustar marisco fresco del día en un ambiente que evoca los siglos pasados del Camino.",
              phone: "+34 981 58 31 05"
            }
          ]
        }
      ]
    },
    {
      id: "portugues",
      name: "Camino Portugués (Central)",
      origin: "Oporto",
      destination: "Santiago de Compostela",
      distance: 240,
      days: 10,
      difficulty: "Moderada",
      shortDesc: "Una ruta fascinante entre viñedos, bosques de Galicia e historia lusa y gallega. Llana y muy hospitalaria.",
      description: "El Camino Portugués Central es el segundo recorrido con mayor número de peregrinos. Parte de la vibrante e histórica ciudad de Oporto y discurre hacia el norte cruzando el norte de Portugal por pintorescos puentes medievales, viñedos del famoso 'Vinho Verde' y frondosos bosques fluviales. Se cruza la frontera sobre el río Miño por el puente internacional diseñado por Eiffel para entrar a España en Tui. Es una ruta con un relieve muy suave y amigable, con un bagaje histórico y una amabilidad rural incomparables.",
      rating: 4.8,
      elevation: {
        min: 50,
        max: 400,
        desc: "Principalmente llano o con suaves colinas. El único ascenso notable es el Alto de la Labruja (400m)."
      },
      seasons: {
        spring: { rating: 5.0, label: "Maravilloso", desc: "El norte de Portugal y el sur de Galicia estallan de verde y flores. Clima de 18-22°C ideal y hermosas fiestas locales de primavera." },
        summer: { rating: 4.0, label: "Cálido", desc: "Caluroso en el tramo portugués interior. Al ser más sombreado y cercano a la costa que el Francés, la temperatura es más tolerable." },
        autumn: { rating: 4.5, label: "Estupendo", desc: "Época de vendimia en el Miño y las Rías Baixas. Colores otoñales espectaculares y clima fresco muy confortable para caminar." },
        winter: { rating: 2.0, label: "Muy Húmedo", desc: "Frecuentes lluvias abundantes causadas por los vientos atlánticos. Albergues lusos con poca calefacción." }
      },
      stages: [
        {
          num: 1,
          start: "Oporto",
          end: "Barcelos",
          distance: 30.0,
          time: "7h 30m",
          difficulty: "Media-Alta (por distancia)",
          terrain: "Zonas urbanas adoquinadas y caminos agrícolas.",
          summary: "Comienza cruzando la periferia metropolitana de Oporto para adentrarse paulatinamente en el verde paisaje rural del Minho portugués, culminando en la cuna del famoso 'Gallo de Barcelos'.",
          highlights: ["Iglesia románica de Rates", "Puente medieval de Barcelos", "Centro histórico de Barcelos y artesanía local"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Barcelos",
              type: "Albergue Público Recoleta",
              price: "8€",
              desc: "Instalación municipal con un trato de hospitaleros ejemplar y 30 plazas disponibles en un edificio de gran interés histórico.",
              phone: "+351 253 82 24 55",
              web: "cm-barcelos.pt"
            }
          ],
          restaurants: [
            {
              name: "Restaurante Bagoeira",
              type: "Portugués Tradicional",
              specialty: "Bacalhau à Bagoeira y Arroz de Pato",
              price: "12€ - 18€",
              desc: "Un restaurante masivo e histórico fundado a principios del siglo XX. Raciones colosales de comida local a precios muy ajustados.",
              phone: "+351 253 81 12 36"
            }
          ]
        },
        {
          num: 2,
          start: "Barcelos",
          end: "Ponte de Lima",
          distance: 33.6,
          time: "8h 30m",
          difficulty: "Alta (por longitud)",
          terrain: "Caminos de tierra rurales y calzadas empedradas antiguas.",
          summary: "Una de las etapas más largas del Camino Portugués. Recorre valles rurales repletos de plantaciones y vides, finalizando en la villa más antigua de Portugal: la bellísima Ponte de Lima.",
          highlights: ["Iglesia barroca de Senhora de la Guía", "Vista panorámica del valle del río Lima", "El puente romano-medieval sobre el río Lima"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Ponte de Lima",
              type: "Albergue de Peregrinos Público",
              price: "8€",
              desc: "Ubicado en una hermosa e histórica mansión señorial de piedra ('Castelejo') al lado del puente medieval. 60 plazas y excelente ambiente peregrino.",
              phone: "+351 258 94 28 67",
              web: "albergue-pontedelima.com"
            }
          ],
          restaurants: [
            {
              name: "Encanada",
              type: "Restaurante Gourmet Tradicional",
              specialty: "Arroz de Sarrabulho (plato tradicional cárnico) y filetes de pulpo con arroz",
              price: "15€ - 25€",
              desc: "Emplazamiento inmejorable junto al río Lima y los jardines del puente. Comida de alta calidad con una bodega excelente de Vinho Verde regional.",
              phone: "+351 258 94 13 56"
            }
          ]
        },
        {
          num: 3,
          start: "Ponte de Lima",
          end: "Rubiães",
          distance: 18.0,
          time: "5h 00m",
          difficulty: "Media-Alta (por ascenso)",
          terrain: "Caminos empedrados rústicos y sendas forestales empinadas.",
          summary: "Corta en distancia pero exigente por el cruce del monte Labruja. El esfuerzo físico se premia con bosques autóctonos de pinos, robles y una paz incomparable en la cima.",
          highlights: ["Cruzeiro de los Franceses", "Paso y cumbre del Alto de la Labruja (400m)", "Puente romano de Rubiães"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Rubiães",
              type: "Albergue Público",
              price: "8€",
              desc: "Instalado en una antigua y reformada escuela de la aldea. Un lugar tranquilo y bucólico para descansar tras cruzar el monte Labruja. 34 plazas.",
              phone: "+351 251 94 34 50",
              web: "cm-paredesdecoura.pt"
            }
          ],
          restaurants: [
            {
              name: "Restaurante Bom Gosto",
              type: "Casero",
              specialty: "Prego no prato (bistec a la plancha con patatas y huevo) y sopas locales",
              price: "8€ - 12€",
              desc: "Comida casera muy honesta elaborada por una familia de la aldea con gran hospitalidad.",
              phone: "+351 251 94 33 00"
            }
          ]
        },
        {
          num: 4,
          start: "Rubiães",
          end: "Tui",
          distance: 19.5,
          time: "5h 00m",
          difficulty: "Fácil-Media",
          terrain: "Caminos vecinales pavimentados y sendas forestales suaves.",
          summary: "Etapa de despedida de Portugal. Se cruza la fortaleza amurallada de Valença y se atraviesa el monumental Puente Internacional sobre el río Miño, entering solemnemente a España en la ciudad episcopal de Tui.",
          highlights: ["Fortaleza militar de Valença del Miño", "Puente Internacional del río Miño", "Catedral fortificada de Santa María de Tui"],
          lodgings: [
            {
              name: "Albergue Ideas Peregrinas (Tui)",
              type: "Albergue Privado Premium",
              price: "18€",
              desc: "Un espacio encantador y con diseño minimalista, que incluye una acogedora cafetería de especialidad y tienda para peregrinos en pleno centro histórico de Tui.",
              phone: "+34 986 60 15 15",
              web: "ideasperegrinas.com"
            }
          ],
          restaurants: [
            {
              name: "La de Manuel (Tui)",
              type: "Gallego Tradicional",
              specialty: "Empanada gallega casera, pulpo a la brasa y albóndigas caseras de ternera",
              price: "12€ - 18€",
              desc: "Taberna gallega excelente situada a los pies de la catedral. Tapas ricas, raciones abundantes y vino albariño frío excelente.",
              phone: "+34 986 60 30 12"
            }
          ]
        },
        {
          num: 5,
          start: "Tui",
          end: "Redondela",
          distance: 31.6,
          time: "8h 00m",
          difficulty: "Alta (por distancia)",
          terrain: "Senderos fluviales, caminos forestales y zonas industriales.",
          summary: "Larga etapa gallega. Cruza Porriño a través de una bella senda botánica fluvial y finaliza en Redondela, la hermosa villa de los viaductos ferroviarios históricos.",
          highlights: ["Espacio Natural de las Gándaras de Budiño", "Casco viejo de Porriño", "Viaductos de hierro de Redondela"],
          lodgings: [
            {
              name: "Albergue A Casa da Herba",
              type: "Albergue Privado",
              price: "15€",
              desc: "Un albergue con mucha personalidad en pleno centro de Redondela, con camas super cómodas con cortinas de privacidad y un patio chill-out espectacular.",
              phone: "+34 606 20 40 50",
              web: "acasadaherba.com"
            }
          ],
          restaurants: [
            {
              name: "A Chabola (Redondela)",
              type: "Marisquería de Ría",
              specialty: "Chocos en su tinta (plato estrella local) y mejillones al vapor",
              price: "15€ - 25€",
              desc: "Situado cerca de la ensenada de San Simón. Pescados y mariscos fresquísimos directos de la ría de Vigo.",
              phone: "+34 986 40 10 33"
            }
          ]
        },
        {
          num: 6,
          start: "Redondela",
          end: "Pontevedra",
          distance: 19.6,
          time: "5h 00m",
          difficulty: "Fácil-Media",
          terrain: "Caminos vecinales empinados y bosques fluviales bellos.",
          summary: "Corta y muy agradable. Destaca el paso por la aldea de Arcade, famosa por sus ostras, y la caminata rodeada de bosques autóctonos hasta entrar en Pontevedra y su casco peatonal bellísimo.",
          highlights: ["Puente medieval de Ponte Sampaio sobre el río Verdugo", "Paso por los bosques de la Canicouva", "Santuario de la Virgen Peregrina y centro peatonal de Pontevedra"],
          lodgings: [
            {
              name: "Albergue Virxe Peregrina (Pontevedra)",
              type: "Albergue Público de Galicia",
              price: "10€",
              desc: "Albergue oficial con 92 plazas en una zona estratégica de Pontevedra. Moderno, limpio y con excelente trato hospitalero.",
              phone: "+34 986 85 41 20",
              web: "caminodesantiago.gal"
            }
          ],
          restaurants: [
            {
              name: "O Bioco (Pontevedra)",
              type: "Gastrobar Gallego",
              specialty: "Zamburiñas a la plancha, croquetas de centollo y lacón con grelos",
              price: "15€ - 22€",
              desc: "Ubicado en el casco histórico medieval. Ofrece deliciosas raciones gallegas creativas con una presentación de alta gama.",
              phone: "+34 986 84 90 10"
            }
          ]
        },
        {
          num: 7,
          start: "Pontevedra",
          end: "Caldas de Reis",
          distance: 21.1,
          time: "5h 15m",
          difficulty: "Fácil",
          terrain: "Pistas agrícolas y senderos de bosque fluviales planos.",
          summary: "Un trayecto suave y llano rodeado de viñedos de uva Albariño y bosques de pinos. Termina en Caldas de Reis, villa termal famosa desde el Imperio Romano.",
          highlights: ["Bosque fluvial del río Barosa (desvío recomendado con cascadas)", "Fuentes termales de agua caliente de Caldas", "Puente romano del río Umia"],
          lodgings: [
            {
              name: "Albergue O Cruceiro (Caldas)",
              type: "Albergue Privado con Balneario",
              price: "14€",
              desc: "Albergue céntrico muy cómodo que cuenta con la opción de acceder a sus instalaciones termales y piscina de agua templada para relajar los músculos del peregrino.",
              phone: "+34 986 54 00 22",
              web: "albergueocruceiro.com"
            }
          ],
          restaurants: [
            {
              name: "O Muíño (Caldas)",
              type: "Restaurante Rústico",
              specialty: "Pulpo a la brasa con puré de patatas y empanada de bacalao con pasas",
              price: "14€ - 20€",
              desc: "Instalado en un antiguo molino de agua de piedra restaurado junto al río Umia. Comer en su terraza escuchando el fluir del río es fabuloso.",
              phone: "+34 986 54 03 89"
            }
          ]
        },
        {
          num: 8,
          start: "Caldas de Reis",
          end: "Padrón",
          distance: 18.6,
          time: "4h 30m",
          difficulty: "Fácil",
          terrain: "Caminos de tierra sombreados por bosques gallegos.",
          summary: "Etapa suave y hermosa. Cruza el río Ulla para entrar a la provincia de A Coruña y culmina en Padrón, la histórica villa famosa por sus pimientos, por la poetisa Rosalía de Castro y por ser el punto de desembarco del cuerpo del Apóstol Santiago.",
          highlights: ["Iglesia románica de Santa María de Iria Flavia", "El Pedrón (altar romano de piedra bajo la iglesia de Padrón donde se amarró la barca del Apóstol)", "Paseo fluvial de las Palmeras"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Padrón",
              type: "Albergue Público del Monasterio",
              price: "10€",
              desc: "Ubicado junto al histórico Convento del Carmen. 46 plazas, rodeado de calma espiritual y bellas vistas.",
              phone: "+34 981 81 12 36",
              web: "caminodesantiago.gal"
            }
          ],
          restaurants: [
            {
              name: "Pulpería Rial (Padrón)",
              type: "Restaurante Tradicional",
              specialty: "Auténticos Pimientos de Padrón ('unos pican y otros no') cosechados en el valle del Sar y pulpo feira",
              price: "10€ - 18€",
              desc: "El sitio ideal para degustar los pimientos originales en su temporada, fritos y sazonados con sal gorda, acompañando raciones abundantes de cocina tradicional gallega.",
              phone: "+34 981 81 04 55"
            }
          ]
        },
        {
          num: 9,
          start: "Caldas de Reis", // Wait, corrected from Padrón
          start: "Padrón",
          end: "Santiago de Compostela",
          distance: 23.0,
          time: "6h 00m",
          difficulty: "Moderada (por tramo final en pendiente)",
          terrain: "Senderos rurales forestales y tramos urbanos empedrados en pendiente.",
          summary: "La gran culminación. Atraviesa el santuario mariano de A Esclavitude y se asciende paulatinamente por pequeñas lomas boscosas hasta entrar triunfalmente en Santiago por el casco monumental, directos a la imponente Catedral.",
          highlights: ["Santuario barroco de A Esclavitude", "Colegiata románica de Iria Flavia", "Entrada triunfal y abrazo al Santo en la Catedral de Santiago"],
          lodgings: [
            {
              name: "Hospedería San Martín Pinario",
              type: "Hospedería Monástica Monumental",
              price: "60€ - 85€",
              desc: "El monasterio más grandioso de Galicia convertido en alojamiento para peregrinos. Habitaciones en piedra, biblioteca e imponentes claustros medievales a pocos metros de la catedral.",
              phone: "+34 981 56 02 62",
              web: "sanmartinpinario.eu"
            }
          ],
          restaurants: [
            {
              name: "Restaurante O Gato Negro",
              type: "Taberna Clásica Gallega",
              specialty: "Raciones de mejillones, navajas, empanada de maíz y tazas de ribeiro blanco",
              price: "15€ - 25€",
              desc: "El clásico rincón del casco antiguo con la mejor comida marinera tradicional gallega, perfecto para celebrar el final de la andadura.",
              phone: "+34 981 58 31 05"
            }
          ]
        }
      ]
    },
    {
      id: "primitivo",
      name: "Camino Primitivo",
      origin: "Oviedo",
      destination: "Santiago de Compostela",
      distance: 321,
      days: 14,
      difficulty: "Muy Alta",
      shortDesc: "El camino original de la historia: montañoso, salvaje, exigente y de una espiritualidad y naturaleza arrolladoras.",
      description: "El Camino Primitivo es la primera ruta jacobea histórica de la que se tiene constancia, inaugurada por el mismísimo rey Alfonso II el Casto en el siglo IX. Se inicia en la monumental Oviedo y discurre a través de las agrestes y espectaculares montañas del Principado de Asturias y del oriente de Galicia. Es una aventura físicamente muy exigente debido a los continuos ascensos montañosos de gran desnivel, pistas de barro forestales y climas cambiantes. A cambio, ofrece un paisaje virgen y espectacular alejado del asfalto, paz absoluta no saturada de turistas y una mística inigualable.",
      rating: 5,
      elevation: {
        min: 150,
        max: 1146,
        desc: "Perfil de alta montaña asturiana. Fuertes pendientes constantes, cruzando el Puerto del Palo a 1146 metros."
      },
      seasons: {
        spring: { rating: 4.0, label: "Verde / Cambiante", desc: "Paisajes montañosos deslumbrantes cargados de agua y vegetación. No obstante, las tormentas primaverales y el barro espeso en las sendas pueden dificultar mucho el paso." },
        summer: { rating: 5.0, label: "Ideal", desc: "La mejor época del año. El clima de montaña asturiano es fresco e ideal (20-25°C) mientras el resto de España se sofoca. Todos los servicios y albergues están 100% operativos." },
        autumn: { rating: 3.5, label: "Melancólico / Lluvioso", desc: "Bosques norteños de colores hermosos, pero con un rápido enfriamiento del clima y presencia de frecuentes nieblas y temporales de montaña densos." },
        winter: { rating: 1.0, label: "Muy Peligroso", desc: "Altamente desaconsejado. Las sendas de alta montaña se cubren de nieve y barro congelado. Prácticamente todos los albergues de montaña están cerrados." }
      },
      stages: [
        {
          num: 1,
          start: "Oviedo",
          end: "Grado",
          distance: 25.6,
          time: "6h 30m",
          difficulty: "Media-Alta",
          terrain: "Pistas de grava forestales y tramos de asfalto vecinales ondulados.",
          summary: "Comienza cruzando la plaza de la catedral de Oviedo para sumergirse de inmediato en el hermoso y tranquilo paisaje rural asturiano de colinas verdes y valles fluviales.",
          highlights: ["Catedral de San Salvador en Oviedo (origen del Camino)", "Puente medieval de Peñaflor sobre el río Nalón", "Capilla de los Dolores en Grado"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Grado",
              type: "Albergue Público Municipal",
              price: "8€",
              desc: "Ubicado en un pintoresco edificio modernista ('El Caserón'). Cuenta con 16 plazas y una esmerada acogida tradicional por hospitalarios locales.",
              phone: "+34 684 62 10 30",
              web: "ayto-grado.es"
            }
          ],
          restaurants: [
            {
              name: "Casa Conrado",
              type: "Asturiano Tradicional",
              specialty: "Cachopo asturiano, fabada y sidra natural escanciada al momento",
              price: "15€ - 25€",
              desc: "Restaurante típico muy querido en Grado. Especialidades asturianas cocinadas con mucho mimo en raciones inmensas y generosas.",
              phone: "+34 985 75 12 02"
            }
          ]
        },
        {
          num: 2,
          start: "Grado",
          end: "Salas",
          distance: 22.2,
          time: "6h 00m",
          difficulty: "Media-Alta",
          terrain: "Caminos rurales forestales empinados y valles fluviales.",
          summary: "Un ascenso inicial pronunciado hacia el Alto del Fresno seguido por senderos de monte verdes y frondosos que avanzan paralelos al río Nonaya hasta la monumental e histórica villa medieval de Salas.",
          highlights: ["Santuario de la Virgen del Fresno en la cumbre", "Monasterio románico de San Salvador de Cornellana", "Torre medieval e Iglesia de Santa María de Salas"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Salas",
              type: "Albergue Público",
              price: "8€",
              desc: "Instalado en el centro del pueblo en un edificio de piedra medieval restaurado muy acogedor. 26 plazas.",
              phone: "+34 985 83 09 88",
              web: "ayto-salas.es"
            }
          ],
          restaurants: [
            {
              name: "Bar Casa Ricardo",
              type: "Casero Asturiano",
              specialty: "Pote asturiano (cocido local) e increíbles Carajitos del Profesor (dulce de avellana de Salas)",
              price: "10€ - 15€",
              desc: "Espectacular menú del peregrino de tres platos caseros tradicionales. Un trato tan entrañable que te hace sentir como en casa.",
              phone: "+34 985 83 01 22"
            }
          ]
        },
        {
          num: 3,
          start: "Salas",
          end: "Tineo",
          distance: 20.2,
          time: "5h 30m",
          difficulty: "Alta (por ascenso continuo)",
          terrain: "Senderos forestales arcillosos húmedos y pendientes pronunciadas.",
          summary: "Una hermosa etapa dominada por una subida constante y umbría rodeada de pinos y helechos gigantes paralelos al cañón del río Nonaya hasta alcanzar las verdes praderas elevadas de Tineo.",
          highlights: ["Senda fluvial y cascadas del río Nonaya", "Ermita del Viso", "Centro histórico de Tineo y vistas a la cordillera asturiana"],
          lodgings: [
            {
              name: "Albergue Mater Christi (Tineo)",
              type: "Albergue Privado Confort",
              price: "14€",
              desc: "Albergue moderno y de alta calidad con excelentes instalaciones de lavado, camas muy cómodas y hospitaleros sumamente atentos.",
              phone: "+34 985 80 15 15",
              web: "alberguematerchristi.com"
            }
          ],
          restaurants: [
            {
              name: "Mesón El Bodegón (Tineo)",
              type: "Taberna Rústica",
              specialty: "Chosco de Tineo (embutido tradicional curado de cerdo y pimentón) con patatas cocidas",
              price: "12€ - 18€",
              desc: "Un rincón de piedra tradicional para degustar el Chosco de Tineo original acompañado de sidra y sabrosos embutidos curados caseros.",
              phone: "+34 985 80 02 12"
            }
          ]
        },
        {
          num: 4,
          start: "Tineo",
          end: "Pola de Allande",
          distance: 28.2,
          time: "7h 30m",
          difficulty: "Alta",
          terrain: "Caminos de monte y senderos de montaña elevados.",
          summary: "Etapa larga y montañosa de gran belleza paisajística. Atraviesa el bellísimo e histórico Monasterio de Obona rodeado de tupidos robledales centenarios antes de descender de forma empinada a la pintoresca Pola de Allande.",
          highlights: ["Monasterio benedictino de Santa María la Real de Obona (siglo XII)", "Vistas panorámicas a la cordillera Cantábrica", "Palacio de Cienfuegos en Pola de Allande"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Pola de Allande",
              type: "Albergue Municipal",
              price: "8€",
              desc: "Situado al lado del río Nisón en un edificio de piedra medieval restaurado. Cocina completa, amplio salón y 30 plazas.",
              phone: "+34 985 80 70 00",
              web: "allande.es"
            }
          ],
          restaurants: [
            {
              name: "Restaurante La Nueva Allandesa",
              type: "Templo Gastronómico Asturiano",
              specialty: "Menú de especialidades celtas de Allande y requesón con miel artesana",
              price: "18€ - 22€",
              desc: "Cena icónica. Ofrecen comida casera colosal de cinco platos cocinados a fuego lento en cocina de carbón tradicional.",
              phone: "+34 985 80 70 27"
            }
          ]
        },
        {
          num: 5,
          start: "Pola de Allande",
          end: "La Mesa",
          distance: 22.8,
          time: "7h 00m",
          difficulty: "Muy Alta",
          terrain: "Senderos rocosos de alta montaña y pistas de pizarra.",
          summary: "La etapa reina asturiana. Un espectacular y durísimo ascenso rodeado de brezos y cabras montesas hasta la cumbre del Puerto del Palo (1146m). El posterior descenso a Montefurado y La Mesa regala paisajes salvajes inolvidables.",
          highlights: ["Ascensión y cumbre del Puerto del Palo (1.146m)", "La aldea prerromana de piedra de Montefurado (solo habita una persona)", "Capilla de La Mesa y vistas aéreas a los cañones fluviales"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de La Mesa",
              type: "Albergue Municipal",
              price: "8€",
              desc: "Un albergue rústico de piedra construido sobre las ruinas de una antigua escuela en esta recóndita aldea montañosa. Muy acogedor y silencioso con 14 plazas.",
              phone: "+34 985 80 70 00",
              web: "allande.es"
            }
          ],
          restaurants: [
            {
              name: "Cena Comunitaria en el Albergue Privado Miguelín",
              type: "Comunitaria / Casera",
              specialty: "Sopa casera caliente de verduras, guiso de carne de ternera y cuajada casera con miel",
              price: "12€",
              desc: "Al no haber tiendas en La Mesa, la cena comunitaria en el Hostal/Albergue Miguelín es la experiencia mágica para reunirse y reponer calorías compartiendo anécdotas bajo el cielo estrellado.",
              phone: "+34 985 97 90 07"
            }
          ]
        },
        {
          num: 6,
          start: "La Mesa",
          end: "Grandas de Salime",
          distance: 15.2,
          time: "4h 30m",
          difficulty: "Moderada (por bajada fuerte)",
          terrain: "Descensos de pizarra y pistas empinadas forestales.",
          summary: "Aunque corta en distancia, destaca por el vertiginoso y espectacular descenso de casi 900 metros hacia el imponente embalse del río Navia, cruzando su espectacular presa monumental antes de subir a Grandas de Salime.",
          highlights: ["Vistas aéreas al embalse de Salime", "Presa del Salime (monumento de ingeniería industrial de los años 50 con murales)", "Museo Etnográfico de Grandas de Salime"],
          lodgings: [
            {
              name: "Albergue Casa de Sabarís (Grandas)",
              type: "Albergue Privado Rústico",
              price: "15€",
              desc: "Albergue rústico lleno de encanto con un bonito jardín con hamacas ideales para descansar y chimenea interior para el invierno.",
              phone: "+34 985 62 70 01",
              web: "casasabaris.com"
            }
          ],
          restaurants: [
            {
              name: "A Reigada (Grandas)",
              type: "Cocina Tradicional",
              specialty: "Carne gobernada de ternera y tarta de galletas con chocolate casera",
              price: "12€ - 16€",
              desc: "Excelente restaurante con un patio interior muy acogedor, raciones muy consistentes e ingredientes cien por cien ecológicos de la zona.",
              phone: "+34 985 62 72 20"
            }
          ]
        },
        {
          num: 7,
          start: "Grandas de Salime",
          end: "A Fonsagrada",
          distance: 25.2,
          time: "6h 45m",
          difficulty: "Alta (por ascenso)",
          terrain: "Caminos de tierra ondulados y laderas de montaña elevadas.",
          summary: "Etapa de transición montañosa de Asturias a Galicia. Se cruza la frontera en el místico Puerto del Acebo (1030m), caminando por las cumbres de los montes gallegos hasta entrar en la montañosa villa de A Fonsagrada.",
          highlights: ["Cruce de la frontera en el Alto del Acebo", "Ermita abandonada de Santiago en el límite provincial", "La fuente milagrosa 'Fons Sacrata' en A Fonsagrada"],
          lodgings: [
            {
              name: "Albergue Cantábrico (A Fonsagrada)",
              type: "Albergue Privado Moderno",
              price: "14€",
              desc: "Muy nuevo y limpio con taquillas, tomas eléctricas en cada litera, cocina gigante y una sala de estar muy cálida con juegos de mesa.",
              phone: "+34 982 34 00 20",
              web: "alberguecantabrico.com"
            }
          ],
          restaurants: [
            {
              name: "Pulpería O Cantiño (A Fonsagrada)",
              type: "Pulpería de Montaña",
              specialty: "Pulpo a la gallega de A Fonsagrada (el más tierno de Galicia) servido sobre tabla de madera con patatas ('cachelos')",
              price: "15€ - 20€",
              desc: "Aunque en plena montaña a 950m de altitud, A Fonsagrada compite con Melide en tener el mejor pulpo gallego del mundo, cocido a la perfección en caldero de cobre tradicional.",
              phone: "+34 982 34 02 10"
            }
          ]
        },
        {
          num: 8,
          start: "A Fonsagrada",
          end: "O Cádavo",
          distance: 23.4,
          time: "6h 00m",
          difficulty: "Media-Alta",
          terrain: "Pistas y senderos forestales sube-y-baja constantes.",
          summary: "Recorre agrestes lomas montañosas gallegas desiertas, cruzando las imponentes ruinas de piedra del antiguo hospital medieval de peregrinos de Montouto al pie de misteriosos dólmenes neolíticos.",
          highlights: ["Ruinas del Real Hospital de Santiago de Montouto (siglo XIV)", "Dólmenes neolíticos de Montouto", "Capilla y entorno natural de Montouto"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de O Cádavo",
              type: "Albergue Público de Galicia",
              price: "10€",
              desc: "Albergue oficial con excelentes instalaciones acristaladas, cocina completa, comedor soleado y 40 plazas cómodas.",
              phone: "+34 982 35 21 00",
              web: "caminodesantiago.gal"
            }
          ],
          restaurants: [
            {
              name: "Mesón Posada Primitivo",
              type: "Tradicional de Montaña",
              specialty: "Chuletillas de cordero al romero y empanada gallega de bonito",
              price: "12€ - 16€",
              desc: "Excelente comida rústica en un salón cálido con gran chimenea, ofreciendo platos caseros con ingredientes frescos de producción propia.",
              phone: "+34 982 35 20 12"
            }
          ]
        },
        {
          num: 9,
          start: "O Cádavo",
          end: "Lugo",
          distance: 29.5,
          time: "7h 30m",
          difficulty: "Alta (por longitud)",
          terrain: "Caminos agrarios vecinales llanos y tramos pavimentados urbanos.",
          summary: "Una larga etapa que se despide de la montaña profunda astur-gallega para entrar en la majestuosa ciudad milenaria de Lugo. Acceso espectacular por sus imponentes e intactas murallas romanas declaradas Patrimonio de la Humanidad.",
          highlights: ["Las Murallas Romanas de Lugo (paseo peatonal superior completo)", "Catedral románico-gótica de Santa María de Lugo", "Plaza Mayor de Lugo y calles medievales de tapas"],
          lodgings: [
            {
              name: "Albergue de Peregrinos de Lugo",
              type: "Albergue Público",
              price: "10€",
              desc: "Ubicado dentro del majestuoso recinto amurallado romano en una casa tradicional de piedra del casco histórico. 40 plazas con excelente equipamiento.",
              phone: "+34 982 23 15 60",
              web: "caminodesantiago.gal"
            },
            {
              name: "Hotel Monumento Pazo de Orbán",
              type: "Hotel Monumento Histórico",
              price: "70€ - 90€",
              desc: "Elegante hotel rústico instalado en un majestuoso pazo gallego señorial del siglo XVIII, junto a la muralla romana, con todas las comodidades premium de primer nivel.",
              phone: "+34 982 24 02 17",
              web: "pazodeorban.es"
            }
          ],
          restaurants: [
            {
              name: "Restaurante Campos (Lugo)",
              type: "Templo Gastronómico Gallego",
              specialty: "Zamburiñas, empanada de pulpo, solomillo de ternera gallega y tarta de piñones",
              price: "25€ - 40€",
              desc: "Un clásico restaurante de alta cocina tradicional en la Plaza del Campo, famoso por sus mariscos soberbios del Cantábrico y carnes gallegas certificadas.",
              phone: "+34 982 22 97 43"
            },
            {
              name: "A Nosa Terra (Lugo)",
              type: "Taberna de Tapas",
              specialty: "Tapas gratis abundantes (oreja de cerdo cocida, zorza, patatas alioli) con tu copa de ribeiro",
              price: "5€ - 12€",
              desc: "La viva esencia de la cultura del tapeo de Lugo. En este local histórico te servirán espectaculares tapas tradicionales gratuitas de gran porción con cada bebida.",
              phone: "+34 982 25 10 20"
            }
          ]
        },
        {
          num: 10,
          start: "Lugo",
          end: "Melide",
          distance: 38.5,
          time: "9h 30m",
          difficulty: "Muy Alta (por distancia extrema)",
          terrain: "Caminos de tierra rurales llanos y corredoiras arboladas.",
          summary: "Una de las etapas más largas de toda la planificación. Transcurre por tranquilas sendas ganaderas de Lugo, uniendo el Camino Primitivo oficialmente con la autopista del Camino Francés en la histórica y pulpera villa de Melide.",
          highlights: ["El solitario puente romano de Ponte Ferreira", "Aldeas rurales ganaderas del interior gallego", "El punto de unión de los dos caminos en Melide"],
          lodgings: [
            {
              name: "Albergue Pereiro (Melide)",
              type: "Albergue Privado Premium",
              price: "15€",
              desc: "Instalaciones de primer nivel muy confortables y limpias en el centro de Melide, con amplias salas comunes y un ambiente excelente.",
              phone: "+34 981 50 78 90",
              web: "alberguepereiro.com"
            }
          ],
          restaurants: [
            {
              name: "Pulpería Ezequiel",
              type: "Pulpería Legendaria del Camino",
              specialty: "Pulpo a la gallega supremo cocido en olla de cobre tradicional y vino de la casa en taza de loza",
              price: "14€ - 20€",
              desc: "Parada obligada. El restaurante de pulpo más famoso de todo el Camino de Santiago. Compartir mesa rústica con peregrinos de todo el planeta es inolvidable.",
              phone: "+34 981 50 53 14"
            }
          ]
        },
        {
          num: 11,
          start: "Melide",
          end: "Santiago de Compostela",
          distance: 53.0,
          time: "Dos Jornadas (Melide -> Arzúa -> O Pedrouzo -> Santiago)",
          difficulty: "Media",
          terrain: "Colinas gallegas y frondosas corredoiras forestales.",
          summary: "Un tramo final glorioso. Tras unirse al flujo masivo del Camino Francés en Melide, transcurre a través de los hermosos valles de Arzúa y los espectaculares bosques aromáticos de eucaliptos hacia el Obradoiro.",
          highlights: ["Puente medieval de Ribadiso", "Bosques aromáticos de eucaliptos gigantes de O Pedrouzo", "La triunfal y emotiva entrada por los soportales medievales del Obradoiro"],
          lodgings: [
            {
              name: "Hospedería San Martín Pinario",
              type: "Hospedería Monástica Monumental",
              price: "60€ - 85€",
              desc: "Una experiencia inigualable en un monasterio del siglo XVI con claustros de piedra históricos y una solemne paz frente al mismísimo Obradoiro.",
              phone: "+34 981 56 02 62",
              web: "sanmartinpinario.eu"
            }
          ],
          restaurants: [
            {
              name: "Restaurante O Gato Negro",
              type: "Taberna Tradicional Gallega",
              specialty: "Mejillones cocidos al ribeiro, pulpo á feira, empanada de millo con bacallao",
              price: "15€ - 25€",
              desc: "La taberna medieval más pintoresca, mítica e intacta de Santiago de Compostela, escondida en un callejón empedrado.",
              phone: "+34 981 58 31 05"
            }
          ]
        }
      ]
    }
  ],

  experienceCards: [
    {
      id: "credencial",
      title: "La Credencial y los Sellos",
      category: "preparacion",
      icon: "passport",
      highlight: "El diario de ruta del peregrino",
      desc: "La credencial es tu 'pasaporte' de peregrino. Debes sellarla al menos dos veces al día en los últimos 100km (en albergues, iglesias, ayuntamientos o incluso tabernas) para certificar tu paso y obtener la Compostela al llegar.",
      details: "Se puede obtener en iglesias autorizadas, asociaciones de amigos del camino o albergues oficiales al inicio del viaje por apenas 2€. Además de darte acceso a la red de albergues públicos, los 'sellos' son la mejor colección de memorias físicas de tu camino, plasmando cada parada de tu aventura.",
      tip: "Guárdala en una funda plástica hermética en el bolsillo de fácil acceso de tu mochila. Si se moja con la lluvia de Galicia, tus sellos se correrán."
    },
    {
      id: "pies",
      title: "El Cuidado Sagrado de los Pies",
      category: "fisico",
      icon: "socks",
      highlight: "Doble calcetín y vaselina",
      desc: "Tus pies son tu motor. El 90% de los peregrinos sufre ampollas por fricción y humedad. La clave del éxito es la prevención diaria antes del primer paso.",
      details: "El ritual consiste en: 1) Untar tus pies con vaselina o crema anti-rozaduras cada mañana antes de caminar. 2) Utilizar calcetines de senderismo de lana merino sin costuras (evita el algodón). 3) Muchos peregrinos usan doble calcetín: uno fino de licra muy pegado y uno grueso para absorber el impacto y la fricción.",
      tip: "Durante los descansos largos en ruta, quítate las botas y los calcetines y deja secar tus pies al aire a la sombra. El pie seco no genera ampollas."
    },
    {
      id: "cruz-ferro",
      title: "El Ritual de la Cruz de Ferro",
      category: "mistica",
      icon: "cross",
      highlight: "Soltar la piedra del pasado",
      desc: "En el punto más alto del Camino Francés (1500m), una modesta cruz de hierro corona una enorme colina de piedras acumuladas por miles de peregrinos a lo largo de los siglos.",
      details: "La milenaria tradición consiste en traer una pequeña piedra de tu lugar de origen. Al llegar a los pies de la Cruz de Ferro, te colocas de espaldas y la arroyas a la colina del monte. Este acto simboliza desprenderse de las cargas emocionales, miedos o dolores del pasado, saliendo de allí espiritualmente más ligero.",
      tip: "Elige la piedra en tu casa con intención reflexiva antes de iniciar el viaje. Debe caber en tu mano y viajar contigo en tu mochila durante todo el camino."
    },
    {
      id: "menu-peregrino",
      title: "El Menú del Peregrino",
      category: "gastronomia",
      icon: "utensils",
      highlight: "Cena de hermandad en comunidad",
      desc: "Casi todas las tabernas de los caminos ofrecen el 'Menú del Peregrino'. Por unos 10€ a 15€, incluye dos platos abundantes, postre, pan, agua y una botella de vino de la casa.",
      details: "Los platos suelen ser tradicionales y muy consistentes: ensalada mixta, pasta o lentejas de primero; carnes locales a la brasa, trucha con jamón o pescados de segundo. Es un factor social clave: cenarás compartiendo mesas de madera comunitaria con peregrinos de Alemania, Corea, Brasil o EE.UU.",
      tip: "Busca restaurantes con letreros de piedra antiguos apartados 100m del camino oficial. La comida suele ser más casera e infinitamente mejor."
    },
    {
      id: "botafumeiro",
      title: "El Botafumeiro de la Catedral",
      category: "mistica",
      icon: "church",
      highlight: "El incensario volador gigante",
      desc: "El Botafumeiro es un inmenso incensario de latón bañado en plata de 1.5 metros de alto y 53 kg de peso que vuela por el crucero de la Catedral de Santiago.",
      details: "Es tirado por ocho hombres llamados 'tiraboleiros' mediante un complejo sistema de poleas, alcanzando una velocidad de 68 km/h y una altura de 21 metros rozando la bóveda catedralicia. Históricamente se usaba en el año jacobeo o días festivos, y tenía la función práctica de purificar el aire de la catedral repleta de peregrinos sudorosos y enfermos.",
      tip: "Puedes asistir a la Misa del Peregrino oficial todos los días a las 12:00 y 19:30. Llegar con 45 minutos de antelación es crucial para conseguir asiento."
    },
    {
      id: "flecha-amarilla",
      title: "La Flecha Amarilla y la Concha",
      category: "mistica",
      icon: "arrow-up",
      highlight: "Los faros protectores de tu viaje",
      desc: "No necesitas GPS en el Camino. Las icónicas flechas amarillas pintadas a mano en árboles, piedras y fachadas, junto a los mojones de piedra de la vieira, te guiarán fielmente.",
      details: "La flecha amarilla fue ideada en los años 80 por el cura Elías Valiña de O Cebreiro, quien recorrió la ruta pintando a mano con restos de pintura sobrantes de obras viales. La vieira de bronce o piedra (concha de Santiago) marca la dirección correcta y su diseño de radios representa todas las rutas europeas confluyendo en la meta.",
      tip: "Si pasas más de 10 minutos caminando sin ver una sola flecha amarilla o marca de concha, detente y regresa al último mojón de piedra conocido."
    },
    {
      id: "abrazo-apostol",
      title: "El Abrazo al Apóstol",
      category: "rituales",
      icon: "users",
      highlight: "La gran culminación medieval",
      desc: "El ritual definitivo del peregrino al entrar a la Catedral de Santiago. Consiste en subir unas estrechas escaleras de piedra medievales situadas detrás del Altar Mayor.",
      details: "Allí te situarás justo detrás de la imponente estatua dorada románica del Apóstol Santiago para rodearla con tus brazos y darle un fuerte abrazo por la espalda, susurrándole unas palabras de agradecimiento por el viaje o un deseo personal secreto. Posteriormente, se baja a la cripta de mármol para ver el cofre de plata donde descansan sus restos.",
      tip: "Las colas pueden ser de varias horas en verano. Entrar en horario de cena (de 18:30 a 20:00) suele ser el momento ideal y más despejado."
    },
    {
      id: "equipaje-10",
      title: "La Regla de Oro del 10%",
      category: "preparacion",
      icon: "hiking",
      highlight: "Menos es más libertad",
      desc: "El error número uno del peregrino principiante es llevar demasiadas cosas 'por si acaso'. La mochila no debe pesar nunca más del 10% de tu peso corporal total.",
      details: "Si pesas 70 kg, tu mochila cargada no debe superar en ningún caso los 7 kg. Llevarás apenas 2-3 mudas de ropa técnica (se lava cada día al llegar al albergue), un calzado de descanso para la tarde, saco de dormir ligero, aseo básico e impermeable. El peso excesivo destruye rodillas y pies en etapas largas.",
      tip: "Pon todo sobre tu cama antes de salir. Descarta la mitad de las cosas. Si te falta algo básico, los caminos están repletos de tiendas de senderismo."
    }
  ],

  packingList: [
    { name: "Mochila ergonómica (35-45 Litros)", category: "equipo", weight: 1200, essential: true, tip: "Debe tener cinturón lumbar acolchado de alta calidad para desviar el peso de los hombros a las caderas." },
    { name: "Zapatillas o botas de trail running rodadas", category: "calzado", weight: 900, essential: true, tip: "NUNCA las estrenes en el Camino. Deben estar caminadas al menos 100 kilómetros antes." },
    { name: "Saco de dormir ligero / sábana (verano)", category: "equipo", weight: 700, essential: true, tip: "Muchos albergues proporcionan sábanas desechables pero el saco es obligatorio para el frío nocturno." },
    { name: "Sandalias de descanso o chanclas de ducha", category: "calzado", weight: 300, essential: true, tip: "Obligatorio para la ducha de albergues comunitarios y para ventilar el pie en la tarde." },
    { name: "2 Camisetas técnicas transpirables", category: "ropa", weight: 250, essential: true, tip: "Poliéster o lana merino. Se lavan en 5 minutos al llegar y se secan al aire durante la noche." },
    { name: "2 Calcetines técnicos de lana merino (anti-ampollas)", category: "ropa", weight: 120, essential: true, tip: "Sin costuras. La lana merino mantiene el pie seco regulando la temperatura." },
    { name: "Chubasquero ligero o Poncho impermeable", category: "ropa", weight: 250, essential: true, tip: "Imprescindible, especialmente en Galicia. El poncho cubre también tu mochila por completo." },
    { name: "Pantalón técnico desmontable", category: "ropa", weight: 350, essential: true, tip: "Te da flexibilidad para mañanas frescas y tardes soleadas muy calurosas." },
    { name: "Crema de vaselina pura (anti-rozaduras)", category: "higiene", weight: 100, essential: true, tip: "Se aplica generosamente cada mañana en pies, dedos e ingles." },
    { name: "Botiquín: Compeed (apositos de gel), aguja e hilo", category: "higiene", weight: 150, essential: true, tip: "La aguja e hilo de coser se usan para atravesar y vaciar el líquido de las ampollas drenándolas." },
    { name: "Jabón Lagarto / Pastilla para lavar ropa", category: "higiene", weight: 120, essential: false, tip: "Sirve para lavar tu ropa técnica a mano en las piletas exteriores de los albergues." },
    { name: "Toalla de microfibra de secado rápido", category: "higiene", weight: 180, essential: true, tip: "Ligera, ocupa poquísimo espacio y se seca en cuestión de minutos colgada tras la ducha." },
    { name: "Cargador móvil de carga rápida y Powerbank de 10.000mAh", category: "electrónica", weight: 280, essential: true, tip: "Los enchufes en albergues públicos son escasos. La batería externa te salvará en etapas largas." },
    { name: "Credencial Peregrina, DNI/Pasaporte y Tarjeta Sanitaria", category: "docs", weight: 80, essential: true, tip: "Los documentos más valiosos. Llévalos siempre contigo, incluso al salir a cenar o ir al baño." },
    { name: "Linterna frontal de cabeza", category: "equipo", weight: 90, essential: true, tip: "Indispensable para organizar tu mochila por la mañana a las 5:00 AM en el albergue sin despertar a nadie." },
    { name: "Cantimplora o bolsa de agua camelbak (1.5 Litros)", category: "equipo", weight: 180, essential: true, tip: "Mantente hidratado constantemente entre fuentes oficiales del camino." }
  ]
};

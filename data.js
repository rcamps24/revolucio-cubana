const GAME_DATA = {
    initialStats: { support: 60, economy: 50, usaRelation: 40, ussrRelation: 10 },
    events: [
        {
            id: 1,
            title: "L'Asalt a la Caserna Moncada",
            date: "26 de juliol, 1953",
            description: "Has decidit atacar la segona fortalesa militar de Cuba. El pla és prendre les armes i cridar el poble a la rebel·lió.",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Moncada_Assault_1953.jpg",
            choices: [
                {
                    text: "Atacar per sorpresa (Històrica)",
                    consequenceText: "Militarment és un desastre amb 61 baixes rebels, però la teva figura esdevé un símbol nacional de lluita contra la dictadura.",
                    effects: { support: 15, economy: 0, usaRelation: -5, ussrRelation: 0 }
                },
                {
                    text: "Cancel·lar l'operació per manca de mitjans",
                    consequenceText: "Evites les morts, però el moviment revolucionari perd impuls i es dissol en la irrellevància política.",
                    effects: { support: -20, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Buscar una aliança política amb els Ortodoxos",
                    consequenceText: "Guanyes respectabilitat política, però perds el control de l'agenda revolucionària en favor dels moderats.",
                    effects: { support: 5, economy: 0, usaRelation: 5, ussrRelation: 0 }
                },
                {
                    text: "Realitzar sabotatges menors a infraestructures",
                    consequenceText: "Causes molèsties al règim però no aconsegueixes despertar la consciència nacional. Se't considera un simple vàndal.",
                    effects: { support: -5, economy: -5, usaRelation: -5, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 2,
            title: "El Judici: La història m'absoldrà",
            date: "Setembre, 1953",
            description: "Estàs davant el tribunal. Pots fer una defensa jurídica tècnica o un al·legat polític contra Batista.",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Fidel_Castro_en_el_juicio_del_Moncada.jpg",
            choices: [
                {
                    text: "Pronunciar un al·legat polític radical (Històrica)",
                    consequenceText: "El teu discurs es converteix en el programa del Moviment 26 de Juliol, guanyant una popularitat immensa malgrat la condemna de 15 anys.",
                    effects: { support: 20, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Centrar-se en una defensa tècnica legal",
                    consequenceText: "Aconsegueixes una reducció de pena, però perds l'oportunitat d'inspirar al poble. Ets vist com un advocat, no com un líder.",
                    effects: { support: -5, economy: 0, usaRelation: 5, ussrRelation: 0 }
                },
                {
                    text: "Negar totes les acusacions",
                    consequenceText: "La mentida és òbvia i perds credibilitat. Se't condemna igualment sense haver deixat llegat.",
                    effects: { support: -15, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Negociar amb el jutge una pena menor",
                    consequenceText: "Se't percep com un covard que pacta amb la dictadura. El moviment mor abans de començar.",
                    effects: { support: -30, economy: 0, usaRelation: 10, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 3,
            title: "Amnistia i Exili",
            date: "Maig, 1955",
            description: "Batista signa l'amnistia per pressió popular. Quina és l'estratègia a seguir?",
            image: "https://upload.wikimedia.org/wikipedia/commons/d/df/Fidel_Castro_Presidio_Modelo.jpg",
            choices: [
                {
                    text: "Exili a Mèxic per preparar la guerrilla (Històrica)",
                    consequenceText: "A Mèxic coneixes el Che Guevara i organitzes l'expedició del Granma, mantenint viva la flama revolucionària des de l'exterior.",
                    effects: { support: 10, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Quedar-se a Cuba i fer oposició legal",
                    consequenceText: "Ets constantment vigilat i amenaçat. La teva capacitat d'acció és nul·la dins del sistema repressiu.",
                    effects: { support: 5, economy: 0, usaRelation: 5, ussrRelation: 0 }
                },
                {
                    text: "Organitzar una cèl·lula terrorista urbana",
                    consequenceText: "La violència als carrers aliena a la classe mitjana i dona excuses a Batista per a una repressió brutal.",
                    effects: { support: -10, economy: -5, usaRelation: -10, ussrRelation: 0 }
                },
                {
                    text: "Abandonar la política i exiliar-se a Miami",
                    consequenceText: "La revolució s'acaba per a tu. Et converteixes en un exiliat més sense influència.",
                    effects: { support: -50, economy: 0, usaRelation: 20, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 4,
            title: "L'expedició del Granma",
            date: "Desembre, 1956",
            description: "El iot Granma arriba a Cuba, però el desembarcament és detectat per l'aviació de Batista.",
            image: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Granma_yacht.jpg",
            choices: [
                {
                    text: "Refugiar-se a la Sierra Maestra (Històrica)",
                    consequenceText: "De 82 guerrillers només en sobreviuen uns 12 o 20, però el nucli rebel s'estableix a les muntanyes.",
                    effects: { support: -5, economy: -5, usaRelation: -5, ussrRelation: 0 }
                },
                {
                    text: "Intentar prendre una ciutat costanera",
                    consequenceText: "L'exèrcit us envolta fàcilment en terreny obert. La totalitat de l'expedició és aniquilada.",
                    effects: { support: -40, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Dispersar-se completament i amagar-se",
                    consequenceText: "Es perd la cohesió de grup. Molts són capturats individualment, la guerrilla no s'arriba a formar.",
                    effects: { support: -20, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Rendir-se per salvar la vida",
                    consequenceText: "Batista utilitza la teva rendició com a propaganda final. La revolució ha mort.",
                    effects: { support: -60, economy: 5, usaRelation: 10, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 5,
            title: "Entrevista amb Herbert Matthews",
            date: "Febrer, 1957",
            description: "Un periodista del New York Times vol entrevistar-te per confirmar que la guerrilla és real.",
            image: "https://upload.wikimedia.org/wikipedia/commons/0/02/Fidel_Castro_Sierra_Maestra_1957.jpg",
            choices: [
                {
                    text: "Projectar una imatge de líder demòcrata (Històrica)",
                    consequenceText: "L'article genera una gran simpatia internacional i als EUA, desmentint la propaganda de Batista sobre la teva mort.",
                    effects: { support: 15, economy: 0, usaRelation: 15, ussrRelation: 0 }
                },
                {
                    text: "Declarar obertament la ideologia comunista",
                    consequenceText: "Espantes als EUA i a la classe mitjana cubana prematurament. Batista rep més ajuda militar.",
                    effects: { support: -10, economy: 0, usaRelation: -20, ussrRelation: 10 }
                },
                {
                    text: "Rebutjar l'entrevista per seguretat",
                    consequenceText: "El món segueix creient que estàs mort. Perds una oportunitat d'or de propaganda internacional.",
                    effects: { support: -5, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Segrestar el periodista per demanar rescat",
                    consequenceText: "Un error fatal. La premsa internacional et condemna com a bandit i perds tota legitimitat.",
                    effects: { support: -30, economy: 0, usaRelation: -40, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 6,
            title: "Batalla de Santa Clara",
            date: "Desembre, 1958",
            description: "El Che Guevara lidera l'atac contra un tren blindat que porta reforços a l'exèrcit de Batista.",
            choices: [
                {
                    text: "Atacar el tren blindat (Històrica)",
                    consequenceText: "La victòria a Santa Clara és el cop final. Batista s'adona que ha perdut i fuig de Cuba la nit de Cap d'Any.",
                    effects: { support: 25, economy: -10, usaRelation: -10, ussrRelation: 0 }
                },
                {
                    text: "Evitar el combat i avançar cap a l'Havana",
                    consequenceText: "Deixes un contingent enemic fort a la rereguarda. La guerra s'allarga mesos amb més sang.",
                    effects: { support: -5, economy: -15, usaRelation: -5, ussrRelation: 0 }
                },
                {
                    text: "Negociar una treva amb els generals",
                    consequenceText: "Es forma una junta militar mixta. Batista marxa, però l'exèrcit manté el poder. Revolució a mitges.",
                    effects: { support: -15, economy: 5, usaRelation: 10, ussrRelation: 0 }
                },
                {
                    text: "Esperar reforços de l'orient",
                    consequenceText: "Es perd el moment psicològic. Batista aprofita per reorganitzar-se i la guerra continua indefinidament.",
                    effects: { support: -10, economy: -10, usaRelation: 0, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 7,
            title: "El Triomf de la Revolució",
            date: "1 de gener, 1959",
            description: "Entres a l'Havana. Cal establir un govern que agrupi les forces anti-batistianes.",
            choices: [
                {
                    text: "Nomenar Manuel Urrutia com a president (Històrica)",
                    consequenceText: "Urrutia representa el sector moderat, cosa que calma inicialment els EUA, tot i que tu mantens el control militar.",
                    effects: { support: 20, economy: 10, usaRelation: 10, ussrRelation: 0 }
                },
                {
                    text: "Assumir directament la presidència",
                    consequenceText: "Els EUA es mostren recelosos immediatament. Els sectors liberals es senten desplaçats des del primer dia.",
                    effects: { support: 15, economy: 5, usaRelation: -5, ussrRelation: 0 }
                },
                {
                    text: "Convocar eleccions immediates",
                    consequenceText: "El caos és total. Els partits vells es reorganitzen i la revolució perd la capacitat de fer canvis profunds.",
                    effects: { support: 5, economy: 0, usaRelation: 20, ussrRelation: 0 }
                },
                {
                    text: "Declarar una dictadura del proletariat",
                    consequenceText: "Provoca una guerra civil immediata amb els sectors moderats i una intervenció ràpida dels EUA.",
                    effects: { support: -10, economy: -20, usaRelation: -50, ussrRelation: 10 }
                }
            ]
        },
        {
            id: 8,
            title: "Judicis de La Cabaña",
            date: "Gener, 1959",
            description: "El poble demana justícia contra els torturadors de la dictadura. Cal decidir el rigor dels tribunals.",
            choices: [
                {
                    text: "Executar els criminals de guerra (Històrica)",
                    consequenceText: "S'afusellen 550 col·laboradors de Batista. Guanyes el suport de les víctimes però la premsa nord-americana comença a titllar-te de dictador.",
                    effects: { support: 15, economy: 0, usaRelation: -25, ussrRelation: 5 }
                },
                {
                    text: "Presó perpètua per als culpables",
                    consequenceText: "Satisfàs la justícia sense vessar sang, però els sectors més radicals exigeixen 'paredón' i et veuen tou.",
                    effects: { support: 5, economy: 0, usaRelation: -5, ussrRelation: 0 }
                },
                {
                    text: "Amnistia general per la reconciliació",
                    consequenceText: "Les víctimes de Batista se senten traïdes. La ira popular esclata contra el teu nou govern.",
                    effects: { support: -40, economy: 0, usaRelation: 15, ussrRelation: 0 }
                },
                {
                    text: "Entregar-los a tribunals internacionals",
                    consequenceText: "El procés és lent i burocràtic. Perds sobirania i el poble perd la paciència.",
                    effects: { support: -10, economy: 0, usaRelation: 5, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 9,
            title: "La Llei de Reforma Agrària",
            date: "Maig, 1959",
            description: "Signes la llei que prohibeix el latifundi i reparteix la terra entre els camperols.",
            choices: [
                {
                    text: "Expropiar les terres de les companyies dels EUA (Històrica)",
                    consequenceText: "Els camperols pobres t'adoren, però els EUA consideren l'expropiació un atac directe als seus interessos econòmics.",
                    effects: { support: 20, economy: -10, usaRelation: -30, ussrRelation: 10 }
                },
                {
                    text: "Reforma moderada amb altes indemnitzacions",
                    consequenceText: "El cost econòmic és inassumible per a l'estat. El canvi és massa lent per als camperols.",
                    effects: { support: -5, economy: -25, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "No tocar les propietats nord-americanes",
                    consequenceText: "La reforma és un frau. Els camperols segueixen sense terra i la teva promesa revolucionària es trenca.",
                    effects: { support: -30, economy: 10, usaRelation: 10, ussrRelation: 0 }
                },
                {
                    text: "Col·lectivització forçosa estil soviètic",
                    consequenceText: "La producció agrícola cau en picat per la desorganització. El descontentament es dispara al camp.",
                    effects: { support: -20, economy: -30, usaRelation: -20, ussrRelation: 20 }
                }
            ]
        },
        {
            id: 10,
            title: "Nacionalització de Refineries",
            date: "Juny, 1960",
            description: "Les petrolieres dels EUA es neguen a processar el petroli comprat a l'URSS.",
            choices: [
                {
                    text: "Intervenir i nacionalitzar les refineries (Històrica)",
                    consequenceText: "EUA respon cancel·lant la quota sucrera i l'URSS es compromet a comprar tot el sucre cubà per salvar la teva economia.",
                    effects: { support: 10, economy: -20, usaRelation: -35, ussrRelation: 30 }
                },
                {
                    text: "Cedir i no comprar petroli soviètic",
                    consequenceText: "Et quedes sense energia barata i mostres debilitat davant les empreses estrangeres.",
                    effects: { support: -15, economy: -10, usaRelation: 5, ussrRelation: -10 }
                },
                {
                    text: "Negociar un preu més alt amb les refineries",
                    consequenceText: "L'economia es ressent pels costos energètics. La població comença a notar la inflació.",
                    effects: { support: -5, economy: -15, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Comprar refinaries europees de segona mà",
                    consequenceText: "Una solució tècnica inviable a curt termini. El país es paralitza per falta de combustible.",
                    effects: { support: -25, economy: -40, usaRelation: 0, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 11,
            title: "Ruptura de Relacions amb EUA",
            date: "Gener, 1961",
            description: "Eisenhower trenca relacions i imposa un embargo comercial sever.",
            choices: [
                {
                    text: "Cercar l'aliança total amb el bloc socialista (Històrica)",
                    consequenceText: "Cuba es converteix en un satèl·lit econòmic de l'URSS, depenent totalment de les seves subvencions.",
                    effects: { support: 5, economy: -15, usaRelation: -40, ussrRelation: 35 }
                },
                {
                    text: "Intentar una posició de 'No Alineats' real",
                    consequenceText: "Quedes aïllat. Sense el mercat dels EUA ni l'ajuda de l'URSS, l'economia col·lapsa ràpidament.",
                    effects: { support: -20, economy: -50, usaRelation: -20, ussrRelation: 0 }
                },
                {
                    text: "Suplicar la represa de relacions",
                    consequenceText: "És vist com una rendició incondicional. La dignitat nacional queda ferida de mort.",
                    effects: { support: -40, economy: 10, usaRelation: 10, ussrRelation: -10 }
                },
                {
                    text: "Buscar aliats a Amèrica Llatina",
                    consequenceText: "La majoria de països, pressionats per l'OEA i els EUA, et giren l'esquena. L'ajuda és insuficient.",
                    effects: { support: 0, economy: -30, usaRelation: -20, ussrRelation: 5 }
                }
            ]
        },
        {
            id: 12,
            title: "Campanya d'Alfabetització",
            date: "1961",
            description: "Mobilitzes 100.000 joves per erradicar l'analfabetisme a tot el país.",
            choices: [
                {
                    text: "Declarar Cuba 'Territori lliure d'analfabetisme' (Històrica)",
                    consequenceText: "Aconsegueixes un èxit social reconegut per la UNESCO que referma la lleialtat del poble cap a la Revolució.",
                    effects: { support: 25, economy: -10, usaRelation: 0, ussrRelation: 10 }
                },
                {
                    text: "Utilitzar recursos només per a educació superior",
                    consequenceText: "Creas una elit educada però la massa rural continua oblidada. La desigualtat es manté.",
                    effects: { support: -10, economy: 5, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Postposar la campanya per estalviar",
                    consequenceText: "L'entusiasme revolucionari decau. Les promeses socials no es compleixen.",
                    effects: { support: -15, economy: 10, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Adotctrinar políticament en lloc d'educar",
                    consequenceText: "La població aprèn consignes però no cultura real. El ressentiment creix a llarg termini.",
                    effects: { support: -5, economy: -5, usaRelation: -5, ussrRelation: 10 }
                }
            ]
        },
        {
            id: 13,
            title: "Invasió de Bahia de Cochinos",
            date: "Abril, 1961",
            description: "Un exèrcit d'exiliats armats per la CIA desembarca a Playa Girón per derrocar-te.",
            choices: [
                {
                    text: "Mobilització total i derrota en 72 hores (Històrica)",
                    consequenceText: "La victòria militar humilia Kennedy i et permet consolidar el control absolut de l'illa sense oposició interna.",
                    effects: { support: 30, economy: -5, usaRelation: -45, ussrRelation: 20 }
                },
                {
                    text: "Demanar intervenció directa soviètica",
                    consequenceText: "L'URSS intervé, però això provoca una escalada que podria portar a la III Guerra Mundial immediatament.",
                    effects: { support: -10, economy: 0, usaRelation: -60, ussrRelation: 40 }
                },
                {
                    text: "Negociar amb els invasors",
                    consequenceText: "Mostres debilitat. Els invasors guanyen temps i estableixen un cap de pont. El govern perilla.",
                    effects: { support: -30, economy: -10, usaRelation: -10, ussrRelation: 0 }
                },
                {
                    text: "Retirar-se a les muntanyes i iniciar guerra de guerrilles",
                    consequenceText: "Cedeixes l'Havana i el poder estatal. Tornes a la casella de sortida de 1956.",
                    effects: { support: -50, economy: -50, usaRelation: -20, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 14,
            title: "Proclamació del Socialisme",
            date: "16 d'abril, 1961",
            description: "Abans del combat a Girón, has de definir el rumb de la Revolució.",
            choices: [
                {
                    text: "Declarar la Revolució Marxista-Leninista (Històrica)",
                    consequenceText: "Elimines les ambigüitats; Cuba s'integra oficialment en la Guerra Freda com l'aliat caribeny de l'URSS.",
                    effects: { support: 15, economy: 0, usaRelation: -15, ussrRelation: 40 }
                },
                {
                    text: "Mantenir l'ambigüitat ideològica",
                    consequenceText: "Ni l'URSS es fia de tu per protegir-te, ni els EUA deixen d'atacar-te. Et quedes sol.",
                    effects: { support: -5, economy: 0, usaRelation: -5, ussrRelation: -10 }
                },
                {
                    text: "Declarar una socialdemocràcia neutral",
                    consequenceText: "Els EUA no s'ho creuen i continuen l'atac. Els sectors radicals interns et consideren un traïdor.",
                    effects: { support: -20, economy: 0, usaRelation: -10, ussrRelation: -20 }
                },
                {
                    text: "Renunciar al poder per evitar el conflicte",
                    consequenceText: "La revolució s'acaba sense pena ni glòria. Els exiliats tornen i recuperen les seves propietats.",
                    effects: { support: -80, economy: 10, usaRelation: 30, ussrRelation: -30 }
                }
            ]
        },
        {
            id: 15,
            title: "Crisi dels Missils",
            date: "Octubre, 1962",
            description: "L'URSS ha instal·lat missils nuclears a l'illa. EUA estableix un bloqueig naval.",
            choices: [
                {
                    text: "Acceptar la retirada dels missils per la pau",
                    consequenceText: "L'acord entre Kennedy i Kruisxov evita la guerra però et sents utilitzat per les superpotències al no ser consultat.",
                    effects: { support: -10, economy: 5, usaRelation: 15, ussrRelation: -25 }
                },
                {
                    text: "Disparar els missils antiaeris contra avions EUA",
                    consequenceText: "Sobrevola un U-2 i l'enderroques. La tensió es dispara al màxim, la invasió nord-americana és imminent.",
                    effects: { support: 10, economy: -10, usaRelation: -80, ussrRelation: 10 }
                },
                {
                    text: "Negar-se a que retirin els missils",
                    consequenceText: "T'enfrontes a l'URSS. Et retiren el suport econòmic i militar. Quedes totalment indefens.",
                    effects: { support: 5, economy: -30, usaRelation: -50, ussrRelation: -60 }
                },
                {
                    text: "Demanar un atac nuclear preventiu",
                    consequenceText: "Kruisxov et considera un boig perillós i t'aparta de les decisions. Quedes marginat internacionalment.",
                    effects: { support: -20, economy: 0, usaRelation: -100, ussrRelation: -40 }
                }
            ]
        },
        {
            id: 16,
            title: "Fundació del Partit Comunista",
            date: "Octubre, 1965",
            description: "Unifiques totes les forces en el Partit Comunista de Cuba (PCC).",
            choices: [
                {
                    text: "Establir el model de partit únic (Històrica)",
                    consequenceText: "Es formalitza el control total de l'estat i s'elimina el pluralisme polític d'acord amb el model soviètic.",
                    effects: { support: 10, economy: 0, usaRelation: -5, ussrRelation: 30 }
                },
                {
                    text: "Permetre faccions internes dins el partit",
                    consequenceText: "El debat intern debilita la línia oficial. L'URSS veu amb mals ulls la falta de disciplina.",
                    effects: { support: 5, economy: 0, usaRelation: 0, ussrRelation: -10 }
                },
                {
                    text: "Crear un sistema multipartidista socialista",
                    consequenceText: "L'experiment democràtic fracassa per les ingerències externes i la falta de cultura democràtica.",
                    effects: { support: 0, economy: 0, usaRelation: 5, ussrRelation: -30 }
                },
                {
                    text: "Militaritzar el govern sense partit",
                    consequenceText: "Es crea una dictadura militar pura. Es perd la base ideològica i el suport intel·lectual.",
                    effects: { support: -15, economy: -5, usaRelation: -10, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 17,
            title: "L'Ofensiva Revolucionària",
            date: "1968",
            description: "Nacionalitzes fins i tot els petits negocis particulars per eliminar qualsevol rastre de capitalisme.",
            choices: [
                {
                    text: "Estatitzar tota l'economia (Històrica)",
                    consequenceText: "L'Estat ho controla tot, però la burocràcia creix i l'escassetat de productes de consum es fa crònica.",
                    effects: { support: -10, economy: -25, usaRelation: 0, ussrRelation: 15 }
                },
                {
                    text: "Permetre la petita propietat privada",
                    consequenceText: "L'economia és més dinàmica i hi ha menys escassetat, però els 'purs' t'acusen de revisionisme.",
                    effects: { support: 10, economy: 10, usaRelation: 0, ussrRelation: -10 }
                },
                {
                    text: "Implantar l'autogestió obrera",
                    consequenceText: "Un model tipus iugoslau. No agrada a l'URSS però augmenta la motivació dels treballadors.",
                    effects: { support: 15, economy: 5, usaRelation: 0, ussrRelation: -20 }
                },
                {
                    text: "Liberalitzar el comerç minorista",
                    consequenceText: "Sorgeix una classe mitjana comerciant que comença a demanar canvis polítics.",
                    effects: { support: 5, economy: 15, usaRelation: 5, ussrRelation: -15 }
                }
            ]
        },
        {
            id: 18,
            title: "La Zafra dels Deu Milions",
            date: "1970",
            description: "Mobilitzes tot el país per produir 10 milions de tones de sucre i pagar el deute amb l'URSS.",
            choices: [
                {
                    text: "Mobilització total per al tall de canya (Històrica)",
                    consequenceText: "El fracàs en l'objectiu causa una profunda derrota moral i desarticula la resta de sectors industrials del país.",
                    effects: { support: -20, economy: -30, usaRelation: 0, ussrRelation: 5 }
                },
                {
                    text: "Fixar un objectiu realista de 6 milions",
                    consequenceText: "S'assoleix l'objectiu sense destrossar l'economia. No hi ha èpica, però hi ha eficiència.",
                    effects: { support: 5, economy: 10, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Demanar una quitança del deute a l'URSS",
                    consequenceText: "Brezhnev accepta a canvi de més bases militars i control polític. Més pèrdua de sobirania.",
                    effects: { support: -5, economy: 5, usaRelation: -10, ussrRelation: 20 }
                },
                {
                    text: "Diversificar l'economia en lloc del sucre",
                    consequenceText: "Una estratègia a llarg termini correcta, però a curt termini no tens divises i pateixes escassetat.",
                    effects: { support: -10, economy: -10, usaRelation: 0, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 19,
            title: "Integració al CAME",
            date: "1972",
            description: "Cuba entra al Consell d'Ajuda Mútua Econòmica del bloc socialista per rebre subsidis massius.",
            choices: [
                {
                    text: "Institucionalitzar la dependència soviètica (Històrica)",
                    consequenceText: "S'estabilitza l'economia i milloren la sanitat i l'educació, convertint Cuba en un aparador del socialisme.",
                    effects: { support: 15, economy: 25, usaRelation: -5, ussrRelation: 45 }
                },
                {
                    text: "Mantenir relacions comercials independents",
                    consequenceText: "Sense els subsidis soviètics (petroli barat, sucre car), el nivell de vida cau dràsticament.",
                    effects: { support: -30, economy: -40, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Buscar comerç amb la Xina maoista",
                    consequenceText: "L'URSS talla l'aixeta. La Xina no té capacitat per substituir l'ajuda soviètica. Crisi.",
                    effects: { support: -20, economy: -30, usaRelation: -10, ussrRelation: -50 }
                },
                {
                    text: "Obrir-se al turisme occidental prematurament",
                    consequenceText: "Entren divises però també 'valors capitalistes'. El règim es corromp per dins ràpidament.",
                    effects: { support: -5, economy: 15, usaRelation: 10, ussrRelation: -10 }
                }
            ]
        },
        {
            id: 20,
            title: "L'Èxode del Mariel",
            date: "Abril, 1980",
            description: "Milions de persones demanen marxar després de la crisi a l'ambaixada del Perú.",
            choices: [
                {
                    text: "Permetre la sortida massiva pel port del Mariel (Històrica)",
                    consequenceText: "125.000 cubans abandonen l'illa. És un cop dur a la teva imatge internacional de 'paradís socialista'.",
                    effects: { support: -25, economy: -10, usaRelation: -20, ussrRelation: 0 }
                },
                {
                    text: "Tancar fronteres i reprimir els manifestants",
                    consequenceText: "Esclaten revoltes internes. La imatge de repressió aïlla encara més el règim.",
                    effects: { support: -40, economy: 0, usaRelation: -10, ussrRelation: 0 }
                },
                {
                    text: "Autoritzar sortides ordenades i limitades",
                    consequenceText: "Gestiones la crisi sense escàndol, però la pressió interna 'olla a pressió' es manté alta.",
                    effects: { support: -10, economy: 0, usaRelation: 0, ussrRelation: 0 }
                },
                {
                    text: "Buidar les presons i enviar els delinqüents",
                    consequenceText: "Desestabilitzes Miami i causes un problema als EUA, però la teva reputació cau sota mínims històrics.",
                    effects: { support: -30, economy: 5, usaRelation: -30, ussrRelation: 0 }
                }
            ]
        },
        {
            id: 21,
            title: "Fi de la Simulació Històrica",
            date: "Anys 80",
            description: "Has navegat pels anys de consolidació. El futur depara la caiguda de l'URSS i el Periodo Especial.",
            isEnd: true,
            choices: []
        }
    ]
};

/*
Anàlisi de les conseqüències segons les fonts:
• Suport: Els esdeveniments socials (alfabetització, reforma agrària) i victòries militars (Girón) pugen aquest indicador, mentre que els fracassos econòmics (Zafra) i les crisis migratòries (Mariel) el baixen.
• Economia: Les nacionalitzacions inicials generen pèrdues per l'embargament, però l'entrada al CAME i l'ajuda de l'URSS proporcionen una estabilitat artificial basada en subsidis fins als anys 80.
• Relació amb EUA: Cau en picat amb les expropiacions, l'embargament i Girón, mantenint-se en un estat d'hostilitat mútua permanent.
• Relació amb l'URSS: Creix a mesura que Cuba adopta el marxisme-leninisme i s'institucionalitza el model de partit únic sota la dependència del petroli i el sucre soviètics.
*/

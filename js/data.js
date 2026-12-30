/* Portfolio content: projects (P), social posts (SP), stories (ST), logos (LG), videos (V), services (S), testimonials (T), categories (C) */
const P=[
 /* brand */
 {k:'b',i:'epicurean',t:'Epicurean',c:'Brand identity',ce:'Identidad de marca',d:'Identity and brand resources for a gastronomy and real estate project. 2025.',de:'Identidad y recursos de marca para un proyecto gastronómico e inmobiliario. 2025.',h:'@epicurean'},
 {k:'b',i:'camp',t:'Campamento de Diseño',c:'Brand identity',ce:'Identidad de marca',d:'Identity for a graphic design camp. 2025.',de:'Identidad para un campamento de diseño gráfico. 2025.',h:'@disenouniremington'},
 {k:'b',i:'symposium',t:'Voces & Territorio',c:'Brand identity',ce:'Identidad de marca',d:'Identity for the 5th Divergent Design Symposium. 2025.',de:'Identidad para el 5.º Simposio de Diseño Divergente. 2025.',h:'@disenouniremington'},
 {k:'b',i:'visualmente',t:'Visualmente',c:'Brand identity',ce:'Identidad de marca',d:'Identity for a graphic design magazine. 2025.',de:'Identidad para una revista de diseño gráfico. 2025.',h:'@visualmente'},
 {k:'b',i:'latidos',t:'Latidos de Familia',c:'Brand identity',ce:'Identidad de marca',d:'Identity for an interactive web family album. 2025.',de:'Identidad para un álbum familiar web interactivo. 2025.',h:'@latidosdefamilia'},
 {k:'b',i:'epo',t:'EPO Héroes',c:'Brand identity',ce:'Identidad de marca',d:'Identity for children’s board games. 2025.',de:'Identidad para juegos de mesa infantiles. 2025.',h:'@epoherorescolombianos'},
 {k:'b',i:'harmony',t:'Harmony Dent',c:'Brand identity',ce:'Identidad de marca',d:'Identity for a dental practice. 2025.',de:'Identidad para un consultorio odontológico. 2025.',h:'@harmonydent'},
 {k:'b',i:'fernanda',t:'Dra. Fernanda Roca',c:'Brand identity',ce:'Identidad de marca',d:'Identity for aesthetic medicine. 2024.',de:'Identidad para medicina estética. 2024.',h:'@dra.fernandaroca'},
 {k:'b',i:'astrea',t:'Astrea',c:'Brand identity',ce:'Identidad de marca',d:'Identity for a traditional Colombian soap brand. 2025.',de:'Identidad para una marca tradicional colombiana de jabones. 2025.',h:'@astrea'},
 /* web */
 {k:'w',i:'artico',t:'Ártico Arquitectura',c:'Web design',ce:'Diseño web',d:'Website design and development for an architecture studio.',de:'Diseño y desarrollo web para un estudio de arquitectura.',h:'artico.com.co'},
 {k:'w',i:'edutech',t:'Edutech',c:'Web design',ce:'Diseño web',d:'Website design and development for an online course platform.',de:'Diseño y desarrollo web para una plataforma de cursos.',h:'@edutechdigital'},
 {k:'w',i:'udea',t:'Universidad de Antioquia',c:'Web design',ce:'Diseño web',d:'Website design and development for an animal laboratory.',de:'Diseño y desarrollo web para un laboratorio animal.',h:'@udea'},
 {k:'w',i:'natalia',t:'Natalia Jaramillo',c:'Web design',ce:'Diseño web',d:'Website design and development for a body contouring medical practice.',de:'Diseño y desarrollo web para medicina de otomodelación.',h:'dranataliajaramillo.com'},
 {k:'w',i:'cafestival',t:'Cafestival',c:'Web design',ce:'Diseño web',d:'Website design and development for a Colombian coffee festival.',de:'Diseño y desarrollo web para un festival de café colombiano.',h:'@cafestival_'},
 {k:'w',i:'birds',t:'Colombian Birds',c:'Web design',ce:'Diseño web',d:'Website design and development for a coffee event.',de:'Diseño y desarrollo web para un evento de café.',h:'@colombianbirds'},
 {k:'w',i:'latidos',t:'Latidos de Familia',c:'Web design',ce:'Diseño web',d:'Website design and development for an interactive family album.',de:'Diseño y desarrollo web para un álbum familiar interactivo.',h:'@latidosdefamilia'},
 /* editorial */
 /* one entry per project; its page is proyecto.html?p=<i>. img/pj/<i>-1.jpg is the opening photo,
    g the gallery rows (1, 2 or 3 pieces each), bg the photo's background colour, pc/pce what was made */
 {k:'e',i:'stratcom',t:'Stratcom',c:'Event print design',ce:'Impresos para evento',d:'Backing and photo booth wrap for Stratcom, a strategic communication congress by the Faculty of Communication, Universidad de Medellín.',de:'Backing y forrado de cabina de fotos para Stratcom, congreso de comunicación estratégica de la Facultad de Comunicación, Universidad de Medellín.',h:'Universidad de Medellín',
  pc:'Backing, photo booth wrap',pce:'Backing, forrado de cabina',
  bg:'#f2e8dc',alt:'Stratcom backing and photo booth',alte:'Backing y cabina de fotos de Stratcom',
  g:[[{i:'stratcom-2',a:'Stratcom backing',ae:'Backing de Stratcom'}],
   [{i:'stratcom-3',a:'Backing detail: eye and star',ae:'Detalle del backing: ojo y estrella'},{i:'stratcom-4',a:'Backing detail: logo',ae:'Detalle del backing: logo'},{i:'stratcom-5',a:'Photo booth detail',ae:'Detalle de la cabina'}],
   [{i:'stratcom-6',a:'Photo booth, sponsors side',ae:'Cabina de fotos, lado de patrocinadores'},{i:'stratcom-7',a:'Photo booth, topics side',ae:'Cabina de fotos, lado de temas'}],
   [{v:'e-stratcom-giro',i:'e-stratcom-giro',a:'Rotating 3D view of the photo booth',ae:'Vista 3D en giro de la cabina de fotos'}]]},
 {k:'e',i:'rios',t:'Los ríos de la memoria',c:'Editorial design',ce:'Diseño editorial',d:'Editorial design for an illustrated book: cover and interior pages.',de:'Diseño editorial para un libro ilustrado: portada y páginas interiores.',h:'',
  pc:'Cover, interior pages',pce:'Portada, páginas interiores',
  bg:'#eeece6',alt:'Los ríos de la memoria, cover and interior pages',alte:'Los ríos de la memoria, portada y páginas interiores',
  g:[[{i:'rios-2',a:'Book cover',ae:'Portada del libro'},{i:'rios-3',a:'Interior pages',ae:'Páginas interiores'}],
   [{i:'rios-4',a:'Interior illustration: couple with a rose',ae:'Ilustración interior: pareja con una rosa'},{i:'rios-5',a:'Interior illustration: silhouettes at the door',ae:'Ilustración interior: siluetas en la puerta'},{i:'rios-6',a:'Cover illustration',ae:'Ilustración de la portada'}]]},
 /* motion */
 {k:'m',i:'letras',t:'Letras sin Hogar',c:'Motion graphics',ce:'Motion graphics',d:'Motion graphics for a live writing project.',de:'Motion graphics para un proyecto de escritura en vivo.',h:'@letrasinhogar'},
 {k:'m',i:'congreso',t:'Congreso de Comunicación',c:'Motion graphics',ce:'Motion graphics',d:'Motion graphics for a communication conference.',de:'Motion graphics para un congreso de comunicación.',h:'@congresodec_'},
 {k:'m',i:'disenounir',t:'Voces & Territorio',c:'Motion graphics',ce:'Motion graphics',d:'Motion graphics for a graphic design fair.',de:'Motion graphics para una feria de diseño gráfico.',h:'@disenounir'},
 {k:'m',i:'alcaldia',t:'Alcaldía de Segovia',c:'Motion graphics',ce:'Motion graphics',d:'Motion graphics for a municipal mayor’s office.',de:'Motion graphics para una alcaldía municipal.',h:'@lalcaldiasegovia'},
 /* social: same client order as Val's Canva page; Bowser is not there, so it goes last */
 {k:'s',i:'honestly',t:'Honestly Texas Rice',c:'Social media',ce:'Redes sociales',d:'Posts and reels for a rice brand in Texas.',de:'Posts y reels para una marca de arroz en Texas.',h:'@honestlytexasrice'},
 {k:'s',i:'frunch',t:'Frunch',c:'Social media',ce:'Redes sociales',d:'Posts and stories for a healthy snacks brand.',de:'Posts e historias para una marca de snacks saludables.',h:'@frunchfoods'},
 {k:'s',i:'cafestival',t:'Cafestival',c:'Social media',ce:'Redes sociales',d:'Posts and stories for a coffee festival.',de:'Posts e historias para un festival de café.',h:'@cafestival'},
 {k:'s',i:'construnetwork',t:'Construnetwork',c:'Social media',ce:'Redes sociales',d:'Posts and stories for annual golf events in the Dominican Republic.',de:'Posts e historias para eventos de golf en República Dominicana.',h:'@construnetwork'},
 {k:'s',i:'epicurean',t:'Epicurean',c:'Social media',ce:'Redes sociales',d:'Posts and stories for a gastronomy and real estate project.',de:'Posts e historias para un proyecto gastronómico e inmobiliario.',h:'@epicurean'},
 {k:'s',i:'wok',t:'123 Wok',c:'Social media',ce:'Redes sociales',d:'Posts and stories for an Asian cuisine restaurant.',de:'Posts e historias para un restaurante de cocina asiática.',h:'@123wok'},
 {k:'s',i:'fimm',t:'FIMM Agency',c:'Social media',ce:'Redes sociales',d:'Posts and reels for a digital marketing agency.',de:'Posts y reels para una agencia de marketing digital.',h:'@fimmagency'},
 {k:'s',i:'emailand',t:'Emailand',c:'Social media',ce:'Redes sociales',d:'Instagram and LinkedIn content for an email marketing studio.',de:'Contenido de Instagram y LinkedIn para un estudio de email marketing.',h:'@emailand'},
 {k:'s',i:'appsedation',t:'AAP Sedation',c:'Social media',ce:'Redes sociales',d:'Posts for a team of anesthesia specialists.',de:'Posts para un equipo de especialistas en anestesia.',h:'@appsedation'},
 {k:'s',i:'drpanta',t:'Dr. Panta',c:'Social media',ce:'Redes sociales',d:'Posts for a doctor’s digital marketing event.',de:'Posts para el evento de marketing digital de una doctora.',h:'@doctorpanta'},
 {k:'s',i:'lisabeth',t:'LisaBeth Thomas',c:'Social media',ce:'Redes sociales',d:'Posts and reels for a female leader and keynote speaker.',de:'Posts y reels para una líder y conferencista.',h:'@lisabeththomas'},
 {k:'s',i:'abwa',t:'ABWA',c:'Social media',ce:'Redes sociales',d:'Posts and reels for the American Business Women’s Association.',de:'Posts y reels para la American Business Women’s Association.',h:'@americanbusinesswomensassn'},
 {k:'s',i:'aireserv',t:'Aire Serv',c:'Social media',ce:'Redes sociales',d:'Posts and reels for a residential and commercial HVAC company.',de:'Posts y reels para una empresa de climatización.',h:'@aireserv'},
 {k:'s',i:'raleigh',t:'Diocese of Raleigh',c:'Social media',ce:'Redes sociales',d:'Seasonal posts for a Catholic diocese.',de:'Posts de temporada para una diócesis católica.',h:'dorcontent.com'},
 {k:'s',i:'bowser',ns:1,t:'Bowser Insurance',c:'Social media',ce:'Redes sociales',d:'Posts for an insurance and employee benefits agency.',de:'Posts para una agencia de seguros y beneficios para empleados.',h:'bowserinsurance.net'}
];
/* individual social posts: client id -> post numbers in display order (img/sp/<id>-<number>.jpg, always 1080x1350; thumbs 540x675 in img/sp/t/).
   The order follows Val's Canva page */
const SP={honestly:[6,3,2,4,5,1],frunch:[1,2,3,4,5,6],cafestival:[1,2,3,4,5,6],construnetwork:[1,6,3,2,5,4],epicurean:[2,1,3,4,5],appsedation:[1],lisabeth:[2,1,4,3,6,5],aireserv:[2,3,4,5,1,6],raleigh:[1,3,4,2],bowser:[1,2,3,4,5]};
/* clients with stories: n images each, img/st/<i>-1.webp ... (1080x1920) and small versions in img/st/t/.
   Without n, the phone mockup shows until the stories arrive; name and text then come from the client's entry in P */
const ST=[
 {i:'divergente',n:4,t:'Voces & Territorio',c:'Event stories',ce:'Historias para evento',d:'Speaker and workshop stories for the 5th Divergent Design Symposium. 2025.',de:'Historias de conferencistas y talleres para el 5.º Simposio de Diseño Divergente. 2025.',h:'@disenouniremington'},
 ...['wok','frunch','cafestival'].map(i=>P.find(p=>p.k==='s'&&p.i===i))
];
/* filter on the social media page: [id, English, Spanish, client ids]. A client can be in several groups */
const SG=[
 ['products','Products','Productos',['frunch','honestly']],
 ['events','Events','Eventos',['cafestival','construnetwork','divergente']],
 ['food','Food','Gastronomía',['wok','epicurean','frunch','honestly','cafestival']],
 ['marketing','Marketing','Marketing',['fimm','emailand']],
 ['health','Health','Salud',['drpanta','appsedation']],
 ['women','Women’s leadership','Liderazgo femenino',['lisabeth','abwa']],
 ['other','Other brands','Otras marcas',['aireserv','raleigh','bowser']]
];
/* client logos in img/logo/ */
const LG=['lisabeth','aireserv','drpanta','abwa','epicurean'];
const ix=(k,i)=>P.findIndex(p=>p.k===k&&p.i===i);
const V=[
 {v:'witshow',t:'The Wit Show',c:'Animated riddle video',ce:'Video animado de acertijos',d:'Animation and editing for a Spanish-language riddle video.',de:'Animación y edición para un video de acertijos en español.',h:'@thewitshow',l:'1:39'},
 {v:'smday',t:'Social Media Day Houston',c:'Event promo reel',ce:'Reel promocional de evento',d:'Promo reel announcing the return of a social media event.',de:'Reel promocional para anunciar el regreso de un evento de redes sociales.',h:'@smdayhou',l:'0:27'},
 {v:'dinner-club',t:'Dinner Twine',c:'Brand story reel',ce:'Reel de marca',d:'Storytelling reel for a dinner club community.',de:'Reel narrativo para una comunidad de clubes de cena.',h:'@dinnertwine',l:'0:20'},
 {v:'fimm',t:'FIMM Agency',c:'Social reel',ce:'Reel para redes',d:'Humorous reel for a digital marketing agency.',de:'Reel con humor para una agencia de marketing digital.',h:'@fimmagency',l:'0:06'},
 {v:'ibc-podcast',t:'IBC Network',c:'Podcast audiogram',ce:'Audiograma de podcast',d:'Podcast audiogram for a breast cancer foundation.',de:'Audiograma de podcast para una fundación contra el cáncer de mama.',h:'@talkibc',l:'0:22'},
 {v:'dinner-hosting',t:'Dinner Twine',c:'Brand story reel',ce:'Reel de marca',d:'Reel about the joy of hosting for a dinner club community.',de:'Reel sobre la alegría de ser anfitrión para una comunidad de clubes de cena.',h:'@dinnertwine',l:'0:21'},
 {v:'trialreel',t:'Personal brand',c:'Trial reel',ce:'Reel de prueba',d:'Short trial reel with text overlay for a personal brand.',de:'Reel de prueba corto con texto para una marca personal.',h:'',l:'0:07'},
 {v:'ibc-dontwait',t:'IBC Network',c:'Animated awareness reel',ce:'Reel animado de concientización',d:'Animated typography reel for a breast cancer foundation.',de:'Reel con tipografía animada para una fundación contra el cáncer de mama.',h:'@talkibc',l:'0:38'},
 {v:'dinner-friendship',t:'Dinner Twine',c:'Brand story reel',ce:'Reel de marca',d:'Short reel introducing a dinner club community.',de:'Reel corto que presenta una comunidad de clubes de cena.',h:'@dinnertwine',l:'0:13'},
 {v:'ibc-commitment',t:'IBC Network',c:'Testimonial reel',ce:'Reel testimonial',d:'Edited testimonial with animated captions for a breast cancer foundation.',de:'Testimonio editado con subtítulos animados para una fundación contra el cáncer de mama.',h:'@talkibc',l:'0:07'}
];
/* services: name, name ES, text, text ES, tools, page, picture (shown on the "Explore my work" cards) */
const S=[
 ['Brand identity','Identidad de marca','Logos, palettes, type and brand guidelines.','Logos, paletas, tipografía y manual de marca.',['Illustrator','Photoshop'],'branding.html','img/x/1-brand.webp'],
 ['Social media','Redes sociales','Posts, carousels, stories and reels that stop the scroll.','Posts, carruseles, historias y reels que frenan el scroll.',['Canva','Illustrator','Photoshop'],'social-media.html','img/x/2-social.webp'],
 ['Web design','Diseño web','Clear, mobile-first websites and clickable prototypes.','Sitios web claros, pensados para el celular, y prototipos.',['WordPress','Figma','XD'],'web.html','img/x/3-web.webp'],
 ['Motion media','Motion media','Animated intros, logo reveals and illustrated videos.','Intros animadas, animación de logos y videos ilustrados.',['After Effects','Illustrator'],'motion.html','img/x/4-motion.webp'],
 ['Editorial & print','Editorial e impresos','Brochures, catalogs and ads ready for print.','Brochures, catálogos y piezas listas para imprimir.',['InDesign','Illustrator','Photoshop'],'editorial.html','img/x/5-editorial.webp']
];
const T=[
 ['She is very professional, takes the time to ask, to listen, and to do a great job! I can not be happier with the final result! 100% recommended.','Animation intro creator for YouTube'],
 ['I had the opportunity to work with Valentina and I can affirm that she is an exceptional professional. The quality of her work exceeded our expectations and the project was delivered well ahead of the agreed deadline. I recommend her services with complete confidence.','Portfolio for architectural design'],
 ['It was a pleasure working with Valentina, her job exceeded expectations!!! I’ll definitely hire her again! 100% recommended.','Graphic designer, growing beauty brand'],
 ['It has been absolutely amazing working with Valentina! She is incredibly talented, consistently producing outstanding graphic design work. Her creativity with social media imagery always impresses me. She communicates clearly, delivers fast revisions, and is extremely reliable and professional.','Canva graphic designer']
];
const C=[
 {k:'b',href:'branding.html',en:'Brand identity',es:'Identidad de marca',cover:'img/c/b-epicurean.jpg',den:'Logos, palettes and brand systems',des:'Logos, paletas y sistemas de marca'},
 {k:'s',href:'social-media.html',en:'Social media',es:'Redes sociales',cover:'img/c/s-fimm.jpg',den:'Posts, carousels and stories',des:'Posts, carruseles e historias'},
 {k:'w',href:'web.html',en:'Web design',es:'Diseño web',cover:'img/c/w-artico.jpg',den:'Websites and landing pages',des:'Sitios web y landing pages'},
 {k:'m',href:'motion.html',en:'Motion media',es:'Motion media',cover:'img/v/smday.jpg',den:'Reels, intros and animation',des:'Reels, intros y animación'},
 {k:'e',href:'editorial.html',en:'Editorial & print',es:'Editorial e impresos',cover:'img/c/e-rios.jpg',den:'Books, magazines and print pieces',des:'Libros, revistas y piezas impresas'}
];

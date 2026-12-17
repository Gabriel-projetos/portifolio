
export default{
     header: {
          menu: "Menu",
          sobre: "About me",
          projetos: "Projects",
          contato: "Contact",
          trabalheComigo: "Work with me",
     },
     home: {
          titulo: "Gabriel Motta Rossetto",
          subtitulo: "FullStack Developer | Data Scient",
     },

     form: {
          placenome: "Name",
          placeemail: "email@company.com",
          placemensagem: "Tell me about your project or opportunity and how I can help",
     },

     contato: {
          titulo: "Hire Me",
          botao: "Contact",
          tituloForm: "Email Form",
          enviar: "Send email",
          curriculo: "Resume"
     },

     trabalhos: {
          titulo: "Work with me",
          tituloHero: "Available for:",
          subtituloHero1: "Internship",
          subtituloHero2: "FreeLance",
          row1Titulo:"Database",
          row1Text: "Database Engineering Specialist: designing scalable database architectures, advanced data modeling, and high-performance infrastructure for modern web applications.",
          row2Titulo:"UX/UI Design",
          row2Text: "Turning user needs into intuitive, minimalist, highly usable interfaces for modern digital applications.",
          colum1: "Data engineer specialized in high-performance architecture, database modeling, and the development of robust, scalable web applications.",
          colum2: "Full-stack development focused on backend engineering and secure databases, combined with minimalist UI/UX design to create complete and efficient digital experiences.",
          colum3: "Available for freelance projects and internships in software engineering, data modeling, and high-performance web system architecture.",
          verMenos: "See Less",
          verMais: "See More",
          barbeariaTitulo: "Barbershop Management System",
          barbeariaTexto: "Academic relational database project to manage a barbershop's customers, barbers, services, appointments, and payments. I covered the full cycle: requirements analysis, conceptual model (ER diagram), logical model, and a physical SQL script (DDL) with primary keys, foreign keys, and referential integrity constraints. The many-to-many relationship between appointments and services was resolved with a junction table (agendamento_servico), allowing one appointment to include several services and each service to appear in many appointments. Each appointment belongs to a single customer and a single barber, and generates at most one payment, enforced with a UNIQUE constraint.",
          barbeariaTecnologias: "Conceptual and logical modeling · SQL (DDL) · MySQL",
          verGithub: "See on GitHub",
          barbeariaAlt: "Entity-relationship diagram of the barbershop database",
          uxTitulo: "Minimalist, Usable Interfaces",
          uxTexto: "This portfolio is my largest UX/UI project: I designed and built the entire interface, from visual hierarchy to code. I prioritized clarity and direct navigation, with a lean color palette, a single typeface, light and dark modes, a bilingual version, and a sticky glass-effect header that keeps the menu always within reach. Framer Motion animations reinforce interaction feedback without competing with the content. Beyond it, I have contributed to other interface projects, working on prototyping / front-end implementation",
     },

     sobre:{
          titulo: "About Me",
          hero: "Born in São Paulo and based in Apucarana, I'm a Computer Engineering student at UTFPR-AP. My path in technology started with a love for math and computers, and I matured by realizing that working with them goes beyond passion: it means turning that knowledge into something that solves problems and creates value for someone.",
     
          /* ===== Rows ===== */
          /* Row 1 */
          row1Titulo: "Me and Music",
          row1Text: "Music has shaped a good part of my understanding of who I am. Adam, in the series Dark, says that human beings have three lives, and the first one ends when they lose their innocence. I'd say I lost mine when I started paying attention to the lyrics I was listening to. I grew up on MPB (Brazilian popular music) and rock, but it was rap and hip-hop that showed me how the world works.",

          /* Row 2 */
          row2Titulo: "Numbers and the Market",
          row2Text: "I've loved math since I was a kid, largely thanks to my father's influence. That path led me to the financial markets and the stock market, an interest that has been with me from an early age and has changed along with my values. Today, what drives me most is being able, one day, to live without worrying about my family's future, and that is where my interest in the stock market is focused. Numbers and math, meanwhile, have found a new home in computing.",

          /* Row 3 */
          row3Titulo: "Video Games and Computing",
          row3Text: "Video games are what sparked my interest in computing. I saw them as a place to have fun and, later, to understand how things worked under the hood. Today, as a professional, I also see computing as a product: something that solves a problem for someone and has value because of it. This view changed the way I build, because it makes me think about who will use something before thinking about what I want to create.",

          /* Parte Hobbies */
          hobby1Titulo: "Books",
          hobby1Texto:  "Reading is how I discover the world, its history, and the history of other worlds. Books like Dune, The Hobbit, and Brazilian classics will always have a place on my shelf.",

          hobby2Titulo: "Wine and mixology",
          hobby2Texto:  "Since humans began fermenting, drink has been a space for togetherness. I like studying flavors and how they form, so I can enjoy them in the best way with my friends.",

          hobby3Titulo: "Restaurants and travel",
          hobby3Texto:  "The history of every place runs through its food and what it has built. That's why I travel: to learn the history of places and, with it, their cuisine.",

          hobby4Titulo: "Running and gym",
          hobby4Texto:  "Running and training are where I can set aside anxiety and life's problems and clear my head.",
     },

     projetos: {
          titulo:     "Projects",
          subtitulo:  "A selection of work where I apply what I learn, from data modeling to interface design.",
          codigo:     "Code",
          demo:       "Live demo",
          carregando: "Loading projects...",
          erro:       "Could not load projects right now. Showing the saved version.",
          vazio:      "No projects found.",
          todos:      "All",
          categorias: { "Faculdade": "University", "Design": "Design", "Front": "Front-end", "Back": "Back-end", "Estudo de Caso": "Case study" },
     },
}
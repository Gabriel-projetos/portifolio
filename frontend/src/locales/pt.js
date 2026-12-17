
export default{
     header: {
          menu: "Menu",
          sobre: "Sobre mim",
          projetos: "Projetos",
          contato: "Contato",
          trabalheComigo: "Trabalhe comigo",
     },

     home: {
          titulo: "Gabriel Motta Rossetto",
          subtitulo: "Desenvolvedor FullStack | Cientista de Dados",
     },

     form: {
          placenome: "Nome",
          placeemail: "email@empresa.com",
          placemensagem: "Conte sobre o projeto ou a oportunidade e como posso ajudar",
     },

     contato: {
          titulo: "Contato",
          botao: "Contato",
          tituloForm: "Formulario de Email",
          enviar: "Enviar email",
          curriculo: "Curriculo"
     },

     trabalhos: {
          titulo: "Trabalhe Comigo",
          tituloHero: "Me contrate",
          subtituloHero1: "Estágio",
          subtituloHero2: "FreeLance",
          row1Titulo:"Banco de Dados",
          row1Text: "Especialista em Engenharia de Bancos de Dados: projetando arquiteturas escaláveis, modelagem de dados avançada e infraestruturas de alta performance para aplicações modernas.",
          row2Titulo:"UX/UI Design",
          row2Text: "Transformando necessidades de usuários em interfaces intuitivas, minimalistas e de alta usabilidade para aplicações digitais modernas.",
          colum1: "Engenheiro de dados especializado em arquitetura de alta performance, modelagem de bancos de dados e desenvolvimento de aplicações robustas e escaláveis.",
          colum2: "Desenvolvimento full-stack focado em engenharia de backend e bancos de dados seguros, aliado a UI/UX design minimalista para criar experiências digitais completas e eficientes.",
          colum3: "Disponível para projetos freelance e estágios em engenharia de software, modelagem de dados e arquitetura de sistemas web de alto desempenho.",
          verMenos: "Ver Menos",
          verMais: "Ver Mais",
          barbeariaTitulo: "Sistema de Gerenciamento de Barbearia",
          barbeariaTexto: "Projeto acadêmico de banco de dados relacional para gerenciar clientes, barbeiros, serviços, agendamentos e pagamentos de uma barbearia. Desenvolvi o ciclo completo: levantamento de requisitos, modelo conceitual (DER), modelo lógico e script físico em SQL (DDL), com chaves primárias e estrangeiras e restrições de integridade referencial. O relacionamento N:N entre agendamentos e serviços foi resolvido com uma tabela associativa (agendamento_servico), permitindo que um agendamento tenha vários serviços e que cada serviço apareça em vários agendamentos. Cada agendamento pertence a um único cliente e a um único barbeiro, e gera no máximo um pagamento, garantido por uma restrição UNIQUE.",
          verGithub: "Ver no GitHub",
          barbeariaAlt: "Diagrama entidade-relacionamento do banco de dados da barbearia",
          uxTitulo: "Interfaces Minimalistas e Usáveis",
          uxTexto: "Este portfólio é o meu maior projeto de UX/UI: projetei e implementei toda a interface, da hierarquia visual ao código. Priorizei clareza e navegação direta, com uma paleta enxuta, tipografia única, modo claro e escuro, versão bilíngue e um header fixo com efeito de vidro que mantém o menu sempre acessível. As animações com Framer Motion reforçam o feedback das interações sem competir com o conteúdo. Além dele, participei de outros projetos de interface, contribuindo com prototipagem / implementação do front-end."
     },

     sobre:{
          titulo: "Sobre Mim",
          hero: "Natural de São Paulo e baseado em Apucarana, sou estudante de Engenharia da Computação na UTFPR-AP. Minha trajetória na tecnologia nasce do gosto pela matemática e pelos computadores, e meu amadurecimento veio ao entender que trabalhar com eles vai além do amor pela área: é transformar esse conhecimento em algo que resolve problemas e gera valor para alguém.",
          
          /* ===== Rows ===== */
          /* Row 1 */
          row1Titulo: "Eu e as músicas",
          row1Text: "As músicas fizeram boa parte do meu entendimento de quem eu sou. Adam, na série Dark, diz que o ser humano tem três vidas, e a primeira acaba quando perde a ingenuidade. Eu diria que perdi a minha quando comecei a prestar atenção nas letras que estava escutando. Cresci ouvindo MPB e rock, mas foi o rap e o hiphop que me mostrou como o mundo funciona. Por isso, eu te convido a escutar algumas músicas que me representam, apertando o botão de play na lateral",
  
          /* Row 2 */
          row2Titulo: "Os números e o mercado",
          row2Text: "Desde pequeno gosto de matemática, em boa parte por influência do meu pai. Foi por esse caminho que cheguei ao mercado financeiro e à bolsa de valores, um interesse que me acompanha desde cedo e que mudou junto com meus valores. Hoje, o que mais me move é poder, um dia, viver sem preocupações com minha família, e é nisso que está o foco do meu interesse pela bolsa. Já os números e a matemática encontraram um novo lugar na computação.",

          /* Row 3 */
          row3Titulo: "Videogames e computação",
          row3Text: "Os videogames foram o que despertou meu interesse por computação. Eu os via como um lugar para me divertir e, depois, para entender como as coisas funcionavam por dentro. Hoje, como profissional, vejo a computação também como um produto: algo que resolve um problema para alguém e tem valor por isso. Essa visão mudou a forma como eu construo, porque me faz pensar em quem vai usar antes de pensar no que eu quero criar.",

          /* Parte dos Hoobies */
          hobbiesTitulo: "Fora do computador",

          hobby1Titulo: "Livros",
          hobby1Texto:  "Ler é a minha forma de descobrir o mundo, a sua história e a de outros mundos. Livros como Duna, O Hobbit e os clássicos brasileiros sempre terão lugar na minha estante.",

          hobby2Titulo: "Vinhos e mixologia",
          hobby2Texto:  "Desde que o ser humano começou a fermentar, a bebida é espaço de convivência. Gosto de estudar os sabores e como eles se formam, para aproveitá-los da melhor maneira com meus amigos.",

          hobby3Titulo: "Restaurantes e viagens",
          hobby3Texto:  "A história de todo lugar passa pela comida e pelo que ele construiu. É por isso que viajo: para conhecer a história dos lugares e, consequentemente, a sua comida.",

          hobby4Titulo: "Corrida e academia",
          hobby4Texto:  "Correr e treinar são o espaço em que consigo deixar a ansiedade e os problemas da vida de lado e esvaziar a cabeça.",
     
     },

     projetos: {
          titulo:     "Projetos",
          subtitulo:  "Alguns dos trabalhos em que apliquei o que aprendo, da modelagem de dados à interface.",
          codigo:     "Código",
          demo:       "Ver online",
          carregando: "Carregando projetos...",
          erro:       "Não foi possível carregar os projetos agora. Exibindo a versão salva.",
          vazio:      "Nenhum projeto encontrado.",
          todos:      "Todos",
          categorias: { "Faculdade": "Faculdade", "Design": "Design", "Front": "Front-end", "Back": "Back-end", "Estudo de Caso": "Estudo de caso" },
     },

     auth: {
          titulo: "Login"
     }

}

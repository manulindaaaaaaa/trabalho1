const catalogo = [
  {
    id: 1,
    nome: "Death Note",
    imagem: "https://upload.wikimedia.org/wikipedia/en/6/6f/Death_Note_Vol_1.jpg",
    descricao: "Um caderno que mata pessoas...",
    genero: "Suspense, Mistério",
    nota: 9.5,
    detalhes: "Light Yagami encontra um caderno que pode matar pessoas."
  },
  {
    id: 2,
    nome: "Naruto",
    imagem: "https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg",
    descricao: "A jornada de um ninja...",
    genero: "Ação, Aventura",
    nota: 8.7,
    detalhes: "Naruto Uzumaki busca se tornar o Hokage de sua vila."
  },
  {
    id: 3,
    nome: "Stranger Things",
    imagem: "img/tranger.jpg",
    descricao: "Mistérios sobrenaturais em Hawkins.",
    genero: "Terror, Ficção Científica",
    nota: 8.8,
    detalhes: "Um grupo de amigos enfrenta fenômenos paranormais."
  },
  {
    id: 4,
    nome: "Friends",
    imagem: "img/friends.jpg",
    descricao: "Seis amigos e suas aventuras em Nova York.",
    genero: "Comédia",
    nota: 8.9,
    detalhes: "Rachel, Ross, Monica, Chandler, Joey e Phoebe e suas vidas engraçadas."
  },
  {
    id: 5,
    nome: "The Office",
    imagem: "img/office.jpg",
    descricao: "O cotidiano de um escritório muito excêntrico.",
    genero: "Comédia",
    nota: 8.9,
    detalhes: "Michael Scott e sua equipe em situações hilárias."
  },
  {
    id: 6,
    nome: "Breaking Bad",
    imagem: "img/breaking.jpg",
    descricao: "Um professor de química vira traficante.",
    genero: "Drama, Crime",
    nota: 9.6,
    detalhes: "Walter White e Jesse Pinkman no mundo das drogas."
  },
  {
    id: 7,
    nome: "Attack on Titan",
    imagem: "img/attack.jpg",
    descricao: "Humanidade vs Titãs gigantes.",
    genero: "Ação, Drama",
    nota: 9.1,
    detalhes: "Eren Yeager jura vingança contra os Titãs."
  },
  {
    id: 8,
    nome: "Wandinha",
    imagem: "img/wandinha.jpg",
    descricao: "Uma jovem gótica em uma escola cheia de segredos.",
    genero: "Mistério, Comédia",
    nota: 8.3,
    detalhes: "Wednesday Addams investiga assassinatos na Nevermore Academy."
  },
  {
    id: 9,
    nome: "Heartstopper",
    imagem: "img/heart.jpg",
    descricao: "Um romance LGBTQ+ adolescente delicado e emocionante.",
    genero: "Drama, Romance",
    nota: 8.9,
    detalhes: "Charlie e Nick descobrem sentimentos inesperados na escola."
  },
  {
    id: 10,
    nome: "One Piece",
    imagem: "img/one.jpg",
    descricao: "A aventura de Luffy em busca do tesouro One Piece.",
    genero: "Aventura, Ação",
    nota: 9.0,
    detalhes: "Piratas, batalhas e uma longa jornada pelos mares."
  },
  {
    id: 11,
    nome: "Sailor Moon",
    imagem: "img/sailor.jpg",
    descricao: "Garotas mágicas lutando contra o mal com muito glitter.",
    genero: "Magia, Aventura",
    nota: 8.0,
    detalhes: "Usagi Tsukino se transforma na Sailor Moon para salvar o mundo."
  },
  {
    id: 12,
    nome: "Anne with an E",
    imagem: "img/anne.jpg",
    descricao: "A história de uma órfã criativa e sonhadora.",
    genero: "Drama, Histórico",
    nota: 8.7,
    detalhes: "Anne Shirley muda a vida de todos ao seu redor com sua imaginação."
  },
    {
    id: 13,
    nome: "Edward Mãos de Tesoura",
    imagem: "img/edward.jpg",
    descricao: "Um homem com lâminas no lugar das mãos.",
    genero: "Fantasia, Romance",
    nota: 8.0,
    detalhes: "Edward, criado por um inventor, tenta viver em sociedade mesmo com mãos de tesoura."
  },
  {
    id: 14,
    nome: "Os Fantasmas se Divertem",
    imagem: "img/fantasmas.jpg",
    descricao: "Casal fantasma tenta assustar novos moradores.",
    genero: "Comédia, Fantasia",
    nota: 7.5,
    detalhes: "Beetlejuice ajuda fantasmas a espantar humanos indesejados."
  },
  {
    id: 15,
    nome: "A Noiva-Cadáver",
    imagem: "img/noiva.jpg",
    descricao: "Um casamento entre o mundo dos vivos e dos mortos.",
    genero: "Animação, Fantasia",
    nota: 7.8,
    detalhes: "Victor acidentalmente se casa com uma noiva fantasma."
  },
  {
    id: 16,
    nome: "O Estranho Mundo de Jack",
    imagem: "img/estranho.jpg",
    descricao: "Jack Esqueleto tenta levar o Natal ao Halloween.",
    genero: "Animação, Fantasia",
    nota: 8.0,
    detalhes: "Jack quer levar a alegria natalina ao seu mundo assustador."
  },
  {
    id: 17,
    nome: "Alice no País das Maravilhas",
    imagem: "img/alice.jpg",
    descricao: "Alice volta ao País das Maravilhas.",
    genero: "Fantasia, Aventura",
    nota: 6.4,
    detalhes: "Alice retorna a um mundo mágico e reencontra criaturas excêntricas."
  },
  {
    id: 18,
    nome: "Alice Através do Espelho",
    imagem: "img/alice2.jpg",
    descricao: "Alice viaja no tempo para salvar o Chapeleiro.",
    genero: "Fantasia, Aventura",
    nota: 6.1,
    detalhes: "Ela deve enfrentar o Tempo para consertar o passado."
  },
  {
    id: 19,
    nome: "Batman",
    imagem: "img/batman.jpg",
    descricao: "O Cavaleiro das Trevas enfrenta o Coringa.",
    genero: "Ação, Super-herói",
    nota: 7.5,
    detalhes: "Bruce Wayne protege Gotham das ameaças do crime."
  },
  {
    id: 20,
    nome: "O Lar das Crianças Peculiares",
    imagem: "img/lar.jpg",
    descricao: "Crianças com dons extraordinários vivem isoladas.",
    genero: "Fantasia, Aventura",
    nota: 6.7,
    detalhes: "Jake descobre um orfanato cheio de segredos e poderes especiais."
  },
  {
    id: 21,
    nome: "Piratas do Caribe",
    imagem: "img/piratas.jpg",
    descricao: "Aventuras de piratas em alto-mar.",
    genero: "Ação, Fantasia",
    nota: 8.0,
    detalhes: "Jack Sparrow busca recuperar seu navio e sua liberdade."
  },
  {
    id: 22,
    nome: "Coraline",
    imagem: "img/coraline.jpg",
    descricao: "Uma porta secreta leva Coraline a um mundo alternativo.",
    genero: "Animação, Fantasia",
    nota: 7.7,
    detalhes: "O novo mundo parece melhor, mas esconde perigos."
  },
  {
    id: 23,
    nome: "O Labirinto do Fauno",
    imagem: "img/labirinto.jpg",
    descricao: "Fantasia sombria em tempos de guerra.",
    genero: "Drama, Fantasia",
    nota: 8.2,
    detalhes: "Ofelia encontra um mundo mágico enquanto vive horrores no mundo real."
  },
  {
    id: 24,
    nome: "Drácula",
    imagem: "img/dracula.jpg",
    descricao: "A lenda do vampiro mais famoso do mundo.",
    genero: "Terror, Romance",
    nota: 7.4,
    detalhes: "O Conde Drácula viaja para Londres em busca de amor e sangue."
  },
  {
    id: 25,
    nome: "Invocação do Mal",
    imagem: "img/invocacao.jpg",
    descricao: "Baseado em fatos reais. Assustador!",
    genero: "Terror, Suspense",
    nota: 7.5,
    detalhes: "Os investigadores paranormais Ed e Lorraine Warren enfrentam uma entidade maligna."
  },
  {
    id: 26,
    nome: "Harry Potter",
    imagem: "img/harry.jpg",
    descricao: "O menino que sobreviveu vai para Hogwarts.",
    genero: "Fantasia, Aventura",
    nota: 8.0,
    detalhes: "Harry descobre ser um bruxo e enfrenta o mal em uma escola mágica."
  },
  {
    id: 27,
    nome: "Percy Jackson",
    imagem: "img/percy.jpg",
    descricao: "Um semideus moderno enfrenta monstros da mitologia.",
    genero: "Fantasia, Aventura",
    nota: 6.3,
    detalhes: "Percy descobre que é filho de Poseidon e parte em uma jornada heroica."
  }

];

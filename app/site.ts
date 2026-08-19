export const site = {
  name: "Dr. Nader Hemine",
  role: "Dentista especialista em Endodontia",
  tagline: "Endodontia de Alto Padrão",
  whatsapp: "https://api.whatsapp.com/send?phone=5516988521240",
  whatsappContato: {
    label: "(16) 99106-7136",
    href: "https://wa.me/5516991067136",
  },
  telefone: { label: "(16) 3318-8434", href: "tel:551633188434" },
  instagram: "https://instagram.com/dr.naderhemine",
  instagramHandle: "@dr.naderhemine",
  facebook: "https://www.facebook.com/doutornader/",
  maps: "https://www.google.com/maps/dir//nader+hemine/@-21.7840439,-48.1975507,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x94b8f3e6221b66af:0xf7a8acce1eaa3be0!2m2!1d-48.1736439!2d-21.8049148",
  address: [
    "Centro Empresarial América – Rua Padre Duarte, 151, Sala 102, 10º andar",
    "Centro, Araraquara – SP, 14800-360",
  ],
  addressShort: "Rua Padre Duarte, 151 · Araraquara/SP",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/sobre", label: "Sobre" },
  { href: "/clinica", label: "Clínica" },
  { href: "/casos-clinicos", label: "Casos Clínicos" },
  { href: "/contato", label: "Contato" },
  { href: "/dentistas", label: "Dentistas" },
  { href: "/avaliacoes", label: "Avaliações" },
  { href: "/blogs", label: "Blog" },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  kind: "caso" | "artigo";
  excerpt: string;
  date?: string;
  images: string[];
  body?: { heading?: string; paragraphs: string[] }[];
};

export const gallery = [
  {
    cls: "nh-g-a",
    src: "/assets/operatory-wide.jpg",
    alt: "Consultório com microscópio operatório",
    sizes: "(max-width: 900px) 100vw, 58vw",
  },
  {
    cls: "nh-g-b",
    src: "/assets/operatory-detail.jpg",
    alt: "Detalhe do equipo e do microscópio operatório",
    sizes: "(max-width: 900px) 100vw, 41vw",
  },
  {
    cls: "nh-g-c",
    src: "/assets/hallway.jpg",
    alt: "Corredor da clínica com estação de café",
    sizes: "(max-width: 900px) 100vw, 41vw",
  },
  {
    cls: "nh-g-d",
    src: "/assets/operatory-tall.jpg",
    alt: "Consultório com vista para a cidade",
    sizes: "(max-width: 900px) 100vw, 33vw",
  },
  {
    cls: "nh-g-e",
    src: "/assets/consultation.jpg",
    alt: "Atendimento na sala de consulta",
    sizes: "(max-width: 900px) 100vw, 66vw",
  },
  {
    cls: "nh-g-f",
    src: "/assets/coffee.jpg",
    alt: "Estação de café à disposição dos pacientes",
    sizes: "(max-width: 900px) 100vw, 33vw",
  },
  {
    cls: "nh-g-g",
    src: "/assets/office.jpg",
    alt: "Sala de apoio e atendimento",
    sizes: "(max-width: 900px) 100vw, 33vw",
  },
  {
    cls: "nh-g-h",
    src: "/assets/operatory-square.jpg",
    alt: "Bancada de trabalho e identidade da clínica",
    sizes: "(max-width: 900px) 100vw, 33vw",
  },
  {
    cls: "nh-g-i",
    src: "/assets/dr-microscope.jpg",
    alt: "Dr. Nader Hemine trabalhando sob o microscópio operatório",
    sizes: "(max-width: 900px) 100vw, 41vw",
  },
];

export const posts: Post[] = [
  {
    slug: "carie-extensa",
    title: "Cárie extensa",
    category: "Cárie extensa",
    kind: "caso",
    excerpt:
      "Cárie profunda, cavidades irregulares e dente fraturado: tratamento endodôntico completo, dos canais obturados ao raio-x final.",
    images: [
      "/assets/casos/carie-1.jpg",
      "/assets/casos/carie-2.jpg",
      "/assets/casos/carie-3.jpg",
      "/assets/casos/carie-4.jpg",
      "/assets/casos/carie-5.jpg",
      "/assets/casos/carie-6.jpg",
    ],
  },
  {
    slug: "tratamento-de-canal-com-reconstrucao-coronaria",
    title: "Tratamento de canal com reconstrução coronária",
    category: "Tratamento de canal",
    kind: "caso",
    excerpt:
      "Da visualização da cárie no raio-x à preparação e ao preenchimento dos canais, terminando com a restauração provisória.",
    images: [
      "/assets/casos/canal-1.jpg",
      "/assets/casos/canal-2.jpg",
      "/assets/casos/canal-3.jpg",
      "/assets/casos/canal-4.jpg",
      "/assets/casos/canal-5.jpg",
    ],
  },
  {
    slug: "retratamento-de-canal",
    title: "Retratamento de canal",
    category: "Retratamento",
    kind: "caso",
    excerpt:
      "Canal tratado anteriormente parou antes do fim da raiz. O material foi removido e o tratamento refeito no comprimento correto.",
    images: [
      "/assets/casos/retratamento-1.jpg",
      "/assets/casos/retratamento-2.jpg",
      "/assets/casos/retratamento-3.jpg",
      "/assets/casos/retratamento-4.jpg",
      "/assets/casos/retratamento-5.jpg",
      "/assets/casos/retratamento-6.jpg",
    ],
  },
  {
    slug: "remocao-de-fragmento-fraturado",
    title: "Remoção de fragmento fraturado",
    category: "Remoção de fragmento",
    kind: "caso",
    excerpt:
      "Fragmento de broca preso dentro do canal radicular, localizado e removido com o auxílio do microscópio operatório.",
    images: [
      "/assets/casos/instrumento-1.jpg",
      "/assets/casos/instrumento-2.jpg",
      "/assets/casos/instrumento-3.jpg",
      "/assets/casos/instrumento-4.jpg",
    ],
  },
  {
    slug: "trinca",
    title: "Trinca",
    category: "Trinca",
    kind: "caso",
    excerpt:
      "Lima fraturada dentro do canal MV e trinca identificada sob ampliação: canais finalizados, cavidade forrada e trinca selada.",
    images: [
      "/assets/casos/trinca-1.jpg",
      "/assets/casos/trinca-2.jpg",
      "/assets/casos/trinca-3.jpg",
      "/assets/casos/trinca-4.jpg",
      "/assets/casos/trinca-5.jpg",
    ],
  },
  {
    slug: "selamento-da-perfuracao",
    title: "Selamento da perfuração",
    category: "Perfuração",
    kind: "caso",
    excerpt:
      "Desvio e perfuração diagnosticados no raio-x, selados com material biocerâmico, tampão de ionômero e selamento final em resina.",
    images: [
      "/assets/casos/perfuracao-1.jpg",
      "/assets/casos/perfuracao-2.jpg",
      "/assets/casos/perfuracao-3.jpg",
      "/assets/casos/perfuracao-4.jpg",
      "/assets/casos/perfuracao-5.jpg",
      "/assets/casos/perfuracao-6.jpg",
      "/assets/casos/perfuracao-7.jpg",
      "/assets/casos/perfuracao-8.jpg",
      "/assets/casos/perfuracao-9.jpg",
    ],
  },
  {
    slug: "reparacao-ossea",
    title: "Reparação óssea",
    category: "Reparação óssea",
    kind: "caso",
    excerpt:
      "Extensa perda óssea na mandíbula causada por infecção de canal, reparada após um ano apenas com tratamento endodôntico — sem cirurgia.",
    images: ["/assets/casos/osso-1.jpg", "/assets/casos/osso-2.jpg"],
  },
  {
    slug: "o-que-fazer-em-caso-de-trauma",
    title: "O que fazer em caso de trauma?",
    category: "Cuidados",
    kind: "artigo",
    date: "2022-06-11",
    excerpt:
      "Orientações para pacientes e para dentistas diante de fratura, luxação ou avulsão do dente — o que fazer nas primeiras horas.",
    images: ["/assets/casos/trauma-1.jpg"],
    body: [
      {
        heading: "Pais e pacientes",
        paragraphs: [
          "Em caso de fratura parcial ou luxação do dente, não tentar nenhuma manobra como: colar o fragmento de volta, fazer uso de alguma medicação no local sem orientação profissional.",
          "Caso o dente saia completamente da boca, guardar o mesmo em um pote com soro fisiológico e levar ao dentista assim que possível.",
          "Procure o dentista nas primeiras horas ou no máximo em 1 dia, não aguardar mais do que 1 dia pois a reparação pode ser pior depois. O socorro imediato é a melhor alternativa.",
        ],
      },
      {
        heading: "Dentistas",
        paragraphs: [
          "A primeira coisa, parece óbvio mas muitos não fazem, é uma tomada radiográfica.",
          "Após isso, reposicionar os dentes luxados ou avulsionados e na sequência fazer a contenção com fio de ortodontia e resina composta, essa contenção se faz sempre pela face vestibular para deixar a oclusão livre. Assim o dente não sofre trauma oclusal por lingual ou palatina.",
          "Caso os dentes estejam com sintomatologia dolorosa e acometidos endodonticamente, você deve abrir o dente e fazer um curativo endodôntico até a contenção fixar um pouco melhor esses dentes e você conseguir fazer a endodontia.",
          "TODOS os casos de trauma, vou repetir: TODOS os casos necessitam de tomografia para ver se não houve maiores danos ao elemento dental em questão, aos elementos vizinhos e as estruturas adjacentes como tábua óssea e demais estruturas.",
        ],
      },
    ],
  },
];

export const postCategories = [
  "Todos",
  ...Array.from(new Set(posts.map((p) => p.category))),
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export const instagramPosts = [
  {
    src: "/assets/instagram/ig-1.jpg",
    alt: "Divulgação da última turma do curso de endodontia, em Ribeirão Preto",
  },
  {
    src: "/assets/instagram/ig-2.jpg",
    alt: "Encerramento do Congresso FOAR, na Unesp Araraquara",
  },
  {
    src: "/assets/instagram/ig-3.jpg",
    alt: "Post sobre gestão e finanças para consultórios de odontologia",
  },
  { src: "/assets/instagram/ig-4.jpg", alt: "Bastidores do Dr. Nader Hemine" },
];

export const copy = {
  hero: {
    eyebrow: "Endodontia de Alto Padrão",
    title: "Tratamento de Canal não precisa ser um pesadelo",
    lead: "Trago uma forma totalmente inovadora de tratamento, com muito mais conforto, tecnologia de ponta, anos de experiência, atendimento humanizado com muito carinho e cuidado aos meus pacientes.",
    pillars: [
      "Microscópio operatório",
      "Documentação dos casos",
      "Consultório aconchegante e confortável",
    ],
  },
  quando: {
    eyebrow: "Quando procurar",
    title:
      "Quando geralmente você deve procurar um endodontista e fazer um tratamento de canal?",
    items: [
      "Em casos de cáries que acometem a polpa do dente.",
      "Em casos de dor intensa, com características latejantes inclusive tendo a sensação de espalhar por todo o rosto.",
      "Em casos que já foi realizado o canal do dente, mas o mesmo continua apresentando problemas.",
      "Em casos de fraturas, traumas ou trincas extensas em um ou mais dentes.",
    ],
  },
  casos: {
    eyebrow: "Casos Clínicos",
    title: "Veja alguns casos atendidos em minha clínica.",
  },
  clinica: {
    eyebrow: "Clínica",
    subtitle: "Conheça nossa estrutura pensada no seu conforto.",
    title: "Venha conhecer meu consultório",
    paragraphs: [
      "Minha clínica foi projetada para atender com excelência e conforto meus pacientes. Estruturada com os melhores materiais, equipamentos e tecnologias aliadas a uma grande experiência para fornecer um atendimento de qualidade.",
      "Venha conhecer! Localizada no Edifício América, em Araraquara/SP.",
    ],
  },
  chamada: {
    title: "Procurando um Endodontista? Fale comigo",
    cta: "Enviar mensagem",
  },
  avaliacoes: {
    eyebrow: "Avaliações",
    title: "Feedback de pacientes que passaram por aqui.",
  },
  sobre: {
    eyebrow: "Sobre",
    subtitle: "Um pouco sobre mim e minha trajetória.",
    title: "Prazer, eu sou o Dr. Nader Hemine",
    paragraphs: [
      "Ao longo dos últimos anos, dividi minha carreira em pilares que são importantes dentro da Endodontia. Sou especialista e palestrante dentro dessa área tão importante dentro da Odontologia.",
      "Busco sempre fornecer um atendimento clínico de alto nível, com microscópio operatório, documentação dos casos e com um consultório aconchegante e confortável para receber meus pacientes.",
      "Vai ser um prazer te atender em minha clínica.",
    ],
  },
  instagram: { title: "Siga-me no Instagram" },
  contato: {
    eyebrow: "Contato",
    subtitle: "Links úteis para entrar em contato comigo.",
    title: "Conheça meu consultório",
    qr: "Aponte a câmera do smartphone para o QR CODE ao lado para abrir uma conversa no Whatsapp.",
  },
};

export const testimonials = [
  {
    author: "Ana Elisa",
    quote:
      "Recomendo muito o atendimento do Dr. Nader. Recorri a ele para o tratamento de canal por recomendação de uma pessoa de confiança minha. Dr Nader conseguiu um encaixe pra mim e me atendeu no mesmo dia. Fez um trabalho incrível! E o consultório dele é um caso a parte, ambiente super limpo e moderno, você fica a vontade e ainda sai de lá com a certeza de um ótimo atendimento.",
  },
  {
    author: "Bárbara Veneziano",
    quote:
      "Excelente profissional! Dr. Nader é muito atencioso e competente. Durante o tratamento de canal não senti dor nenhuma, nem na aplicação da anestesia. Atendimento de qualidade, recomendo!!",
  },
  {
    author: "Felipe Nascimento",
    quote:
      "Cheguei ao Dr. Nader e a Tec. Michele com um trauma muito grande de dentista, porém agora depois de tratado, afirmo com grande ênfase que, não só o meu dente foi tratado, como este trauma também. Excelentes profissionais! Bem humorados e com excelentes equipamentos e técnicas, atendem com compreensão e grande carinho e respeito. Super recomendo!",
  },
  {
    author: "Daniel Ricaldoni",
    quote:
      "Dr Nader é realmente diferenciado. Tranquilo, passa confiança, tem muita experiência, pessoa da melhor qualidade e super atualizado. Tira a dor literalmente com as mãos. Recomendo de olhos fechados. Clínica muito bem equipada e ótima localização. Atende em horários diferenciados e quando é urgencia não tem feriado nem final de semana que o impessa de ajudar quem precisa.",
  },
  {
    author: "Iara",
    quote:
      "Um tratamento de canal sem dor e com humor!!! Dr Nader o melhor de Araraquara!!! Ahhh e tem televisão no teto para você ver música boa enquanto ele trabalha!!! Índico com os olhos fechados.",
  },
  {
    author: "Diego Tita",
    quote:
      "Profissional de excelente formação. Tratamento impecável e super rápido. O clima no consultório é bem leve e agradável. Um ponto importante é que a higiene e limpeza são levadas a sério. Instrumentação atualizada. Tem total atenção ao paciente. Eu recomendo.",
  },
  {
    author: "Diogo Branco",
    quote:
      "Ele salvou o meu dente. Ele fez o canal do meu dente e hoje ele está perfeito. Eu também sou dentista, mas não trabalho com endodontia… e indico todos os meus pacientes para ele, sem medo de errar… ainda mais porque ja fui paciente dele e sei que o tratamento é padrão ouro. Super recomendo!",
  },
  {
    author: "Ulisses Brilhante",
    quote:
      "Eu já fiz vários tratamentos com o Doutor Nader Hemine e todos foram muito bem sucedidos, um profissional extremamente capacitado. Possui Clínica e equipe nota 10. Indico sempre!!! Parabéns!!!",
  },
  {
    author: "Ulisses Brilhante",
    quote:
      "Vinha sofrendo com dor a 2 semanas, quando vi o trabalho do Dr. Nadar no Google, então liguei no consultório e prontamente ele me encaixou para atendimento. Dr. Nader foi um verdadeiro anjo, me salvou daquela dor insuportável, trabalho excelente, rápido e sem dor. Um profissional maravilhoso, me passou muita segurança e tranquilidade. E por fim seu consultório é um caso à parte, muito bem equipado e limpo. Muito obrigado",
  },
    {
    author: "Ewerton Munhoz",
    quote:
      "Dr. Nader é um excelente profissional. Conheci seu trabalho por meio de indicação de outro dentista. Fiz o tratamento com ele e não tenho o que falar. Hoje, quando o assunto é “canal” recomendo a todos amigos e conhecidos o Nader. Certamente é um profissional referência em Araraquara e Região.",
  },
];

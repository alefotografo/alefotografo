// Avaliações reais do perfil "Ale Fotógrafo" no Google (Google Maps / Perfil da Empresa).
// Fonte: coleta integral do perfil em 12/12/2026 (146 avaliações, ordenadas da mais
// recente para a mais antiga). NÃO editar textos — são depoimentos publicados por clientes.
// googleReviews: avaliações com comentário. googleRatingsOnly: avaliações só com nota.

export const googleReviewsSummary = {
  ratingValue: 4.9,
  reviewCount: 146,
  bestRating: 5,
  profileUrl: "https://maps.google.com/?cid=624227612892811793",
};

/**
 * URL canônica do Perfil da Empresa no Google. Valor único usado no schema
 * (sameAs / hasMap) e nos links visíveis — não escrever à mão em outro lugar.
 */
export const googleBusinessProfileUrl = googleReviewsSummary.profileUrl;

/** Link que abre o formulário de avaliação do mesmo perfil. */
export const googleReviewUrl = `${googleBusinessProfileUrl}&action=review`;

export interface GoogleReview {
  author: string;
  rating: number;
  date: string; // ISO
  when: string; // texto relativo
  text: string;
}

/** Avaliação sem comentário (só nota). */
export interface GoogleRatingOnly {
  author: string;
  rating: number;
  date: string; // ISO
  when: string;
}

export const googleReviews: GoogleReview[] = [
  {
    author: "Enzo Heron Macedo Oliveira",
    rating: 5,
    date: "2026-12-08",
    when: "há 4 dias",
    text: `A recepção foi muito atenciosa desde o primeiro contato, a equipe demonstrou grande proatividade durante todo o atendimento e contribuiu significativamente para o desenvolvimento das ideias propostas.

Além disso, a execução do serviço de fotografia foi realizada com qualidade e profissionalismo, atendendo plenamente às expectativas.

Parabéns a toda a equipe pelo excelente trabalho!`,
  },
  {
    author: "Izabela Dutra",
    rating: 5,
    date: "2026-11-06",
    when: "há 1 mêsês",
    text: `Empresa sensacional!! Fotógrafo e filmaker muito profissionais!!!!`,
  },
  {
    author: "Daniel Noh",
    rating: 5,
    date: "2026-10-15",
    when: "há 2 mêses",
    text: `Muito eficiente!`,
  },
  {
    author: "Jean Duarte",
    rating: 5,
    date: "2026-05-12",
    when: "há 7 mêses",
    text: `Satisfação e agradecimento. Profissional dedicado e que busca entender seu momento para estruturar o trabalho a atender ás suas expectativas. Recomendo sem dúvida e com a certeza de que  me acompanhará daqui para frente.`,
  },
  {
    author: "Marco Sodré",
    rating: 5,
    date: "2026-05-12",
    when: "há 7 mêses",
    text: `Trabalho impecável!!`,
  },
  {
    author: "Lais Pegoraro de Lacerda",
    rating: 5,
    date: "2026-03-25",
    when: "8 meses atrás",
    text: `Excelente atendimento e qualidade do trabalho!`,
  },
  {
    author: "Patricia Martinelli",
    rating: 5,
    date: "2025-12-05",
    when: "um ano atrás",
    text: `Ale é um fotógrafo sensacional! Muito profissional e super detalhista. Te deixa a vontade e confiante para tirar as melhores fotos.`,
  },
  {
    author: "Beatriz Oliveira",
    rating: 5,
    date: "2025-12-03",
    when: "um ano atrás",
    text: `As fotos ficaram perfeitas, Alexandre foi muito detalhista e profissional, recomendo.`,
  },
  {
    author: "Black XX",
    rating: 5,
    date: "2025-11-01",
    when: "um ano atrás",
    text: `Excelente profissional sem palavras`,
  },
  {
    author: "alessandro chagas",
    rating: 5,
    date: "2025-08-11",
    when: "um ano atrás",
    text: `Simplesmente fantástico !!!

É um baita profissional, uma pessoa paciente, super do bem. Carismático, e atencioso, é perfeccionista no que faz. Super recomendo !`,
  },
  {
    author: "Emili Beltrame",
    rating: 5,
    date: "2025-07-04",
    when: "um ano atrás",
    text: `Profissional Excelente!!!
Adoramos as fotos ....`,
  },
  {
    author: "Silvio Valente",
    rating: 5,
    date: "2025-07-01",
    when: "um ano atrás",
    text: `Alexandre tem a rara combinação de experiência, competência e simpatia. Sem abdicar do rigor técnico, consegue fazer as fotos de forma leve, e assim extrai o melhor resultado. Recomendo fortemente.`,
  },
  {
    author: "Antônio Ricardo Miranda Júnior",
    rating: 5,
    date: "2025-06-12",
    when: "um ano atrás",
    text: `Cumpre com qualidade o que promete.`,
  },
  {
    author: "Humberto Júnior",
    rating: 5,
    date: "2025-06-02",
    when: "um ano atrás",
    text: `Alê é ótimo, cara super experiente, deixa o cliente bem à vontade, auxilia nas roupas e direção. Muito bom a experiência, recomendo !!
👏🏼👏🏼👏🏼👏🏼👏🏼👏🏼`,
  },
  {
    author: "Joana Garcia Faria",
    rating: 5,
    date: "2025-06-02",
    when: "um ano atrás",
    text: `Profissional maravilhoso, astral ótimo fazendo com que a sessão de fotos fosse um momento leve e descontraído e o resultado? Incrível!`,
  },
  {
    author: "Gustavo Dias Santiago de Amorim",
    rating: 5,
    date: "2025-05-21",
    when: "um ano atrás",
    text: `A experiência com o Ale foi ótima. Super atento e detalhista, com uma avaliação completa das necessidades dos clientes e um ótimo olhar para a fotografia. Super recomendo.`,
  },
  {
    author: "Domingos neto",
    rating: 5,
    date: "2025-05-21",
    when: "um ano atrás",
    text: `Trabalho incrível! Transcende de apenas fotografias. Um acolhimento e preocupação fora do comum. Ele entende a pessoa, o momento e objetivo. Com isso, desenvolve o trabalho. Impecável!`,
  },
  {
    author: "Isabelle Bianchi",
    rating: 5,
    date: "2025-04-16",
    when: "um ano atrás",
    text: `Parabenizo o Ale Fotógrafo imensamente de todo meu coração pelo ser humano incrível que és e profissionalismo impecável! Seu trabalho é sensacional, com fotos de extrema qualidade, autenticidade, beleza e harmonia sem igual! Ele deixa seu Coração impresso em tudo que faz! ❤️
Recomendo Ale Fotógrafo de olhos fechados!
Eterna Gratidão! 🙏`,
  },
  {
    author: "Alulin Fonseca",
    rating: 5,
    date: "2025-03-13",
    when: "um ano atrás",
    text: `Fotógrafo muito profissional e detalhista`,
  },
  {
    author: "Lucas Palma",
    rating: 5,
    date: "2025-02-26",
    when: "um ano atrás",
    text: `Excelente profissional, parabéns Alê!`,
  },
  {
    author: "Sidney Zacharias",
    rating: 5,
    date: "2025-02-25",
    when: "um ano atrás",
    text: `A experiência foi muito positiva, o Alê comandou tudo de uma forma simples, direta e com bastante detalhamento e explicações das melhores alternativas, para tudo tinha um porque. Valeu muito!`,
  },
  {
    author: "Guilherme Pontes",
    rating: 5,
    date: "2025-02-07",
    when: "um ano atrás",
    text: `Profissional competente e fotos de extrema qualidade.`,
  },
  {
    author: "Coordenação - GCG Educação",
    rating: 5,
    date: "2025-02-06",
    when: "um ano atrás",
    text: `Equipe sensacional! Já contratei duas vezes e pretendo continuar a parceria. A entrega foi rápida e de excelente qualidade.
Muito profissionais!`,
  },
  {
    author: "Yerma Fugikawa",
    rating: 5,
    date: "2025-01-30",
    when: "um ano atrás",
    text: `Fiz fotos corporativas com ele. Excelente trabalho!`,
  },
  {
    author: "André Cotia",
    rating: 5,
    date: "2024-12-24",
    when: "um ano atrás",
    text: `Alexandre é um profissional diferenciado, detalhista em cada foto, transmite muita segurança, sempre com orientações pertinentes aos clientes para deixar as fotos ainda melhores. É garantia de excelência!`,
  },
  {
    author: "Pedro Paulo Cunha",
    rating: 5,
    date: "2024-12-06",
    when: "um ano atrás",
    text: `Excelente atendimento e qualidade das fotos.`,
  },
  {
    author: "Alberto Hernandez Neto",
    rating: 5,
    date: "2024-09-12",
    when: "um ano atrás",
    text: `A experiência da realização das fotos foi excelente. O Alexandre é um profissional de alto nível`,
  },
  {
    author: "Daniel Pereira",
    rating: 5,
    date: "2024-05-04",
    when: "2 anos atrás",
    text: `Mega atencioso, detalhista e prestativo.
Faz com muita excelência seu trabalho.
Fiquei muito feliz com o atendimento.`,
  },
  {
    author: "Andrezza Donini",
    rating: 5,
    date: "2024-04-15",
    when: "2 anos atrás",
    text: `Excelente profissional e uma pessoa incrível! Fez do ensaio uma experiência leve e divertida, até para os mais envergonhados como eu!`,
  },
  {
    author: "Estela Damato",
    rating: 5,
    date: "2024-03-18",
    when: "2 anos atrás",
    text: `O Alê é um profissional excelente. Ele conseguiu captar a imagem que queria passar na nova fase que minha empresa está entrando. Indico de olhos fechados. Obrigada pelo trabalho incrível!`,
  },
  {
    author: "Adriano Fumio Uramoto",
    rating: 5,
    date: "2024-02-22",
    when: "2 anos atrás",
    text: `Alê é um fotógrafo excepcional, cujo profissionalismo se destaca em cada imagem capturada. Sua habilidade em transmitir emoções através das lentes é verdadeiramente impressionante.
Recomendo !`,
  },
  {
    author: "André Souza",
    rating: 5,
    date: "2024-02-19",
    when: "2 anos atrás",
    text: `Excelente fotografo! Muito atencioso, detalhista, tem ideias incríveis nas horas das fotos, entrega super rápida das fotos, gostei muito!!  Recomendo!`,
  },
  {
    author: "Pat R",
    rating: 5,
    date: "2024-02-09",
    when: "2 anos atrás",
    text: `Excelente fotografo, sugestões e visão de marketing muito boas. Gratidão.`,
  },
  {
    author: "Mônica Cubas Rocha",
    rating: 5,
    date: "2023-11-16",
    when: "2 anos atrás",
    text: `Excelente profissional`,
  },
  {
    author: "Cesar Poterio",
    rating: 5,
    date: "2023-10-31",
    when: "3 anos atrás",
    text: `Trabalho incrível! Profissionalismo total ! Um investimento para minha carreira! Obrigado Alexandre!`,
  },
  {
    author: "Karina Del Carlo",
    rating: 5,
    date: "2023-10-11",
    when: "2 anos atrás",
    text: `O trabalho do Ale é muito especial, o melhor ensaio fotografico que já vi. Já é o 2° evento que vou e além de ele tirar fotos incriveis, ele também faz as gravações do evento com um olhar único. 500% recomendo! Obrigada Ale!`,
  },
  {
    author: "Rodrigo Cattucci Carone",
    rating: 5,
    date: "2023-08-16",
    when: "3 anos atrás",
    text: `Alê é um excelente fotógrafo (no meu caso para fotos corporativas). Além da excelência na parte técnica, fiquei muito satisfeito também com a paciência e dedicação do Alê em entender meus objetivos de construção de imagem e como eles se relacionam com meu momento profissional.

Tive o prazer de trabalhar com o Alê nos escritórios do Google em São Paulo, e sua criatividade fez toda a diferença para aproveitar o melhor de cada espaço onde fotografamos!`,
  },
  {
    author: "William Brito",
    rating: 5,
    date: "2023-08-15",
    when: "3 anos atrás",
    text: `Fotografar com o Alê foi sensacional! Ele é muito experiente. Passa confiança e tranquilidade. É pontual. E entrega qualidade acima do esperado. Recomendo fortemente!`,
  },
  {
    author: "Pribemy Mi",
    rating: 5,
    date: "2023-06-20",
    when: "3 anos atrás",
    text: `Atencioso,dinâmico,simpático e conseguiu com leveza me tirar sorrisos,super indico!!`,
  },
  {
    author: "profdanieldesouza",
    rating: 5,
    date: "2023-06-09",
    when: "3 anos atrás",
    text: `Fotógrafo sem igual! Valeu a pena o deslocamento de Americana até SP! O Alê, além de entender de fotografia, entende de mundo corporativo, marketing digital e social media... A agência daqui disse que o trabalho foi perfeito! Super recomendo!`,
  },
  {
    author: "Joseane Kretschmer",
    rating: 5,
    date: "2023-06-06",
    when: "3 anos atrás",
    text: `Alexandre é um excelente profissional, entrega um trabalho impecável.`,
  },
  {
    author: "Fábio Fontana",
    rating: 5,
    date: "2023-03-29",
    when: "3 anos atrás",
    text: `Você está de parabéns Ale.

Tranquilo, direto e profissional !!!! Tamo junto! Obrigado`,
  },
  {
    author: "Patricia Lima de Oliveira",
    rating: 5,
    date: "2023-03-24",
    when: "3 anos atrás",
    text: `O Alexandre é um profissional experiente, comprometivo e divertido, tem um olhar apaixonado pelo trabaho que realiza, o que faz com que ele registre muito além da imagem, e sim a história de cada foto.
Adoramos o trabalho dele, tem excelentes dicas tanto para fotografar as pessoas como o ambiente corporativo.`,
  },
  {
    author: "Roberto Araújo",
    rating: 5,
    date: "2023-03-23",
    when: "3 anos atrás",
    text: `Quero aqui deixar meu depoimento sobre esse profissional, ALEXANDRE MACHADO, profissional impar, comprometido, serio, atencioso, muito simpático, pontual. Super recomendo, o trabalho que fiz com ele ficou sensacional.`,
  },
  {
    author: "OC",
    rating: 5,
    date: "2023-03-13",
    when: "3 anos atrás",
    text: `Profissional a altura, se você deseja fotos de qualidades e dicas em relaçao a sua postura, contrate-o.
Obrigado Alexandre, nota 10.`,
  },
  {
    author: "Madson Queiroz Almeida",
    rating: 5,
    date: "2023-02-17",
    when: "3 anos atrás",
    text: `Excelente profissional. Já realizei duas sessões de fotos e fiquei extremamente satisfeito com o trabalho.`,
  },
  {
    author: "erika pucci",
    rating: 5,
    date: "2023-02-16",
    when: "3 anos atrás",
    text: `Super profissional! Adorei o resultado!`,
  },
  {
    author: "Ana Carvalho",
    rating: 5,
    date: "2023-02-02",
    when: "3 anos atrás",
    text: `Um profissional fora da curva, tem amor ao que faz e muita competência, indico para todos que eu conheço.`,
  },
  {
    author: "João Antônio Xavier Bonfietti",
    rating: 5,
    date: "2022-11-11",
    when: "3 anos atrás",
    text: `Alexandre foi super atencioso, profissional exemplar de muita qualidade no que faz!`,
  },
  {
    author: "Paula Casini de Lucca",
    rating: 5,
    date: "2022-11-02",
    when: "3 anos atrás",
    text: `O Alê é um ótimo profissional! Muito simpático e paciente. Eu nunca havia sido fotografada por um profissional antes e ele, com sua experiência e técnica, ajudou muito durante o ensaio... E o resultado das fotos ficou excelente! Super recomendo!`,
  },
  {
    author: "Pamela Santos",
    rating: 5,
    date: "2022-10-21",
    when: "3 anos atrás",
    text: `Sensacional! As fotos ficaram perfeitas!`,
  },
  {
    author: "Bianca Nicolau",
    rating: 5,
    date: "2022-10-12",
    when: "3 anos atrás",
    text: `Alexandre tem comprometimento e entrega um trabalho excepcional e rápido. Gostei muito de trabalhar com ele e o recomendo para quem precisa de fotos profissionais.`,
  },
  {
    author: "Lucas Fonseca",
    rating: 5,
    date: "2022-09-20",
    when: "4 anos atrás",
    text: `O Ale é um profissional excepcional.
Extremamente carismático, MUITO paciente e com uma técnica fora do padrão (o que torna toda experiência incrível).
Recomendo a todas as pessoas que procuram um profissional que se preocupa com o objetivo do seu cliente e faz de tudo para consegui alcançá-lo.`,
  },
  {
    author: "Katherine Heide",
    rating: 5,
    date: "2022-08-31",
    when: "4 anos atrás",
    text: `Experiência incrível!
O Alê é um profissional excelente, muito técnico, simpático e divertido.
Deixa o ensaio leve e os resultados foram os melhores possíveis.
Recomendo 100%!`,
  },
  {
    author: "Janiquele Ferreira",
    rating: 5,
    date: "2022-08-17",
    when: "4 anos atrás",
    text: `Boa noite! Passando pra parabenizar pelo trabalho, adorei as Fotos… ficaram ótimas`,
  },
  {
    author: "Bruna Maciel",
    rating: 5,
    date: "2022-07-11",
    when: "4 anos atrás",
    text: `O trabalho do Alê foi impecável no nosso evento! As fotos ficaram incríveis, muito profissionais e de ótima qualidade, sem contar a simpatia e paciência que teve com a nossa equipe. Super recomendo!`,
  },
  {
    author: "Felipe Sommerhauzer",
    rating: 5,
    date: "2022-06-30",
    when: "4 anos atrás",
    text: `Com certeza o maior fotógrafo executivo do pais, senão do mundo, não tem pra ngm`,
  },
  {
    author: "Roberto Serra",
    rating: 5,
    date: "2022-06-19",
    when: "4 anos atrás",
    text: `Excelente profissional.`,
  },
  {
    author: "Paulo V.Graciano",
    rating: 5,
    date: "2022-05-29",
    when: "4 anos atrás",
    text: `Ale é um excelente profissional e extremamente habilidoso e atencioso! A qualidade do seu serviço é ótima e no mesmo ensaio consegue trazer várias opções de fotos em diferentes contextos. Muito Obrigado Ale.`,
  },
  {
    author: "Sandra Silva",
    rating: 5,
    date: "2022-05-28",
    when: "4 anos atrás",
    text: `Profissional super acolhedor. Muito atencioso, técnico e conhecimento de ponta! Super indico! Amei a qualidade das fotos!`,
  },
  {
    author: "Thais Barbosa",
    rating: 5,
    date: "2022-04-07",
    when: "4 anos atrás",
    text: `Ótimo trabalho! Muito atencioso e competente!! Adorei!!`,
  },
  {
    author: "Jeanice de Azevedo Aguiar",
    rating: 5,
    date: "2022-03-03",
    when: "4 anos atrás",
    text: `Amei o trabalho realizado pelo Ale Fotógrafo, que foi incrível no meu "micro" ensaio... rsssssss.
Foi atencioso, muito paciente, com ótimas orientações e claro, com resultado maior do que eu esperava.
Muito obrigada caro Ale Fotógrafo. 🙏🏻`,
  },
  {
    author: "Sarah Madeira",
    rating: 5,
    date: "2022-03-02",
    when: "4 anos atrás",
    text: `Excelente profissional!`,
  },
  {
    author: "Patricia Midões",
    rating: 5,
    date: "2022-02-23",
    when: "4 anos atrás",
    text: `Tive uma ótima experiência ao fazer o meu ensaio fotográfico! O fotógrafo foi extremamente profissional. Me deu  instruções sobre cada look e cada posse, com paciência e humor! Super recomendo a todos que buscam a construção de uma imagem corporativa com muita competência. Obrigada Alexandre!!`,
  },
  {
    author: "José Carlos Ribeiro de Oliveira",
    rating: 4,
    date: "2022-02-22",
    when: "4 anos atrás",
    text: `Gostei muito de resultado final, mas acredito que um pouco mais de tempo e de recursos (estrutura) talvez teríamos mais opções para avaliar.`,
  },
  {
    author: "Rodrigo L Silva",
    rating: 5,
    date: "2022-02-10",
    when: "4 anos atrás",
    text: `Profissional comprometido, recomendo.`,
  },
  {
    author: "Michel Abud",
    rating: 5,
    date: "2022-02-10",
    when: "4 anos atrás",
    text: `No início estava com receio, sem graça, nunca tinha feito algo parecido.. mas o Alex é super descomplicado, conseguiu tirar as melhores fotos. Profissional diferenciado e transmite a paixão pelo que faz.`,
  },
  {
    author: "TM Santoro",
    rating: 5,
    date: "2022-02-03",
    when: "4 anos atrás",
    text: `Excelente profissional, sério, comprometido com a qualidade  e a satisfação do cliente. Gratidão pela paciência!`,
  },
  {
    author: "Renato Lima",
    rating: 5,
    date: "2022-01-31",
    when: "4 anos atrás",
    text: `Excelente trabalho`,
  },
  {
    author: "Renata Fernandes",
    rating: 5,
    date: "2022-01-31",
    when: "4 anos atrás",
    text: `Excelente. O Alê é um ótimo profissional, atencioso e as fotos superaram as expectativas!`,
  },
  {
    author: "Jeffferson Augusto Nascimento Pires",
    rating: 5,
    date: "2022-01-18",
    when: "4 anos atrás",
    text: `Um Excelente Profissional, atencioso, prestativo, da todo o suporte necessário, criativo,  entrega com eficiência e agilidade.`,
  },
  {
    author: "Priscila Guedes",
    rating: 5,
    date: "2021-12-19",
    when: "4 anos atrás",
    text: `O Alê é um excelente profissional!`,
  },
  {
    author: "Viviane Souza",
    rating: 5,
    date: "2021-12-16",
    when: "4 anos atrás",
    text: `Trabalho sensacional!!!!!!`,
  },
  {
    author: "Leonardo Maza",
    rating: 5,
    date: "2021-11-09",
    when: "5 anos atrás",
    text: `O Ale é um excelente profissional. Super dedicado e atencioso com o cliente. Gostei muito do resultado das fotos e certamente recomendaria o seu trabalho.`,
  },
  {
    author: "Carina Carmelina",
    rating: 5,
    date: "2021-10-12",
    when: "5 anos atrás",
    text: `Fantástico!!!! As fotos conseguiram transparecer a imagem profissional que desejo transmitir aos meus clientes.`,
  },
  {
    author: "Matheus Dorigatti Soldatelli",
    rating: 5,
    date: "2021-09-21",
    when: "5 anos atrás",
    text: `Excelente trabalho! Certamente irei repetir minhas fotos em um momento oportuno! Recomendo muito.`,
  },
  {
    author: "Mariah Franco Mazza",
    rating: 5,
    date: "2021-09-08",
    when: "5 anos atrás",
    text: `Trabalhar com o Ale foi extremamente agradável, além de ser um excelente profissional soube deixar uma sessão de fotos de 9h leve e descontraída. Indico!`,
  },
  {
    author: "Fabricio Galvano Gomes",
    rating: 5,
    date: "2021-09-03",
    when: "5 anos atrás",
    text: `Ótimo fotógrafo! Dedicado e de bom gosto!`,
  },
  {
    author: "Henrique Silva Souza",
    rating: 5,
    date: "2021-09-02",
    when: "5 anos atrás",
    text: `Ale, simplesmente sensacional, operou um milagre ao conseguir fotos boas minha, super profissional.

Obrigado Ale, parabéns mais uma vez.`,
  },
  {
    author: "Luana Lennon",
    rating: 5,
    date: "2021-08-25",
    when: "5 anos atrás",
    text: `Conheci o serviço do Ale procurando por referências em fotos profissionais para o mundo corporativo (exemplo: currículos, palestras e LinkedIn). De fato, através da sua enorme bagagem profissional como fotógrafo, suas técnicas, equipamentos, simpatia, profissionalismo e detalhismo, o processo para um ensaio fotográfico vai muito além do que uma pessoa leiga e tímida como eu, poderia imaginar ou conseguir, sem o suporte excepcional de um profissional como o Ale. Na verdade, o resultado é praticamente um milagre! 😁
Agradeço muito a pontualidade e a cordialidade em todo o processo!!`,
  },
  {
    author: "José Eduardo Riceto Loyola Júnior",
    rating: 5,
    date: "2021-06-27",
    when: "5 anos atrás",
    text: `Muito profissional, tem ideias fantásticas pra composição. Extremamente experiente e atencioso.`,
  },
  {
    author: "Isa Barreira",
    rating: 5,
    date: "2021-06-14",
    when: "5 anos atrás",
    text: `Resultado alem do esperado. Simpatia no atendimento.`,
  },
  {
    author: "Cristian Mella",
    rating: 5,
    date: "2021-06-13",
    when: "5 anos atrás",
    text: `Boa atenção. Ótimo costo-beneficio. Um grande profissional.
Obrigado, Alex.`,
  },
  {
    author: "Samira Rodrigues Santos",
    rating: 5,
    date: "2021-06-06",
    when: "5 anos atrás",
    text: `Experiência incrível de fotografar com o Alê!

Durante toda a sessão o Alê me guiou e orientou. Não poupa esforços para fazer o melhor trabalho! É atento a cada detalhe para fotografar nossas melhores poses e ângulos!

Foi uma experiência encantadora! Eu sou tímida e meio travadona para fotos, mas o Alê tem o dom de nos deixar cada vez mais à vontade. No final das contas eu saí do estúdio me sentindo A modelo! Haha E quero voltar, é uma experiência única que nos valoriza como pessoas e eleva a auto-estima! Adorei de verdade! Obrigada Alê!`,
  },
  {
    author: "Rodrigo Videira",
    rating: 5,
    date: "2021-06-06",
    when: "5 anos atrás",
    text: `Muito profissional e competente. Preocupado a todo momento com a estética das fotos e muito atento aos detalhes. Ensaio correu super tranquilo, me deu total apoio e o resultado ficou excelente, muito melhor do que o esperado. Altamente recomendado.`,
  },
  {
    author: "Clara Laface",
    rating: 5,
    date: "2021-06-05",
    when: "5 anos atrás",
    text: `Excelente profissional, conseguiu captar a essência que eu queria transmitir nas minhas fotos profissionais! Recomendo!`,
  },
  {
    author: "Francisco Bertoldo",
    rating: 5,
    date: "2021-05-26",
    when: "5 anos atrás",
    text: `Excelente profissional! Muito atencioso e detalhista. Dá mtas dicas importantes. As fotos ficaram ótimas, fiquei muito satisfeito com o trabalho.`,
  },
  {
    author: "Katia dos Santos",
    rating: 5,
    date: "2021-05-21",
    when: "5 anos atrás",
    text: `Excelente ensaio de fotos profissionais, ficou muito bom.`,
  },
  {
    author: "Renato Cassou",
    rating: 5,
    date: "2021-05-11",
    when: "5 anos atrás",
    text: `Entregou o que combinou e um.pouco mais`,
  },
  {
    author: "Luciana Ribeiro",
    rating: 4,
    date: "2021-04-22",
    when: "5 anos atrás",
    text: `Adorei fazer as fotos com o Ale. Me senti super confortável e adorei os resultados.`,
  },
  {
    author: "Perdedor esperando seu fim",
    rating: 5,
    date: "2021-03-24",
    when: "5 anos atrás",
    text: `Profissional de excelente qualidade de trabalho, muito atencioso, super detalhista, extrae o melhor de cada foto de forma muito autêntica.`,
  },
  {
    author: "Carolina Marani",
    rating: 5,
    date: "2021-03-23",
    when: "5 anos atrás",
    text: `Ale é um profissional completo! Cria excelente ambiente para deixar o cliente à vontade de forma respeitosa a agradável. Utilizando de pura técnica ajusta luz, cenário atendendo de forma perfeita a expectativa! Eu amei as minhas fotos e te recomendo essa experiência!`,
  },
  {
    author: "Rafael De Cicco",
    rating: 5,
    date: "2021-03-21",
    when: "5 anos atrás",
    text: `Alexandre é um profissional incrível!  Super competente, conhece bem o que faz, e o resultado do seu trabalho foi incrível! Recomendo!`,
  },
  {
    author: "Andrea Friaça",
    rating: 5,
    date: "2021-03-21",
    when: "5 anos atrás",
    text: `Simplesmente adorei! Show!!!`,
  },
  {
    author: "Leonardo Pereira",
    rating: 5,
    date: "2021-03-18",
    when: "5 anos atrás",
    text: `Ótimo fotógrafo! Sempre trazendo boas idéias e profissionalismo aos trabalhos! recomendo mto.`,
  },
  {
    author: "Alessandra Capatto",
    rating: 5,
    date: "2021-03-11",
    when: "5 anos atrás",
    text: `Fiz a minha primeira sessão de fotos com o Alê hoje, foi muito legal e as fotos ficaram incríveis! Super recomendo e espero fazer mais fotos com ele em breve!`,
  },
  {
    author: "Flavia Perssonelli",
    rating: 5,
    date: "2021-02-22",
    when: "5 anos atrás",
    text: `Já contratei o serviço 2 vezes e em ambas o resultado foi espetacular.
Além de dar toda atenção, as fotos ficaram excelentes e entregou super rápido. Recomendo!`,
  },
  {
    author: "Rafael Barreto Rodrigues",
    rating: 5,
    date: "2021-02-09",
    when: "5 anos atrás",
    text: `Ótima experiência, profissional competente, atencioso e detalhista, gostei muito do trabalho!!!`,
  },
  {
    author: "Karen Cristina Pereira Silva",
    rating: 5,
    date: "2021-02-03",
    when: "5 anos atrás",
    text: `Profissional pontual, rápido, super experiente!!!
Tem um humor muito legal, uma energia super boa!!!
Hoje recebi as fotos e elas ficaram incríveis!!!
Super recomendo e já virou nosso fotógrafo!!!
A Clínica Odontológica Nerak e sua equipe agradece seu profissionalismo!!!`,
  },
  {
    author: "Gustavo Pereira",
    rating: 5,
    date: "2021-01-27",
    when: "5 anos atrás",
    text: `Trabalho de altíssimo nível, recomendo a todos.`,
  },
  {
    author: "Bruno Alencar",
    rating: 5,
    date: "2021-01-23",
    when: "5 anos atrás",
    text: `O trabalho feito com o Ale foi uma experiência sensacional! O trabalhou não só atendeu a expectativa, como superou, dada a qualidade do trabalho oferecido. Por certo quando for atualizar as fotos, procurarei ele novamente.`,
  },
  {
    author: "Débora Anjos",
    rating: 5,
    date: "2020-12-21",
    when: "5 anos atrás",
    text: `O Ale é um profissional incrível! Especialista no que faz! Me deixou super a vontade, conversou bastante,  deu várias dicas e conduziu a sessão de fotos de forma leve, tranquila e dinâmica! As fotos ficaram sensacionais! Super recomendo! Vale muito o investimento 👏👏`,
  },
  {
    author: "Luciana Bravo",
    rating: 5,
    date: "2020-03-17",
    when: "6 anos atrás",
    text: `Excelente fotógrafo o Alê! Fotografa com alegria e dá um up no nosso visual. Fotos maravilhosas!`,
  },
  {
    author: "Polyana Sartori",
    rating: 5,
    date: "2020-03-16",
    when: "6 anos atrás",
    text: `Excelente profissional e trabalho nota 1000!!!`,
  },
  {
    author: "Gzi Andre'",
    rating: 5,
    date: "2020-03-10",
    when: "6 anos atrás",
    text: `Fotógrafo top demais, indico!!`,
  },
  {
    author: "Tereza Souza",
    rating: 5,
    date: "2020-02-29",
    when: "6 anos atrás",
    text: `EXCELENTE PROFISSIONAL !!`,
  },
  {
    author: "Wilson R.de Sa",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
    text: `Ale parabéns pelo trabalho.
Você sua equipe sempre animados e dispostos a atender as solicitações. A
cada click de suas fotos você consegue de maneira incrível eternizar nossos momentos.
Show de bola.`,
  },
  {
    author: "Wellington Moreira Rocha",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
    text: `O Alexandre e sua equipe sempre nos foi muito solicito , educado e consegue captar o que tem de mais precioso através de seus retratos.

Recomendo , excelente profissional`,
  },
  {
    author: "Aline Paquita",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
    text: `Otimo profissional, atendeu exatamente oq esperavamos com o video de apresentação da nossa loja, recomendo e com certeza faremos outros trabalhos com ele assim q necessario`,
  },
  {
    author: "Tiago Cavalcanti",
    rating: 5,
    date: "2019-07-27",
    when: "6 anos atrás",
    text: `Fotógrafo extremamente competente! A foto do Linkedin ficou exatamente como eu esperava! Recomendo!`,
  },
  {
    author: "Eduardo Sampaio",
    rating: 5,
    date: "2019-06-27",
    when: "6 anos atrás",
    text: `Simpatia e profissionalismo.  Deixou-nos totalmente à vontade e as fotos ficaram ótimas.  Recomendo-o sem qualquer restrição.`,
  },
  {
    author: "thiago dos santos",
    rating: 5,
    date: "2019-06-24",
    when: "6 anos atrás",
    text: `Fotógrafo corporativo, muito top, surpreendente , comprometido e muito rápido na entrega nota 10, parabéns.`,
  },
  {
    author: "Danina Silva",
    rating: 4,
    date: "2018-08-10",
    when: "Editado 6 anos atrás",
    text: `Bons profissionais.`,
  },
  {
    author: "Marcos Eduardo",
    rating: 5,
    date: "2017-11-12",
    when: "6 anos atrás",
    text: `Excelente fotógrafo, pontualidade e qualidade ótima.`,
  },
  {
    author: "Paula Machado",
    rating: 5,
    date: "2017-11-12",
    when: "6 anos atrás",
    text: `Super recomendo`,
  },
];

export const googleRatingsOnly: GoogleRatingOnly[] = [
  {
    author: "Fernando",
    rating: 1,
    date: "2026-04-04",
    when: "8 meses atrás",
  },
  {
    author: "Vanderlei Moraes",
    rating: 5,
    date: "2025-07-11",
    when: "um ano atrás",
  },
  {
    author: "Deise Vecchi",
    rating: 5,
    date: "2025-03-02",
    when: "um ano atrás",
  },
  {
    author: "marcia garcia",
    rating: 5,
    date: "2024-08-12",
    when: "2 anos atrás",
  },
  {
    author: "Larissa Koloszuk",
    rating: 5,
    date: "2024-05-20",
    when: "2 anos atrás",
  },
  {
    author: "E Watanabe",
    rating: 3,
    date: "2024-04-28",
    when: "2 anos atrás",
  },
  {
    author: "MRM ASSESSORIA CONTABIL",
    rating: 5,
    date: "2023-06-20",
    when: "3 anos atrás",
  },
  {
    author: "Silvia OSSO",
    rating: 5,
    date: "2023-02-28",
    when: "3 anos atrás",
  },
  {
    author: "L. Lacerda",
    rating: 5,
    date: "2022-09-14",
    when: "4 anos atrás",
  },
  {
    author: "STEFANO MONTEIRO",
    rating: 5,
    date: "2022-08-31",
    when: "4 anos atrás",
  },
  {
    author: "Giuseppe Pimentel",
    rating: 5,
    date: "2022-06-02",
    when: "4 anos atrás",
  },
  {
    author: "Oscar OG",
    rating: 5,
    date: "2022-03-23",
    when: "4 anos atrás",
  },
  {
    author: "Loreni Perácio",
    rating: 5,
    date: "2021-12-16",
    when: "4 anos atrás",
  },
  {
    author: "Verônica Klava",
    rating: 5,
    date: "2021-12-13",
    when: "4 anos atrás",
  },
  {
    author: "Wanderley Rodrigues",
    rating: 5,
    date: "2021-10-06",
    when: "5 anos atrás",
  },
  {
    author: "Gerson Molizini",
    rating: 5,
    date: "2021-10-03",
    when: "5 anos atrás",
  },
  {
    author: "Ana Pimenta",
    rating: 5,
    date: "2021-06-24",
    when: "5 anos atrás",
  },
  {
    author: "Juliana Della Aversana",
    rating: 5,
    date: "2021-05-09",
    when: "5 anos atrás",
  },
  {
    author: "dotz lineagro",
    rating: 4,
    date: "2021-04-22",
    when: "5 anos atrás",
  },
  {
    author: "Tassia Cristina Alves da Silva",
    rating: 5,
    date: "2021-03-22",
    when: "5 anos atrás",
  },
  {
    author: "Nathércia Silva",
    rating: 5,
    date: "2021-01-26",
    when: "5 anos atrás",
  },
  {
    author: "Leonardo Johnson Scandola",
    rating: 5,
    date: "2021-01-26",
    when: "5 anos atrás",
  },
  {
    author: "Monica Garcia",
    rating: 5,
    date: "2020-03-20",
    when: "Editado 5 anos atrás",
  },
  {
    author: "Patricia Bertole",
    rating: 5,
    date: "2020-03-16",
    when: "6 anos atrás",
  },
  {
    author: "Anderson Prime",
    rating: 5,
    date: "2020-03-16",
    when: "6 anos atrás",
  },
  {
    author: "isabel Cristina Lopes Marques",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
  },
  {
    author: "Diego Mendes",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
  },
  {
    author: "Carla Pascale",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
  },
  {
    author: "Adriano Bello",
    rating: 5,
    date: "2020-02-28",
    when: "6 anos atrás",
  },
  {
    author: "Silmara Kuster",
    rating: 5,
    date: "2019-11-12",
    when: "6 anos atrás",
  },
  {
    author: "Marcia Regina do Nascimento Ricci",
    rating: 5,
    date: "2019-09-16",
    when: "6 anos atrás",
  },
];

export const reviewSchema = googleReviews.slice(0, 8).map((r) => ({
  "@type": "Review",
  author: { "@type": "Person", name: r.author },
  datePublished: r.date,
  reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
  reviewBody: r.text,
}));

export const aggregateRatingSchema = {
  "@type": "AggregateRating",
  ratingValue: googleReviewsSummary.ratingValue,
  reviewCount: googleReviewsSummary.reviewCount,
  bestRating: googleReviewsSummary.bestRating,
  worstRating: 1,
};

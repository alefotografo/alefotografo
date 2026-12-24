/**
 * Fotos distribuídas nas páginas de serviço (faixas PhotoStrip).
 * Curadoria fixa e pequena: URL real do acervo + alt descritivo por página.
 * NÃO importar categoryImages.json aqui — ele pesa ~330 KB e só pode
 * carregar na rota da galeria.
 */
export type StripPhoto = { src: string; alt: string };

export const SERVICE_PHOTO_STRIPS: Record<string, StripPhoto[]> = {
  "/foto-profissional/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_mila-rodrigues-da-silva-4.jpg",
      alt: "Retrato profissional em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_murilo-e-francisco-adv-8.jpg",
      alt: "Retrato profissional em São Paulo — foto 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_gustavo-pereira-13.jpg",
      alt: "Retrato profissional em São Paulo — foto 3",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_emilio-carazzai-3.jpg",
      alt: "Retrato profissional em São Paulo — foto 4",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_dr-marcelo-braga-2.jpg",
      alt: "Retrato profissional em São Paulo — foto 5",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_luciana-ribeiro-4.jpg",
      alt: "Retrato profissional em São Paulo — foto 6",
    },
  ],
  "/fotos-corporativas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-92.jpg",
      alt: "Reunião de diretoria em fotos corporativas — seis executivos de terno na mesa de negociação",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-11.jpg",
      alt: "Equipe de colaboradores no escritório durante produção de fotos corporativas",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ala-servicos-1.jpg",
      alt: "Reunião corporativa com equipe de atendimento servindo café no escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-113.jpg",
      alt: "Colaboradores em operação logística fotografados para o banco de imagens da empresa",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-259.jpg",
      alt: "Três profissionais em reunião informal registrados em fotografia corporativa",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-31.jpg",
      alt: "Equipe separando produtos no galpão durante sessão de fotos corporativas",
    },
  ],
  "/fotografia-para-clinicas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos_driuri-tomaz-de-vasconcelos-7.JPG",
      alt: "Médico em consulta com paciente em clínica de São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_mila-rodrigues-da-silva-1.JPG",
      alt: "Médica no consultório com prontuário e laptop",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_dradaisy-8.JPG",
      alt: "Dentista na recepção da clínica em retrato profissional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-24.JPG",
      alt: "Médica na sala de atendimento da clínica Gran Life",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-114.JPG",
      alt: "Consultório médico equipado fotografado para clínica em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-142.JPG",
      alt: "Sala de procedimentos da clínica com equipamentos fotografados",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-189.JPG",
      alt: "Sala de atendimento da clínica médica em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_medsenior-santana-2.JPG",
      alt: "Equipe de clínica trabalhando na sala de atendimento MedSênior",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_medsenior-santana-15.JPG",
      alt: "Recepção de clínica médica com funcionário no balcão",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_medsenior-sumarezinho-9.JPG",
      alt: "Recepção ampla de clínica com equipe no atendimento",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_medsenior-tatuape-11.JPG",
      alt: "Balcão de atendimento de clínica com colaboradores em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-16.JPG",
      alt: "Recepção de clínica médica fotografada em São Paulo",
    },
  ],
  "/fotografia-de-arquitetura/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/arquitetura-interiores_instituto-rauen-137.jpg",
      alt: "Fotografia do acervo — arquitetura interiores instituto rauen 137",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/arquitetura-interiores_instituto-rauen-12.jpg",
      alt: "Fotografia do acervo — arquitetura interiores instituto rauen 12",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/arquitetura-interiores_instituto-rauen-134.jpg",
      alt: "Fotografia do acervo — arquitetura interiores instituto rauen 134",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/arquitetura-interiores_adv-29.jpg",
      alt: "Fotografia do acervo — arquitetura interiores adv 29",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/fotografo-de-arquitetura-em-sao-paulo_vibra-vila-mascote-35.jpg",
      alt: "Fotografia do acervo — fotografo de arquitetura em sao paulo vibra vila mascote 35",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/fotografo-de-arquitetura-em-sao-paulo_apto-pocos-de-caldas-159.JPG",
      alt: "Fotografia do acervo — fotografo de arquitetura em sao paulo apto pocos de caldas 159",
    },
  ],
  "/fotografia-de-construcao/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-11.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 11",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-9.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 9",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-10.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 10",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-2.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-8.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 8",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_dsc0001.jpg",
      alt: "Fotografia do acervo — industrial dsc0001",
    },
  ],
  "/fotografia-de-produto/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/fotografo-de-culinaria-em-sao-paulo_peixe-ao-cubo-1.JPG",
      alt: "Fotografia do acervo — fotografo de culinaria em sao paulo peixe ao cubo 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/fotografo-de-culinaria-em-sao-paulo_peixe-ao-cubo-2.JPG",
      alt: "Fotografia do acervo — fotografo de culinaria em sao paulo peixe ao cubo 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/fotografo-de-culinaria-em-sao-paulo_peixe-ao-cubo-6.JPG",
      alt: "Fotografia do acervo — fotografo de culinaria em sao paulo peixe ao cubo 6",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/culinaria_alefotografo-42.jpg",
      alt: "Fotografia do acervo — culinaria alefotografo 42",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/culinaria_yoi-35.jpg",
      alt: "Fotografia do acervo — culinaria yoi 35",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89790/fotografo-de-bebidas-em-sao-paulo_fotografia-de-drink-12.jpg",
      alt: "Fotografia do acervo — fotografo de bebidas em sao paulo fotografia de drink 12",
    },
  ],
  "/fotografia-executiva/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_helio-martins-borges-filho-8.jpg",
      alt: "Retrato executivo em São Paulo — homem de terno em escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_murilo-e-francisco-adv-8.jpg",
      alt: "Retrato de sócios advogados em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_yuri-71.jpg",
      alt: "Headshot executivo com braços cruzados",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_helio-martins-borges-filho-4.jpg",
      alt: "Retrato profissional de executivo em consultório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_retratos-corporativos-30.jpg",
      alt: "Retrato executivo feminino ao ar livre",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_retratos-corporativos-27.jpg",
      alt: "Retrato corporativo externo de liderança",
    },
  ],
  "/eventos-corporativos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_encontro-farmarcas-2022-2467.JPG",
      alt: "Recepção de executivo no tapete vermelho em evento corporativo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-de-posse-e-comemoracao-de-25-anos-434.jpg",
      alt: "Cerimônia de 25 anos de associação em evento corporativo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_encontro-farmarcas-2022-5173.JPG",
      alt: "Apresentação no palco com mascote em convenção empresarial",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_8-forum-abradilan-2023-709.jpg",
      alt: "Painel de fórum empresarial fotografado em evento corporativo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_hinode-481.jpg",
      alt: "Palestrante em encontro nacional de diamantes fotografado",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_hinode-217.jpg",
      alt: "Apresentador no palco com plateia em evento corporativo",
    },
  ],
  "/fotografia-para-advogados/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_fotografia-de-advogados-4.jpg",
      alt: "Sócios de escritório de advocacia na entrada da banca em fotografia profissional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_gg-adv-2.JPG",
      alt: "Foto de grupo da equipe de advogados do escritório em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_retrato-profissional-de-advogados-13.jpg",
      alt: "Equipe de advogados trabalhando na sala compartilhada do escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_retrato-profissional-de-advogados-15.jpg",
      alt: "Reunião de sócios advogados ao redor da mesa de negociação",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_fotografia-de-advogados-3.jpg",
      alt: "Dois advogados sócios posando no escritório com parede da banca ao fundo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_dramaria-helena-7.JPG",
      alt: "Advogada com os braços cruzados na recepção do escritório de advocacia",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_salomao-concursos-177.JPG",
      alt: "Equipe de advogados reunida em foto institucional no escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_liberius-105.JPG",
      alt: "Reunião de equipe jurídica com advogado apresentando gráfico na tela",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_liberius-7.JPG",
      alt: "Advogados e estagiários trabalhando em estações na sala do escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_fotografia-profissional-de-advogados-15.jpg",
      alt: "Advogado de terno na parede com o nome da banca de advocacia",
    },
  ],
  "/fotos-profissionais-medicos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos_driuri-tomaz-de-vasconcelos-7.JPG",
      alt: "Médico em consulta com paciente durante sessão de fotos profissionais para médicos",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos_drgregory-nicolas-58.JPG",
      alt: "Dupla de médicos de jaleco fotografada na escada da clínica em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_mila-rodrigues-da-silva-1.JPG",
      alt: "Médica no consultório com prontuário e laptop em retrato profissional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_mila-rodrigues-da-silva-14.JPG",
      alt: "Retrato profissional de médica em ambiente clínico em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_dradaisy-8.JPG",
      alt: "Dentista na recepção da clínica em foto profissional corporativa",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_dra-luciana-xavier-24.JPG",
      alt: "Dentista no consultório com imagem de sorriso no monitor durante sessão de fotos",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-16.JPG",
      alt: "Recepção de clínica médica fotografada em São Paulo",
    },
  ],
  "/fotografo-empresarial/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-92.jpg",
      alt: "Reunião de diretoria com seis executivos de terno fotografada",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-62.jpg",
      alt: "Foto de grupo de cinco executivos em fotografia empresarial",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-258.jpg",
      alt: "Equipe reunida na cafeteria do escritório em foto empresarial",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-259.jpg",
      alt: "Três profissionais em reunião informal fotografados",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_antonio-logigo-120.jpg",
      alt: "Retrato empresarial com skyline de São Paulo ao fundo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_assurant-brazil-135.jpg",
      alt: "Retrato profissional de executivo em fotografia empresarial",
    },
  ],
  "/fotografo-de-feira-de-negocios/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0048.jpg",
      alt: "Estande da Tecfil em feira de negócios com visitantes em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios_conexao-farma-2024-260.JPG",
      alt: "Cobertura fotográfica da feira Conexão Farma em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios-em-sao-paulo_schulz-48.jpg",
      alt: "Estande da Schulz em feira de negócios fotografado",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0049.jpg",
      alt: "Estande corporativo em feira com equipe recebendo visitantes",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0024.jpg",
      alt: "Estande da Grundfos com público em feira de negócios",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0016.jpg",
      alt: "Parede de estande da Grundfos fotografada em feira",
    },
  ],
  "/fotografia-industrial/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-11.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 11",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-9.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 9",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-14.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 14",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-5.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 5",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_dsc7266.jpg",
      alt: "Fotografia do acervo — industrial dsc7266",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_ale5878.JPG",
      alt: "Fotografia do acervo — industrial ale5878",
    },
  ],
  "/fotografia-de-logistica/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-1.jpg",
      alt: "Fotografia do acervo — fotografia de logistica fotografo de logistica 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-59.jpg",
      alt: "Fotografia do acervo — fotografia de logistica fotografo de logistica 59",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-51.jpg",
      alt: "Fotografia do acervo — fotografia de logistica fotografo de logistica 51",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-41.jpg",
      alt: "Fotografia do acervo — fotografia de logistica fotografo de logistica 41",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-26.jpg",
      alt: "Fotografia do acervo — fotografia de logistica fotografo de logistica 26",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-6.jpg",
      alt: "Fotografia do acervo — fotografia de logistica fotografo de logistica 6",
    },
  ],
  "/fotografo-de-confraternizacao/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-701.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 701",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_mutant-565.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes mutant 565",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-667.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 667",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-695.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 695",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_kc2017-1103.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes kc2017 1103",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_ibgc-167.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes ibgc 167",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-699.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 699",
    },
  ],
  "/fotos-aereas-e-drone/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-2.jpg",
      alt: "Fotografia do acervo — fotos aereas fotos aereas de empresas empreendimentos captadas por drone helicopetero fotografo aereo especializado 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-7.jpg",
      alt: "Fotografia do acervo — fotos aereas fotos aereas de empresas empreendimentos captadas por drone helicopetero fotografo aereo especializado 7",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado.JPG",
      alt: "Fotografia do acervo — fotos aereas fotos aereas de empresas empreendimentos captadas por drone helicopetero fotografo aereo especializado",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas-em-sao-paulo_sesi-maua-5.jpg",
      alt: "Fotografia do acervo — fotos aereas em sao paulo sesi maua 5",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas-em-sao-paulo_sesi-maua-19.jpg",
      alt: "Fotografia do acervo — fotos aereas em sao paulo sesi maua 19",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas-em-sao-paulo_sesi-sbc-1.jpg",
      alt: "Fotografia do acervo — fotos aereas em sao paulo sesi sbc 1",
    },
  ],
  "/ensaio-editorial-e-moda/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_mila-rodrigues-da-silva-10.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino mila rodrigues da silva 10",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_ana-lucia-oliveira-di-bartolomeo-2.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino ana lucia oliveira di bartolomeo 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_vanessa-45.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino vanessa 45",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_luciana-ribeiro-4.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino luciana ribeiro 4",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_dra-andrea-friaca-25.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino dra andrea friaca 25",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_renata-marques-26.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino renata marques 26",
    },
  ],
  "/corporate-photographer-sao-paulo/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_assurant-brazil-118.jpg",
      alt: "Fotografia do acervo — fotografia corporativa em sao paulo assurant brazil 118",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-258.jpg",
      alt: "Fotografia do acervo — fotografia corporativa em sao paulo contactone 258",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-295.jpg",
      alt: "Fotografia do acervo — fotografia corporativa em sao paulo contactone 295",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-96.jpg",
      alt: "Fotografia do acervo — fotografia corporativa em sao paulo adv 96",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_antonio-logigo-120.jpg",
      alt: "Fotografia do acervo — fotografia corporativa em sao paulo antonio logigo 120",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_rql-151.jpg",
      alt: "Fotografia do acervo — fotografia corporativa em sao paulo rql 151",
    },
  ],
  "/fotografia-de-estandes-e-stands/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0048.jpg",
      alt: "Estande da Tecfil em feira com visitantes circulando",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios-em-sao-paulo_procooler-10.jpg",
      alt: "Estande da Procooler fotografado em feira de negócios",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios-em-sao-paulo_schulz-48.jpg",
      alt: "Estande da Schulz em feira de negócios em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0049.jpg",
      alt: "Estande corporativo com equipe em pé de feira",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0024.jpg",
      alt: "Estande da Grundfos movimentado em feira de negócios",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/feiras_feiras-stand-fotografo-oficial-de-feiras-stands-exposicoes-alefotografo0016.jpg",
      alt: "Fachada de estande Grundfos fotografada em exposição",
    },
  ],
  "/headshots-corporativos-em-volume/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_paulo-henrique-gomes-camara-8.jpg",
      alt: "Fotografia do acervo — fotografia de retrato profissional em sao paulo paulo henrique gomes camara 8",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_gustavo-pereira-13.jpg",
      alt: "Fotografia do acervo — fotografia de retrato profissional em sao paulo gustavo pereira 13",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_dr-marcelo-braga-2.jpg",
      alt: "Fotografia do acervo — fotografia de retrato profissional em sao paulo dr marcelo braga 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/retratos-corporativos-em-sao-paulo_eduardo-5.jpg",
      alt: "Fotografia do acervo — retratos corporativos em sao paulo eduardo 5",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_yuri-71.jpg",
      alt: "Fotografia do acervo — fotografo de retratos corporativos yuri 71",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_retratos-corporativos-30.jpg",
      alt: "Fotografia do acervo — fotografo de retratos corporativos retratos corporativos 30",
    },
  ],

  "/fotografia-de-premiacoes-e-galas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-699.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 699",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_mutant-565.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes mutant 565",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-667.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 667",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-695.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes swift 695",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_kc2017-1103.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes kc2017 1103",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_ibgc-167.jpg",
      alt: "Fotografia do acervo — festa da firma confraternizacoes ibgc 167",
    },
  ],
  "/fotografia-de-palestras-e-congressos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-184.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos em sao paulo jantar abradilan 2019 184",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_angem-130.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos em sao paulo angem 130",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/eventos-corporativos_dasa-107.jpg",
      alt: "Fotografia do acervo — eventos corporativos dasa 107",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/eventos-corporativos_fotografo-de-eventos-corporativos-eventos-pessoas-em-evento-fotos-de-eventos-corporaticos-alefotografo0176.jpg",
      alt: "Fotografia do acervo — eventos corporativos fotografo de eventos corporativos eventos pessoas em evento fotos de eventos corporaticos alefotografo0176",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_cristalia-latino-farma-convencao-2022-174.jpg",
      alt: "Fotografia do acervo — fotografo de palestras e congressos em sao paulo cristalia latino farma convencao 2022 174",
    },
  ],
  "/fotografia-para-consultorias/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-259.jpg",
      alt: "Fotografia do acervo — fotografia de advogados em sao paulo contactone 259",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-92.jpg",
      alt: "Fotografia do acervo — fotografia de advogados em sao paulo adv 92",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_retrato-profissional-de-advogados-15.jpg",
      alt: "Fotografia do acervo — retrato profissional de advogados 15",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_fotografia-de-advogados-4.jpg",
      alt: "Fotografia do acervo — fotografia de advogados 4",
    },
  ],
  "/fotografia-para-faculdades-e-escolas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-24.jpg",
      alt: "Professor acompanhando aluno em sala de aula fotografado para escola em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado.jpg",
      alt: "Alunos estudando na biblioteca da escola em fotografia institucional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-7.jpg",
      alt: "Crianças em atividade educativa fotografadas para escola em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-6.jpg",
      alt: "Alunos no pátio da escola em foto institucional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-5.jpg",
      alt: "Estudantes reunidos ao redor do globo em sala de aula fotografada",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-4.jpg",
      alt: "Alunos nos armários do corredor da escola em fotografia editorial",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-3.jpg",
      alt: "Grupo de alunas sorrindo em foto institucional da escola",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66838/editorial_fotos-editoriais-escola-adolescentes-alunos-em-aprendizagem-rotinas-de-escola-estudo-aprendizado-2.jpg",
      alt: "Aluno jogando tênis de mesa no espaço de convivência da escola",
    },
  ],
  "/fotografia-para-hospitais/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_medsenior-santana-2.JPG",
      alt: "Equipe de hospital trabalhando na sala de atendimento fotografada",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_medsenior-tatuape-11.JPG",
      alt: "Recepção hospitalar com colaboradores no atendimento",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-114.JPG",
      alt: "Consultório hospitalar equipado fotografado em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos_driuri-tomaz-de-vasconcelos-7.JPG",
      alt: "Médico em consulta com paciente em ambiente hospitalar",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos_drgregory-nicolas-58.JPG",
      alt: "Dupla de médicos de jaleco fotografada na escada do hospital",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_mila-rodrigues-da-silva-1.JPG",
      alt: "Médica no consultório com prontuário e laptop",
    },
  ],
  "/fotografia-de-times-e-equipes/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_gg-adv-2.JPG",
      alt: "Fotografia do acervo — fotografia de advogados em sao paulo gg adv 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_salomao-concursos-177.JPG",
      alt: "Fotografia do acervo — fotografia de advogados em sao paulo salomao concursos 177",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-62.jpg",
      alt: "Fotografia do acervo — fotos para advogados em sao paulo adv 62",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia-em-sao-paulo_liberius-7.JPG",
      alt: "Fotografia do acervo — fotografia de advogados em sao paulo liberius 7",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-10.jpg",
      alt: "Fotografia do acervo — fotografo empresarial em sao paulo carriers 10",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-11.jpg",
      alt: "Fotografia do acervo — fotografo empresarial em sao paulo carriers 11",
    },
  ],
  "/fotografia-gastronomica-para-empresas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/fotografo-de-culinaria-em-sao-paulo_peixe-ao-cubo-1.JPG",
      alt: "Fotografia do acervo — fotografo de culinaria em sao paulo peixe ao cubo 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/fotografo-de-culinaria-em-sao-paulo_peixe-ao-cubo-2.JPG",
      alt: "Fotografia do acervo — fotografo de culinaria em sao paulo peixe ao cubo 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/fotografo-de-culinaria-em-sao-paulo_peixe-ao-cubo-6.JPG",
      alt: "Fotografia do acervo — fotografo de culinaria em sao paulo peixe ao cubo 6",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/culinaria_yoi-35.jpg",
      alt: "Fotografia do acervo — culinaria yoi 35",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89790/fotografo-de-bebidas-em-sao-paulo_fotografia-de-drink-12.jpg",
      alt: "Fotografia do acervo — fotografo de bebidas em sao paulo fotografia de drink 12",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89790/drinks_maestro-74.jpg",
      alt: "Fotografia do acervo — drinks maestro 74",
    },
  ],
  "/fotografia-de-inauguracoes-e-lancamentos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_encontro-farmarcas-2022-2467.JPG",
      alt: "Fotografia do acervo — fotografo de eventos corporativos encontro farmarcas 2022 2467",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-de-posse-e-comemoracao-de-25-anos-460.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos jantar de posse e comemoracao de 25 anos 460",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_encontro-farmarcas-2022-5173.JPG",
      alt: "Fotografia do acervo — fotografo de eventos corporativos encontro farmarcas 2022 5173",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_8-forum-abradilan-2023-709.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos 8 forum abradilan 2023 709",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_hinode-568.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos hinode 568",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-e-encontro-febrafar-2024-532.JPG",
      alt: "Fotografia do acervo — fotografo de eventos corporativos jantar e encontro febrafar 2024 532",
    },
  ],
  "/fotografia-para-rh-e-endomarketing/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-10.jpg",
      alt: "Colaboradores no escritório fotografados para campanha de endomarketing",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ala-servicos-1.jpg",
      alt: "Reunião de equipe com copa servindo café fotografada para RH",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-259.jpg",
      alt: "Três profissionais em conversa informal registrada para comunicação interna",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_adv-92.jpg",
      alt: "Reunião de seis executivos fotografada para material de RH",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-11.jpg",
      alt: "Escritório com equipe completa em produção de fotos institucionais",
    },
  ],
  "/fotografia-de-bastidores-e-making-of/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios_conexao-farma-2024-260.JPG",
      alt: "Bastidores e making of em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-278.jpg",
      alt: "Bastidores e making of em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-startups/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-222.jpg",
      alt: "Escritório moderno de startup em São Paulo durante produção de fotos",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-10.jpg",
      alt: "Equipe de startup trabalhando no open space do escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_contactone-259.jpg",
      alt: "Reunião informal de equipe em escritório de empresa de tecnologia",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ala-servicos-1.jpg",
      alt: "Time reunido em reunião no escritório corporativo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-11.jpg",
      alt: "Escritório cheio de colaboradores em ambiente de tecnologia",
    },
  ],
  "/fotografia-para-imobiliarias/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_ach-54.jpg",
      alt: "Fotografia do acervo — empreendimentos imobiliarios ach 54",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_ach-114.jpg",
      alt: "Fotografia do acervo — empreendimentos imobiliarios ach 114",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_vibra-vila-mascote-26.jpg",
      alt: "Fotografia do acervo — empreendimentos imobiliarios vibra vila mascote 26",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_vibra-vila-mascote-33.jpg",
      alt: "Fotografia do acervo — empreendimentos imobiliarios vibra vila mascote 33",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_vibra-vila-mascote-43.jpg",
      alt: "Fotografia do acervo — empreendimentos imobiliarios vibra vila mascote 43",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_vibra-vila-mascote-53.jpg",
      alt: "Fotografia do acervo — empreendimentos imobiliarios vibra vila mascote 53",
    },
  ],
  "/fotografia-para-dentistas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_clinica-dra-luciana-xavier-39.jpg",
      alt: "Dentista atendendo paciente em consultório fotografada em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_dra-luciana-xavier-24.JPG",
      alt: "Dentista no consultório com imagem de sorriso no monitor",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_dra-luciana-xavier-12.JPG",
      alt: "Retrato profissional de dentista em clínica odontológica",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_clinica-dra-luciana-xavier-41.jpg",
      alt: "Atendimento odontológico em consultório fotografado para dentista",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_clinica-dra-luciana-xavier-81.jpg",
      alt: "Consultório odontológico equipado fotografado em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_clinica-dra-luciana-xavier-94.jpg",
      alt: "Sala de atendimento de clínica odontológica em fotografia profissional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_dradaisy-8.JPG",
      alt: "Dentista na recepção da clínica em foto profissional corporativa",
    },
  ],
  "/ensaio-fotografico-feminino-sp/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_mila-rodrigues-da-silva-4.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino mila rodrigues da silva 4",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_mila-rodrigues-da-silva-2.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino mila rodrigues da silva 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_vanessa-42.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino vanessa 42",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_luciana-ribeiro-2.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino luciana ribeiro 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_dra-andrea-friaca-15.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino dra andrea friaca 15",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_renata-marques-18.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino renata marques 18",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/ensaio-feminino_denise-ranieri-3.JPG",
      alt: "Fotografia do acervo — ensaio feminino denise ranieri 3",
    },
  ],
  "/banco-de-imagens-corporativas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-113.jpg",
      alt: "Equipe em operação logística fotografada para banco de imagens da empresa",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-11.jpg",
      alt: "Colaboradores no escritório durante produção de banco de imagens corporativas",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-31.jpg",
      alt: "Equipe separando produtos no centro de distribuição fotografada",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ala-servicos-1.jpg",
      alt: "Reunião corporativa com equipe de atendimento servindo café",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ala-servicos-178.jpg",
      alt: "Recepção de empresa com recepcionista e segurança fotografada",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-108.jpg",
      alt: "Centro de distribuição com operação em andamento no banco de imagens",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-8.jpg",
      alt: "Frota de caminhões da empresa fotografada para o banco de imagens",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-10.jpg",
      alt: "Equipe trabalhando no escritório corporativo durante sessão de fotos",
    },
  ],
  "/fotografia-para-farmaceuticas-e-saude/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-3.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 3",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-5.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 5",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66836/processos-de-producao_fotografo-industrial-processos-de-producao-6.JPG",
      alt: "Fotografia do acervo — processos de producao fotografo industrial processos de producao 6",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_cristalia-latino-farma-convencao-2022-169.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos cristalia latino farma convencao 2022 169",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_cristalia-latino-farma-convencao-2022-170.jpg",
      alt: "Fotografia do acervo — fotografo de eventos corporativos cristalia latino farma convencao 2022 170",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/152987/retratos-de-medicos_dr-manoel-carioca-16_2.JPG",
      alt: "Fotografia do acervo — retratos de medicos dr manoel carioca 16 2",
    },
  ],
  "/fotografia-para-franquias/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-31.jpg",
      alt: "Operação de separação de produtos em unidade de franquia fotografada",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-108.jpg",
      alt: "Centro de distribuição de rede de franquias com operação em andamento",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-8.jpg",
      alt: "Frota de caminhões de rede logística fotografada em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-11.jpg",
      alt: "Equipe de unidade franqueada no escritório durante sessão de fotos",
    },
  ],
  "/totem-fotografico-para-eventos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89028/totem-fotografico-totem-mania_totem-fotografico-festa-de-confraernizacao-41.jpg",
      alt: "Totem fotográfico em festa de confraternização com convidados",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89028/totem-fotografico-totem-mania_totem-fotografico-festa-de-confraernizacao-51.jpg",
      alt: "Fotos de totem com moldura personalizada em evento corporativo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89028/totem-fotografico-totem-mania_totem-fotografico-festa-de-confraernizacao-73.jpg",
      alt: "Totem fotográfico com moldura temática em festa em São Paulo",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89028/totem-fotografico-totem-mania_totem-fotografico-festa-de-confraernizacao-102.jpg",
      alt: "Lembrança de totem fotográfico em convenção de empresa",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89028/totem-fotografico-totem-mania_totem-fotografico-festa-de-confraernizacao-129.jpg",
      alt: "Totem fotográfico com adereços em festa à fantasia corporativa",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89028/totem-fotografico-totem-mania_totem-fotografico-festa-de-confraernizacao-164.jpg",
      alt: "Foto de totem com moldura personalizada em workshop de colaboradores",
    },
  ],
  "/fotografia-para-agencias-de-comunicacao/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/169310/ensaio-fotografico-para-dentistas_clinica-dra-luciana-xavier-112.jpg",
      alt: "Fotografia do acervo — ensaio fotografico para dentistas clinica dra luciana xavier 112",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_ana-lucia-oliveira-di-bartolomeo-2.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino ana lucia oliveira di bartolomeo 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_mila-rodrigues-da-silva-4.jpg",
      alt: "Fotografia do acervo — foto de perfil profissional feminino mila rodrigues da silva 4",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_carriers-10.jpg",
      alt: "Fotografia do acervo — fotografo empresarial em sao paulo carriers 10",
    },
  ],
};

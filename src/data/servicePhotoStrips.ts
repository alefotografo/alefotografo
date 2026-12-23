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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/interiores_fotografo-de-interiores-fotos-de-residencias-casas-apartamentos-decorados-30.jpg",
      alt: "Fotografia de arquitetura em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_ach-142.jpg",
      alt: "Fotografia de arquitetura em São Paulo — foto 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-1.jpg",
      alt: "Fotografia de arquitetura em São Paulo — foto 3",
    },
  ],
  "/fotografia-de-construcao/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Acompanhamento fotográfico de obras em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-1.jpg",
      alt: "Acompanhamento fotográfico de obras em São Paulo — foto 2",
    },
  ],
  "/fotografia-de-produto/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/culinaria_pizza3.jpg",
      alt: "Fotografia de produto e still em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130275/foto-de-hamburguer_smash-home-burguer-2-252.jpg",
      alt: "Fotografia de produto e still em São Paulo — foto 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89790/drinks_maestro-63.jpg",
      alt: "Fotografia de produto e still em São Paulo — foto 3",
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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-278.jpg",
      alt: "Cobertura de eventos corporativos em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-e-encontro-febrafar-2024-532.JPG",
      alt: "Cobertura de eventos corporativos em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-advogados/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_fotografia-de-advogados-4.jpg",
      alt: "Sócios de escritório de advocacia na entrada da banca em fotografia profissional",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_em-sao-paulo_gg-adv-2.JPG",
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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_em-sao-paulo_dramaria-helena-7.JPG",
      alt: "Advogada com os braços cruzados na recepção do escritório de advocacia",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_em-sao-paulo_salomao-concursos-177.JPG",
      alt: "Equipe de advogados reunida em foto institucional no escritório",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_em-sao-paulo_liberius-105.JPG",
      alt: "Reunião de equipe jurídica com advogado apresentando gráfico na tela",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_em-sao-paulo_liberius-7.JPG",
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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Fotografia empresarial e industrial em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-14.JPG",
      alt: "Fotografia empresarial e industrial em São Paulo — foto 2",
    },
  ],
  "/fotografo-de-feira-de-negocios/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios_conexao-farma-2024-260.JPG",
      alt: "Fotografia de feiras e stands em São Paulo — foto 1",
    },
  ],
  "/fotografia-industrial/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Fotografia industrial em São Paulo — máquinas e planta fabril",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_dsc7266.jpg",
      alt: "Fotografia industrial em São Paulo — equipe em operação",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_maqplashigh.jpg",
      alt: "Fotografia industrial em São Paulo — linha de produção",
    },
  ],
  "/fotografia-de-logistica/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-14.JPG",
      alt: "Fotografia de logística em São Paulo — centro de distribuição",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-12.JPG",
      alt: "Fotografia de logística em São Paulo — operação de armazém",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_fotografo-de-logistica-1.jpg",
      alt: "Fotografia de logística em São Paulo — frota e expedição",
    },
  ],
  "/fotografo-de-confraternizacao/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-701.jpg",
      alt: "Fotografia de confraternização de empresa em São Paulo — festa da firma",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_mutant-565.jpg",
      alt: "Fotografia de confraternização de empresa em São Paulo — integração da equipe",
    },
  ],
  "/fotos-aereas-e-drone/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-2.jpg",
      alt: "Fotos aéreas com drone para empresas em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-4.jpg",
      alt: "Fotos aéreas com drone para empresas em São Paulo — foto 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66650/fotos-aereas_fotos-aereas-de-empresas-empreendimentos-captadas-por-drone-helicopetero-fotografo-aereo-especializado-5.jpg",
      alt: "Fotos aéreas com drone para empresas em São Paulo — foto 3",
    },
  ],
  "/ensaio-editorial-e-moda/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_mila-rodrigues-da-silva-4.jpg",
      alt: "Ensaio editorial feminino em São Paulo — retrato autoral",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_ana-lucia-oliveira-di-bartolomeo-2.jpg",
      alt: "Ensaio editorial em São Paulo — retrato em locação",
    },
  ],
  "/corporate-photographer-sao-paulo/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-224.jpg",
      alt: "Corporate photography in São Paulo — company image bank",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ala-servicos-39.jpg",
      alt: "Corporate photography in São Paulo — business environments",
    },
  ],
  "/fotografia-de-estandes-e-stands/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios_conexao-farma-2024-260.JPG",
      alt: "Fotografia de estandes e stands em feiras de negócios em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-278.jpg",
      alt: "Cobertura de estande com visitantes em feira em São Paulo — foto 2",
    },
  ],
  "/headshots-corporativos-em-volume/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo-em-sao-paulo_salomao-concursos-34.JPG",
      alt: "Headshot corporativo em volume para equipes em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66911/banco-de-imagem-de-empresa_banco-de-imagens-empresas-negocios-alefotografo-fotografo0001.jpg",
      alt: "Retrato executivo padronizado para equipe em São Paulo — foto 2",
    },
  ],

  "/fotografia-de-premiacoes-e-galas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-701.jpg",
      alt: "Premiações e galas em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_mutant-565.jpg",
      alt: "Premiações e galas em São Paulo — foto 2",
    },
  ],
  "/fotografia-de-palestras-e-congressos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66936/fotografo-de-feiras-de-negocios_conexao-farma-2024-260.JPG",
      alt: "Palestras e congressos em São Paulo — foto 1",
    },
  ],
  "/fotografia-para-consultorias/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo-em-sao-paulo_salomao-concursos-34.JPG",
      alt: "Consultorias e auditorias em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66911/banco-de-imagem-de-empresa_banco-de-imagens-empresas-negocios-alefotografo-fotografo0001.jpg",
      alt: "Consultorias e auditorias em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-faculdades-e-escolas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Faculdades e escolas em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-14.JPG",
      alt: "Faculdades e escolas em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-hospitais/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/152987/retratos-de-medicos_dr-manoel-carioca-3.JPG",
      alt: "Hospitais e saúde em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos-e-ambientes_draeugenia-5.jpg",
      alt: "Hospitais e saúde em São Paulo — foto 2",
    },
  ],
  "/fotografia-de-times-e-equipes/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo-em-sao-paulo_salomao-concursos-34.JPG",
      alt: "Times e equipes em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66911/banco-de-imagem-de-empresa_banco-de-imagens-empresas-negocios-alefotografo-fotografo0001.jpg",
      alt: "Times e equipes em São Paulo — foto 2",
    },
  ],
  "/fotografia-gastronomica-para-empresas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66663/culinaria_pizza3.jpg",
      alt: "Gastronomia para empresas em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130275/foto-de-hamburguer_smash-home-burguer-2-252.jpg",
      alt: "Gastronomia para empresas em São Paulo — foto 2",
    },
  ],
  "/fotografia-de-inauguracoes-e-lancamentos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-278.jpg",
      alt: "Inaugurações e lançamentos em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-e-encontro-febrafar-2024-532.JPG",
      alt: "Inaugurações e lançamentos em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-rh-e-endomarketing/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "RH e endomarketing em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-14.JPG",
      alt: "RH e endomarketing em São Paulo — foto 2",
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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Startups em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-14.JPG",
      alt: "Startups em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-imobiliarias/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66835/interiores_fotografo-de-interiores-fotos-de-residencias-casas-apartamentos-decorados-30.jpg",
      alt: "Imobiliárias e incorporadoras em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130742/empreendimentos-imobiliarios_ach-142.jpg",
      alt: "Imobiliárias e incorporadoras em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-dentistas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/152987/retratos-de-medicos_dr-manoel-carioca-3.JPG",
      alt: "Dentistas e odontologia em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos-e-ambientes_draeugenia-5.jpg",
      alt: "Dentistas e odontologia em São Paulo — foto 2",
    },
  ],
  "/ensaio-fotografico-feminino-sp/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_mila-rodrigues-da-silva-4.jpg",
      alt: "Ensaio fotográfico feminino em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_ana-lucia-oliveira-di-bartolomeo-2.jpg",
      alt: "Ensaio fotográfico feminino em São Paulo — foto 2",
    },
  ],
  "/banco-de-imagens-corporativas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Banco de imagens corporativas em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/124025/fotografia-de-logistica_omega-14.JPG",
      alt: "Banco de imagens corporativas em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-farmaceuticas-e-saude/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Farmacêuticas e indústria da saúde em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_dsc7266.jpg",
      alt: "Farmacêuticas e indústria da saúde em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-franquias/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_vrantec.jpg",
      alt: "Franquias e redes em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66655/industrial_dsc7266.jpg",
      alt: "Franquias e redes em São Paulo — foto 2",
    },
  ],
  "/totem-fotografico-para-eventos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_swift-701.jpg",
      alt: "Totem fotográfico para eventos em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/89025/festa-da-firma-confraternizacoes_mutant-565.jpg",
      alt: "Totem fotográfico para eventos em São Paulo — foto 2",
    },
  ],
  "/fotografia-para-agencias-de-comunicacao/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-278.jpg",
      alt: "Agências de comunicação em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-e-encontro-febrafar-2024-532.JPG",
      alt: "Agências de comunicação em São Paulo — foto 2",
    },
  ],
};

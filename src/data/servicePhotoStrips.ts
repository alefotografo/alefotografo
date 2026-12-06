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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo-em-sao-paulo_salomao-concursos-34.JPG",
      alt: "Retrato profissional em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66933/retratos-profissionais_retrato-corporativo-profissionais-fotografo-alefotografo0047.jpg",
      alt: "Retrato profissional em São Paulo — foto 2",
    },
  ],
  "/fotos-corporativas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_assurant-brazil-21.jpg",
      alt: "Fotografia corporativa em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/77681/grupos-fotos-de-grupos-ou-equipes_grupos-3.jpg",
      alt: "Fotografia corporativa em São Paulo — foto 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-224.jpg",
      alt: "Fotografia corporativa em São Paulo — foto 3",
    },
  ],
  "/fotografia-para-clinicas/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/172233/fotos-para-clinicas-medicas_clinica-gran-life-16.JPG",
      alt: "Fotografia para clínicas em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/152987/retratos-de-medicos_dr-manoel-carioca-3.JPG",
      alt: "Fotografia para clínicas em São Paulo — foto 2",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/153050/retratos-de-medicas_mila-rodrigues-da-silva-4.JPG",
      alt: "Fotografia para clínicas em São Paulo — foto 3",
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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo-em-sao-paulo_salomao-concursos-34.JPG",
      alt: "Retrato executivo em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66911/banco-de-imagem-de-empresa_banco-de-imagens-empresas-negocios-alefotografo-fotografo0001.jpg",
      alt: "Retrato executivo em São Paulo — foto 2",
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
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/130271/fotografia-para-escritorios-de-advocacia_fotografia-profissional-de-advogados-4.jpg",
      alt: "Fotografia para escritórios de advocacia em São Paulo — foto 1",
    },
  ],
  "/fotos-profissionais-medicos/": [
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/152987/retratos-de-medicos_dr-manoel-carioca-3.JPG",
      alt: "Fotos profissionais para médicos em São Paulo — foto 1",
    },
    {
      src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/132060/fotos-profissionais-para-medicos-e-ambientes_draeugenia-5.jpg",
      alt: "Fotos profissionais para médicos em São Paulo — foto 2",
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
};

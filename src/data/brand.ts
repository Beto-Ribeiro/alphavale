export interface BrandInfo {
  name: string;
  legalName: string;
  city: string;
  state: string;
  cnaeDescription: string;
  isDemo: true;
  demoNotice: string;
  pendingItems: string[];
  channels: {
    whatsappLabel: string;
    phoneLabel: string;
    emailLabel: string;
    instagramLabel: string;
    officeLabel: string;
  };
}

export const BRAND_INFO: BrandInfo = {
  name: 'Alpha Vale',
  legalName: 'Alpha Vale Imobiliária',
  city: 'Taubaté',
  state: 'SP',
  cnaeDescription: 'Corretagem na compra, venda e avaliação de imóveis',
  isDemo: true,
  demoNotice:
    'Apresentação comercial sem vínculo com backend. Os imóveis, valores, imagens e canais marcados como demonstrativos aguardam validação oficial da Alpha Vale.',
  pendingItems: [
    'Logotipo oficial e manual da marca',
    'Número do CRECI-SP jurídico',
    'WhatsApp, telefone e e-mail comerciais',
    'Endereço de atendimento ao público',
    'Redes sociais oficiais e textos institucionais',
    'Carteira real de imóveis e fotos próprias',
  ],
  channels: {
    whatsappLabel: 'WhatsApp comercial (a confirmar)',
    phoneLabel: 'Telefone da loja (a confirmar)',
    emailLabel: 'E-mail de atendimento (a confirmar)',
    instagramLabel: 'Instagram oficial (a confirmar)',
    officeLabel: 'Taubaté, SP (endereço comercial a confirmar)',
  },
};

export const HERO_COPY = {
  eyebrow: 'Taubaté e Vale do Paraíba · Demonstração comercial',
  headline: 'Seu próximo endereço em Taubaté.',
  subtitle: 'Casas, apartamentos e terrenos reunidos em uma busca direta no celular.',
  primaryCta: 'Ver imóveis',
  secondaryCta: 'Agendar conversa',
};

export const INSTITUTIONAL_COPY = {
  eyebrow: 'Proposta de posicionamento (conceito)',
  title: 'Atendimento direto para comprar, vender ou alugar sem ruído.',
  body: 'Uma vitrine pensada para quem busca imóvel em Taubaté pelo celular, com leitura clara dos bairros e contato rápido com o corretor.',
  differentials: [
    {
      title: 'Seleção por bairro e rotina',
      detail: 'Filtros objetivos para comparar metragem, vagas e região sem abrir dezenas de abas.',
    },
    {
      title: 'Avaliação e venda assistida',
      detail: 'Espaço preparado para receber imóveis de proprietários e lançamentos locais com clareza.',
    },
  ],
  cta: 'Agendar uma conversa',
};

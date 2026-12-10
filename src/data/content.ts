/**
 * Site content, taken from the project's materials:
 * - "Apostila do Detetive Digital" (segurança digital para a terceira idade)
 * - "Guia Prático: IA e Segurança Digital" (apostila de IA)
 * - Slides "Apresentação Segurança Digital"
 * - "Banco de Questões: Quiz Kahoot"
 */

/**
 * Resolves a file in public/ against the site's base URL, so the site works
 * both at a domain root and inside a subfolder (e.g. /info042026/projeto-idosos/).
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const project = {
  title: 'Oficina IA e Segurança Digital',
  shortTitle: 'Detetive Digital',
  author: 'Marcia Pereira',
  institution: 'Instituto Federal de São Paulo (IFSP), campus Guarulhos',
  course: 'Engenharia da Computação',
  venue: 'União dos Aposentados, Pensionistas e Idosos de Guarulhos (UAPIG)',
  workload: '4 horas',
  phone: '(11) 96335-6333',
  phoneHref: 'tel:+5511963356333',
  goldenRule: 'Quem tem pressa é o golpista. Você tem todo o tempo do mundo para pensar!',
};

export const gallery = [
  {
    src: asset('images/oficina-3.jpg'),
    alt: 'Participantes sentados em mesas brancas assistem à apresentação de uma estudante no salão da UAPIG.',
    caption: 'Abertura da oficina no salão da UAPIG, em Guarulhos.',
  },
  {
    src: asset('images/oficina-1.jpg'),
    alt: 'Estudantes ajudam participantes, de pé ao lado das mesas, a mexer no celular.',
    caption: 'Atendimento de mesa em mesa: cada dúvida no celular resolvida com calma.',
  },
  {
    src: asset('images/oficina-2.jpg'),
    alt: 'Participantes anotam em cadernos enquanto uma estudante explica o conteúdo ao lado do projetor.',
    caption: 'Anotações, perguntas e troca de experiências durante a palestra.',
  },
  {
    src: asset('images/cartaz-oficina.png'),
    alt: 'Cartaz da oficina IA e Segurança Digital, com carga horária de 4 horas e local na União dos Aposentados Pensionistas e Idosos de Guarulhos.',
    caption: 'Cartaz de divulgação da oficina.',
  },
];

export const pillars = [
  { icon: 'task_alt', title: 'Confirme antes de agir', text: 'Ligue para a pessoa ou para o banco usando o número que você já conhece.' },
  { icon: 'search', title: 'Desconfie sempre', text: 'Mensagem estranha ou inesperada? Pare e não clique em links antes de confirmar.' },
  { icon: 'lock', title: 'Proteja suas senhas', text: 'Senha é como escova de dentes: é só sua! Não compartilhe com ninguém.' },
];

export interface Scam {
  id: string;
  icon: string;
  title: string;
  channel: string;
  story: string;
  danger: string;
  howToAct: string;
}

export const scams: Scam[] = [
  {
    id: 'novo-numero',
    icon: 'chat',
    title: 'Golpe do "Novo Número" no WhatsApp',
    channel: 'WhatsApp',
    story:
      'Chega uma mensagem de um número desconhecido, mas com a foto do seu filho ou neto: "Mudei de celular, salva meu número novo!". Minutos depois, vem o pedido de um Pix urgente.',
    danger:
      'O golpista pegou uma foto pública do seu parente na internet e se aproveita do seu amor e da sua preocupação para pedir dinheiro.',
    howToAct:
      'Nunca envie dinheiro na pressa. Ligue para o número ANTIGO do seu parente, aquele que já está salvo na agenda, e pergunte se ele trocou mesmo de número.',
  },
  {
    id: 'falsa-central',
    icon: 'support_agent',
    title: 'Falsa Central do Banco',
    channel: 'Ligação',
    story:
      'Um "atendente" com voz séria diz que há uma compra suspeita na sua conta e pede um Pix para uma "conta de segurança" ou a sua senha para "bloquear" a fraude.',
    danger:
      'Eles usam até barulho de central de atendimento ao fundo para parecer real. O objetivo é que você transfira o dinheiro ou entregue a senha.',
    howToAct:
      'NENHUM banco liga pedindo senha ou transferência. Desligue e ligue você mesmo para o número oficial que está atrás do seu cartão.',
  },
  {
    id: 'motoboy',
    icon: 'two_wheeler',
    title: 'Golpe do Falso Motoboy',
    channel: 'Ligação + visita',
    story:
      'O falso funcionário diz que seu cartão foi clonado, pede que você corte o cartão ao meio e avisa que um motoboy vai buscar os pedaços na sua casa.',
    danger:
      'Se o chip não for quebrado, o cartão continua funcionando. O motoboy cola os pedaços e faz compras com o chip.',
    howToAct:
      'Bancos NUNCA mandam ninguém buscar cartão em casa. Se precisar descartar um cartão, quebre o chip você mesmo e recuse qualquer visita.',
  },
  {
    id: 'presente',
    icon: 'featured_seasonal_and_gifts',
    title: 'Falso Presente de Aniversário',
    channel: 'Na sua porta',
    story:
      'Um entregador traz flores ou chocolates "de surpresa" e pede só uma taxa de entrega de R$ 5,00 no cartão, numa maquininha com a tela quebrada ou escura.',
    danger:
      'Como você não vê o valor, o golpista digita R$ 5.000,00 em vez de R$ 5,00. Ao colocar a senha, você autoriza o roubo.',
    howToAct:
      'Nunca passe o cartão em maquininha com visor quebrado, desligado ou tapado. Recuse a entrega, mesmo que o entregador insista.',
  },
  {
    id: 'inss',
    icon: 'elderly',
    title: 'Falso Empréstimo e Falsa Prova de Vida',
    channel: 'SMS, WhatsApp ou ligação',
    story:
      'Mensagens "do INSS" pedem que você clique num link para fazer a "Prova de Vida Digital" ou receber uma revisão da aposentadoria, mandando documentos e uma selfie.',
    danger:
      'Com seus documentos e sua foto, os golpistas abrem contas e fazem empréstimos consignados no seu nome, descontados do seu benefício.',
    howToAct:
      'O INSS não manda links por WhatsApp ou SMS. Resolva tudo pelo aplicativo oficial Meu INSS, pelo telefone 135 ou numa agência de confiança.',
  },
  {
    id: 'sequestro',
    icon: 'phone_in_talk',
    title: 'Falso Sequestro por Telefone',
    channel: 'Ligação',
    story:
      'Você atende e ouve choro e gritos. Alguém diz ter sequestrado um familiar seu e exige um Pix imediato.',
    danger: 'O golpe vive do desespero: quanto mais tempo você fica na linha, mais informações e dinheiro eles tentam tirar.',
    howToAct:
      'Desligue imediatamente e ligue para o familiar pelo número que você já conhece, ou para quem mora com ele.',
  },
];

export const warningSigns = [
  { icon: 'spellcheck', title: 'Erros no texto', text: 'Muitos erros de português ou escrita estranha são sinal de golpe.' },
  { icon: 'redeem', title: 'Promoções irreais', text: 'Se parece bom demais para ser verdade... é golpe! Ninguém dá prêmio de graça.' },
  { icon: 'timer', title: 'Urgência exagerada', text: '"Responda agora ou perde tudo!" A pressa é para você não pensar.' },
  { icon: 'link_off', title: 'Links suspeitos', text: 'Nunca clique em links recebidos por mensagem. Eles podem roubar seus dados.' },
];

export const shields = [
  {
    icon: 'phone_callback',
    title: 'Identificador de chamadas',
    subtitle: 'Ex.: Whoscall ou Truecaller',
    text: 'Aplicativos gratuitos que mostram quem está ligando antes de você atender. Números de golpe aparecem marcados como "GOLPE", "FRAUDE" ou "SPAM".',
  },
  {
    icon: 'password',
    title: 'Confirmação em duas etapas',
    subtitle: 'No WhatsApp',
    text: 'Uma senha de 6 números que só você sabe. Mesmo que alguém tente clonar seu WhatsApp, não consegue sem ela.',
    steps: ['Abra o WhatsApp', 'Configurações', 'Conta', 'Confirmação em duas etapas', 'Ativar'],
  },
  {
    icon: 'travel_explore',
    title: 'Verificador de sites',
    subtitle: 'Antes de comprar on-line',
    text: 'Ficou em dúvida sobre um site de promoção? Use um verificador de sites confiáveis ou peça ajuda a alguém de confiança antes de comprar.',
  },
  {
    icon: 'account_balance',
    title: 'Registrato (Banco Central)',
    subtitle: 'Ferramenta oficial e gratuita',
    text: 'Com a sua conta Gov.br, mostra todas as contas bancárias e empréstimos no seu CPF. Ótimo para descobrir contas abertas por golpistas.',
    href: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato',
  },
];

export const aiUses = [
  {
    icon: 'summarize',
    title: 'Resumos com IA',
    text: 'Ao pesquisar no Google, um resumo feito por IA pode aparecer no topo da página, reunindo informações de várias fontes.',
  },
  {
    icon: 'forum',
    title: 'Busca conversacional',
    text: 'Você pode fazer perguntas de acompanhamento, como numa conversa, e a IA lembra o que foi perguntado antes.',
  },
  {
    icon: 'lightbulb',
    title: 'Organizar ideias',
    text: 'A IA ajuda a planejar passeios, comparar produtos ou encontrar receitas e inspirações.',
  },
];

export const aiSteps = [
  'Abra o aplicativo do Google no celular.',
  'Faça uma pesquisa comum ou toque em "Modo IA".',
  'Escreva sua pergunta. Exemplo: "Como posso substituir farinha de trigo para fazer um pão? Faltou 200 g."',
  'Toque em "Mostrar mais" e leia a resposta com calma.',
];

export const promptTips = [
  { icon: 'target', title: 'Seja claro e específico', text: 'Diga exatamente o que você quer que a IA faça.' },
  { icon: 'info', title: 'Dê contexto', text: 'Explique a situação ou o objetivo da sua pergunta.' },
  { icon: 'format_list_bulleted', title: 'Escolha o formato', text: 'Peça a resposta em tópicos, texto corrido ou tabela.' },
  { icon: 'refresh', title: 'Peça ajustes', text: 'Se a primeira resposta não ficou boa, peça para melhorar ou completar.' },
];

export const aiScamWarning =
  'Golpes com Inteligência Artificial estão cada vez mais sofisticados: criminosos usam vídeos falsos (deepfakes), clonagem de voz e robôs de conversa para enganar. Se ouvir a voz de um parente pedindo dinheiro, desligue e ligue de volta para o número que você já conhece.';

export interface QuizQuestion {
  kind: 'multipla' | 'vf';
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const quiz: QuizQuestion[] = [
  {
    kind: 'multipla',
    question:
      'Um número desconhecido manda mensagem no WhatsApp com a foto do seu neto: "Mudei de número porque o antigo quebrou. Preciso de um Pix urgente para pagar o conserto". O que você faz?',
    options: [
      'Faz o Pix rapidamente para ajudar, afinal é uma emergência.',
      'Responde brigando e dizendo que ele é irresponsável.',
      'Mantém a calma, não envia dinheiro e liga para o número ANTIGO do neto para confirmar.',
      'Apaga a mensagem e finge que não viu.',
    ],
    answer: 2,
    explanation:
      'É o "Golpe do Novo Número". A única forma de confirmar é falar com o parente por um número que você já conhece.',
  },
  {
    kind: 'multipla',
    question:
      'Chega um SMS: "Urgente! Seu CPF está irregular e sua conta será bloqueada em 2 horas. Clique no link para regularizar". Qual é a atitude correta?',
    options: [
      'Clicar no link logo para evitar o bloqueio.',
      'Ignorar a mensagem. Na dúvida, pedir ajuda a um familiar ou abrir o aplicativo oficial do banco por conta própria.',
      'Responder o SMS com nome, agência e senha para agilizar.',
      'Ligar para o número que enviou o SMS para tirar satisfação.',
    ],
    answer: 1,
    explanation:
      'Mensagens alarmantes com links são tentativas de "pescaria de dados" (phishing). Bancos e órgãos oficiais não fazem ameaças com links por SMS.',
  },
  {
    kind: 'multipla',
    question:
      'Um entregador traz um presente "grátis" de aniversário e pede só R$ 5,00 de taxa no cartão. A tela da maquininha está quebrada e escura. O que fazer?',
    options: [
      'Passar o cartão, afinal R$ 5,00 é pouco.',
      'Recusar o presente e não passar o cartão se não puder ver o valor na tela.',
      'Pedir para o entregador digitar a senha por você.',
      'Deixar o cartão com o entregador para ele tentar depois.',
    ],
    answer: 1,
    explanation:
      'É o "Golpe do Falso Presente". A tela adulterada esconde o valor real, que pode ser de milhares de reais.',
  },
  {
    kind: 'multipla',
    question:
      'Alguém liga chorando, fingindo ser um parente sequestrado, e um homem exige dinheiro na hora. Qual é o primeiro passo?',
    options: [
      'Entrar em desespero e ir direto ao banco.',
      'Desligar e ligar direto para o parente citado ou para quem mora com ele.',
      'Ficar na linha negociando e contando sobre a família.',
      'Passar o número do cartão de crédito.',
    ],
    answer: 1,
    explanation:
      'O "Falso Sequestro" vive do pânico. Desligar e ligar para o familiar desmonta a história do criminoso.',
  },
  {
    kind: 'multipla',
    question: 'Ao fazer um Pix, qual é o passo mais importante antes de colocar a senha?',
    options: [
      'Ver se o aplicativo está com o logotipo colorido.',
      'Ler com atenção a tela de confirmação: nome completo e CPF/CNPJ de quem vai receber.',
      'Olhar só o valor que está sendo enviado.',
      'Fazer o Pix de dia para cair mais rápido.',
    ],
    answer: 1,
    explanation:
      'Golpistas usam contas "laranjas" com nomes diferentes. Conferir quem vai receber evita mandar dinheiro para o golpista.',
  },
  {
    kind: 'vf',
    question:
      'O banco pode ligar avisando que seu cartão foi clonado e mandar um motoboy até sua casa para buscar o cartão.',
    options: ['Verdadeiro', 'Falso'],
    answer: 1,
    explanation: 'Falso! É o "Golpe do Motoboy". Bancos nunca recolhem cartões em casa.',
  },
  {
    kind: 'vf',
    question:
      'O código de 6 números que chega por SMS ao abrir o WhatsApp é só seu e nunca deve ser passado a ninguém, nem a quem diz ser de empresa ou banco.',
    options: ['Verdadeiro', 'Falso'],
    answer: 0,
    explanation: 'Verdadeiro! Esse código é a chave da sua conta. Quem tiver o código clona seu WhatsApp.',
  },
  {
    kind: 'vf',
    question:
      'Se a "central do banco" ligar dizendo que sua conta está sob ataque e pedir um Pix para uma "conta de segurança", você deve fazer.',
    options: ['Verdadeiro', 'Falso'],
    answer: 1,
    explanation: 'Falso! Nenhum banco cria "contas seguras" nem pede Pix para proteger o cliente.',
  },
  {
    kind: 'vf',
    question:
      'Para uma senha segura, o certo é evitar data de nascimento, sequências como 1234 ou o nome do neto.',
    options: ['Verdadeiro', 'Falso'],
    answer: 0,
    explanation: 'Verdadeiro! Esses dados são fáceis de achar nas redes sociais.',
  },
  {
    kind: 'vf',
    question:
      'Na dúvida, a regra de ouro é: "Não faça nada com pressa. Pare, desligue e peça ajuda a um familiar ou pessoa de confiança".',
    options: ['Verdadeiro', 'Falso'],
    answer: 0,
    explanation: 'Verdadeiro! A maior arma do golpista é a pressa. Sem pressa, não há golpe.',
  },
];

export const emergencySteps = [
  { icon: 'self_improvement', title: 'Pare e respire', text: 'O golpista quer você nervoso e com pressa. Não faça nada correndo.' },
  { icon: 'call_end', title: 'Desligue o telefone', text: 'Você não é obrigado a continuar a conversa. Desligue sem medo de parecer mal-educado.' },
  { icon: 'phone_forwarded', title: 'Ligue para confirmar', text: 'Use o número antigo do parente ou o telefone que está atrás do cartão do banco.' },
  { icon: 'diversity_1', title: 'Peça ajuda', text: 'Chame um filho, neto, vizinho ou alguém de confiança antes de digitar qualquer senha.' },
];

export const materials = [
  {
    icon: 'menu_book',
    title: 'Apostila do Detetive Digital',
    text: 'Os golpes mais comuns, os escudos digitais e o guia de emergência para colar na geladeira.',
    href: asset('materiais/apostila-detetive-digital.pdf'),
    format: 'PDF',
  },
  {
    icon: 'smart_toy',
    title: 'Guia Prático: IA e Segurança Digital',
    text: 'Como usar a Inteligência Artificial no dia a dia e como fazer boas perguntas (prompts).',
    href: asset('materiais/apostila-ia.docx'),
    format: 'Word',
  },
  {
    icon: 'quiz',
    title: 'Banco de Questões do Quiz',
    text: 'As 10 perguntas usadas na dinâmica do Kahoot, com respostas e explicações.',
    href: asset('materiais/quiz-kahoot-seguranca-digital.pdf'),
    format: 'PDF',
  },
];

export const demandante = {
  name: 'Prof.ª Marcia Pereira',
  shortName: 'Marcia Pereira',
  role: 'Demandante e autora do projeto',
  projectTitle: 'Introdução às Tecnologias para Idosos',
  period: '2018 – em andamento',
  startYear: '2018',
  status: 'Em andamento',
  pageHref: './demandante.html',
  homeHref: './index.html',
  paragraphs: [
    'É fato identificar que o uso da tecnologia é essencial para comunicação e socialização das pessoas atualmente. Fato muito presente com a pandemia da COVID-19. Neste cenário é essencial considerar que os idosos também precisam ser alfabetizados digitalmente ou ter a oportunidade de aprender e conhecer as tecnologias básicas, e conseguirem usá-las com autonomia e segurança.',
    'Os idosos precisam e querem fazer do uso das tecnologias, pois entendem que estas não estão presentes somente no computador, mas também na televisão, nos eletrodomésticos, nos caixas eletrônicos entre outros equipamentos, e na maioria das atividades ou serviços realizados no dia a dia.',
    'Depender de outras pessoas para uso da tecnologia, fragiliza a liberdade e a autonomia do idoso, ao ter que tomar decisões e as vezes realizar atividades básicas em um mundo digital, resultantes dos avanços tecnológicos, hoje tão presentes e irreversíveis.',
    'Assim, o foco do projeto é oportunizar o aprendizado de idosos no uso de tecnologias, incentivando-os a iniciar um novo aprendizado, continuar aprendendo e superar os próprios receios e dificuldades.',
  ],
  highlights: [
    {
      icon: 'forum',
      title: 'Comunicação e socialização',
      text: 'A tecnologia aproxima gerações, fortalece vínculos familiares e evita o isolamento — uma necessidade que se tornou ainda mais evidente desde a pandemia da COVID-19.',
    },
    {
      icon: 'devices',
      title: 'Muito além do computador',
      text: 'O aprendizado contempla equipamentos presentes na rotina: celular, televisão, eletrodomésticos, caixas eletrônicos e serviços digitais do dia a dia.',
    },
    {
      icon: 'verified_user',
      title: 'Liberdade e autonomia',
      text: 'Usar a tecnologia por conta própria permite tomar decisões e realizar atividades básicas com independência e segurança, sem depender sempre de terceiros.',
    },
    {
      icon: 'school',
      title: 'Aprendizado contínuo e acolhedor',
      text: 'Incentivo constante para iniciar novos aprendizados, continuar praticando no próprio ritmo e superar receios e dificuldades com confiança.',
    },
  ],
  video: {
    title: 'Depoimento da Professora Marcia Pereira',
    description:
      'Assista ao relato da demandante sobre a trajetória do projeto desde 2018, a importância da alfabetização digital na terceira idade e os resultados conquistados com os participantes.',
    // Caso o arquivo depoimento.mp4 seja adicionado em public/videos/depoimento.mp4, basta preencher localSrc: asset('videos/depoimento.mp4')
    localSrc: '',
    embedUrl: 'https://drive.google.com/file/d/1jQgzWYm0NuU-JjwEdY1Ya798ORkq9-6N/preview',
    viewUrl: 'https://drive.google.com/file/d/1jQgzWYm0NuU-JjwEdY1Ya798ORkq9-6N/view?usp=sharing',
  },
};


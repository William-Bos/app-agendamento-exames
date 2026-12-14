// Dados fictícios da demonstração. Em produção, vêm da API (clínicas cadastram exames, preços e agenda).

export const HOJE = new Date(2026, 11, 14, 9, 30); // data fixa para os prints ficarem iguais

export const CATEGORIAS = [
  { id: 'sangue', nome: 'Exames de sangue', icone: 'droplet', cor: '#e8584a' },
  { id: 'imagem', nome: 'Imagem', icone: 'scan-line', cor: '#3a7bd5' },
  { id: 'coracao', nome: 'Coração', icone: 'heart-pulse', cor: '#d6457a' },
  { id: 'consulta', nome: 'Consultas', icone: 'stethoscope', cor: '#1f9d7a' },
];

export const EXAMES = [
  {
    id: 'hemograma', nome: 'Hemograma completo', categoria: 'sangue', duracao: '10 min', resultado: '1 dia útil',
    resumo: 'Conta as células do sangue (glóbulos vermelhos, brancos e plaquetas). Ajuda a ver anemia, infecções e inflamações.',
    preparo: ['Jejum não é obrigatório, a menos que o pedido médico diga o contrário', 'Evite exercício físico pesado nas 24 h anteriores', 'Leve o pedido médico e um documento com foto'],
    depois: ['Pressione o algodão no braço por 3 minutos', 'Evite carregar peso com esse braço no resto do dia', 'Se aparecer roxo, compressa fria nas primeiras horas'],
    palavras: ['hemograma', 'sangue', 'anemia', 'plaqueta'],
  },
  {
    id: 'glicemia', nome: 'Glicemia em jejum', categoria: 'sangue', duracao: '10 min', resultado: 'No mesmo dia',
    resumo: 'Mede o açúcar no sangue. É o exame de rotina para rastrear diabetes e pré-diabetes.',
    preparo: ['Jejum de 8 horas (água está liberada)', 'Não fume nem masque chiclete durante o jejum', 'Tome seus remédios de costume, salvo orientação médica'],
    depois: ['Pode comer normalmente logo depois', 'Leve um lanche se costuma passar mal em jejum'],
    palavras: ['glicemia', 'glicose', 'diabetes', 'açúcar', 'acucar'],
  },
  {
    id: 'colesterol', nome: 'Colesterol e triglicerídeos', categoria: 'sangue', duracao: '10 min', resultado: '1 dia útil',
    resumo: 'Perfil lipídico: colesterol total, HDL, LDL e triglicerídeos. Avalia o risco para o coração.',
    preparo: ['Jejum de 12 horas se o médico pedir (hoje muitos laboratórios dispensam)', 'Evite bebida alcoólica nas 72 h anteriores', 'Mantenha a alimentação de sempre nos dias anteriores'],
    depois: ['Pode comer normalmente logo depois', 'Pressione o local da coleta por 3 minutos'],
    palavras: ['colesterol', 'triglicer', 'ldl', 'hdl', 'lipid'],
  },
  {
    id: 'tireoide', nome: 'TSH e T4 livre', categoria: 'sangue', duracao: '10 min', resultado: '2 dias úteis',
    resumo: 'Avalia como a tireoide está funcionando. Comum em casos de cansaço, ganho ou perda de peso sem motivo.',
    preparo: ['Jejum não é obrigatório', 'Se toma remédio para tireoide, pergunte ao médico se deve tomar antes ou depois da coleta', 'Evite biotina (vitaminas de cabelo e unha) por 2 dias'],
    depois: ['Volte a tomar seus remédios normalmente', 'Pressione o local da coleta por 3 minutos'],
    palavras: ['tsh', 't4', 'tireoide', 'tireóide'],
  },
  {
    id: 'urina', nome: 'Urina tipo 1', categoria: 'sangue', duracao: '5 min', resultado: '1 dia útil',
    resumo: 'Exame simples da urina que ajuda a identificar infecção urinária e problemas nos rins.',
    preparo: ['Colha de preferência a primeira urina da manhã', 'Lave a região íntima com água e sabão antes', 'Despreze o primeiro jato e colha o jato do meio no frasco'],
    depois: ['Entregue o frasco em até 2 horas', 'Nenhum cuidado especial depois'],
    palavras: ['urina', 'xixi', 'infecção urinária', 'eas'],
  },
  {
    id: 'usg-abdome', nome: 'Ultrassom de abdome total', categoria: 'imagem', duracao: '30 min', resultado: 'Na hora',
    resumo: 'Imagem do fígado, vesícula, pâncreas, rins, baço e bexiga, sem radiação.',
    preparo: ['Jejum de 8 horas', 'No dia anterior, comida leve: evite feijão, refrigerante, leite e frituras (geram gases)', 'Beba 4 copos de água 1 hora antes e não urine até o exame'],
    depois: ['Pode comer e urinar normalmente', 'O gel sai com papel, não mancha a roupa'],
    palavras: ['ultrassom', 'ultrassonografia', 'abdome', 'abdômen', 'barriga', 'vesícula', 'figado', 'fígado'],
  },
  {
    id: 'raio-x-torax', nome: 'Raio-X de tórax', categoria: 'imagem', duracao: '10 min', resultado: '1 dia útil',
    resumo: 'Imagem dos pulmões e do coração. Muito pedido em check-up, tosse persistente e pré-operatório.',
    preparo: ['Não precisa de jejum', 'Tire colares, brincos e peças com metal', 'Avise se houver chance de gravidez'],
    depois: ['Nenhum cuidado especial', 'A dose de radiação é muito baixa'],
    palavras: ['raio-x', 'raio x', 'raiox', 'torax', 'tórax', 'pulmão', 'pulmao'],
  },
  {
    id: 'mamografia', nome: 'Mamografia', categoria: 'imagem', duracao: '20 min', resultado: '3 dias úteis',
    resumo: 'Raio-X das mamas para rastrear câncer de mama. Recomendado a partir dos 40 anos ou conforme orientação.',
    preparo: ['Não use desodorante, talco ou creme nas axilas e mamas no dia', 'Prefira marcar fora do período menstrual', 'Leve as mamografias anteriores'],
    depois: ['Pode sentir um leve desconforto, que passa rápido', 'Volte às atividades normalmente'],
    palavras: ['mamografia', 'mama', 'seio'],
  },
  {
    id: 'ressonancia-joelho', nome: 'Ressonância de joelho', categoria: 'imagem', duracao: '40 min', resultado: '3 dias úteis',
    resumo: 'Imagem detalhada de ligamentos, meniscos e cartilagem, sem radiação.',
    preparo: ['Não precisa de jejum quando é sem contraste', 'Avise se tem marca-passo, implante, clipe ou prótese metálica', 'Tire tudo que tiver metal; a clínica dá um armário'],
    depois: ['Nenhum cuidado especial', 'Se tomou contraste, beba bastante água no dia'],
    palavras: ['ressonância', 'ressonancia', 'joelho', 'menisco', 'ligamento'],
  },
  {
    id: 'eletro', nome: 'Eletrocardiograma', categoria: 'coracao', duracao: '15 min', resultado: 'Na hora',
    resumo: 'Registra a atividade elétrica do coração. Rápido, sem dor e muito pedido para check-up e academia.',
    preparo: ['Não precisa de jejum', 'Não passe creme ou óleo no peito no dia', 'Vá com roupa fácil de tirar da parte de cima'],
    depois: ['Nenhum cuidado especial'],
    palavras: ['eletro', 'eletrocardiograma', 'ecg', 'coração', 'coracao', 'academia'],
  },
  {
    id: 'ecocardio', nome: 'Ecocardiograma', categoria: 'coracao', duracao: '30 min', resultado: '1 dia útil',
    resumo: 'Ultrassom do coração: mostra tamanho, válvulas e força de bombeamento.',
    preparo: ['Não precisa de jejum', 'Tome seus remédios normalmente', 'Leve exames do coração anteriores'],
    depois: ['Nenhum cuidado especial'],
    palavras: ['eco', 'ecocardiograma', 'ecocardio', 'sopro', 'válvula'],
  },
  {
    id: 'clinico', nome: 'Consulta com clínico geral', categoria: 'consulta', duracao: '30 min', resultado: '—',
    resumo: 'Avaliação geral, pedido de exames de rotina e encaminhamento para especialista quando precisar.',
    preparo: ['Leve exames recentes e a lista de remédios que usa', 'Chegue 10 minutos antes'],
    depois: ['Os pedidos de exame ficam salvos no app para marcar na hora'],
    palavras: ['clínico', 'clinico', 'consulta', 'check-up', 'checkup', 'médico', 'medico'],
  },
  {
    id: 'cardiologista', nome: 'Consulta com cardiologista', categoria: 'consulta', duracao: '40 min', resultado: '—',
    resumo: 'Avaliação do coração e da pressão. Muitas vezes já sai com o eletro feito.',
    preparo: ['Leve exames do coração e a lista de remédios', 'Anote sua pressão dos últimos dias, se mede em casa'],
    depois: ['Os pedidos de exame ficam salvos no app para marcar na hora'],
    palavras: ['cardiologista', 'pressão', 'pressao', 'cardio'],
  },
  {
    id: 'dermatologista', nome: 'Consulta com dermatologista', categoria: 'consulta', duracao: '30 min', resultado: '—',
    resumo: 'Pele, cabelo e unhas: manchas, pintas, acne, queda de cabelo.',
    preparo: ['Vá sem maquiagem se a queixa for no rosto', 'Leve fotos se a lesão muda ao longo dos dias'],
    depois: ['Receitas e orientações ficam salvas no app'],
    palavras: ['dermatologista', 'pele', 'acne', 'mancha', 'pinta', 'cabelo'],
  },
];

export const CLINICAS = [
  {
    id: 'bem-viver', nome: 'Laboratório Bem Viver', bairro: 'Centro', distancia: 0.8, nota: 4.8, avaliacoes: 1240, cor: '#e8584a',
    selo: 'Resultado online', abre: '6h–18h', precos: { hemograma: 28, glicemia: 12, colesterol: 39, tireoide: 64, urina: 18 },
  },
  {
    id: 'horizonte', nome: 'Horizonte Imagem', bairro: 'Jardim América', distancia: 2.4, nota: 4.7, avaliacoes: 860, cor: '#3a7bd5',
    selo: 'Laudo na hora', abre: '7h–21h', precos: { 'usg-abdome': 159, 'raio-x-torax': 72, mamografia: 139, 'ressonancia-joelho': 520 },
  },
  {
    id: 'aurora', nome: 'Centro Médico Aurora', bairro: 'Vila Nova', distancia: 1.6, nota: 4.6, avaliacoes: 2105, cor: '#1f9d7a',
    selo: 'Consulta + exame no mesmo dia', abre: '7h–19h',
    precos: { clinico: 120, cardiologista: 220, dermatologista: 190, eletro: 55, hemograma: 32, glicemia: 15 },
  },
  {
    id: 'cardioponto', nome: 'CardioPonto', bairro: 'Santa Cecília', distancia: 3.1, nota: 4.9, avaliacoes: 512, cor: '#d6457a',
    selo: 'Especialista em coração', abre: '8h–18h', precos: { eletro: 49, ecocardio: 210, cardiologista: 240 },
  },
  {
    id: 'jardim', nome: 'Policlínica Jardim', bairro: 'Jardim Paulista', distancia: 4.5, nota: 4.4, avaliacoes: 978, cor: '#8a5cd6',
    selo: 'Mais barato da região', abre: '7h–17h',
    precos: { hemograma: 24, glicemia: 10, colesterol: 34, urina: 15, 'raio-x-torax': 65, 'usg-abdome': 139, clinico: 99 },
  },
  {
    id: 'vitta', nome: 'Diagnósticos Vitta', bairro: 'Bela Vista', distancia: 5.2, nota: 4.7, avaliacoes: 1532, cor: '#e0962b',
    selo: 'Coleta em casa', abre: '6h–20h',
    precos: { hemograma: 35, glicemia: 14, colesterol: 45, tireoide: 58, mamografia: 149, 'ressonancia-joelho': 490, ecocardio: 230 },
  },
];

export const AVALIACOES = {
  'bem-viver': [
    { nome: 'Marcos T.', nota: 5, quando: 'há 2 dias', exame: 'Hemograma completo', texto: 'Cheguei 6h10 e às 6h20 já tinha coletado. Resultado saiu no app no dia seguinte.' },
    { nome: 'Juliana P.', nota: 5, quando: 'há 1 semana', exame: 'Glicemia em jejum', texto: 'A moça da coleta foi super cuidadosa, nem senti.' },
    { nome: 'Roberto A.', nota: 4, quando: 'há 3 semanas', exame: 'Colesterol e triglicerídeos', texto: 'Bom, só a sala de espera estava cheia.' },
  ],
  horizonte: [
    { nome: 'Patrícia L.', nota: 5, quando: 'há 4 dias', exame: 'Ultrassom de abdome total', texto: 'O médico explicou tudo na hora e o laudo veio antes de eu sair.' },
    { nome: 'Fernando G.', nota: 4, quando: 'há 2 semanas', exame: 'Raio-X de tórax', texto: 'Rápido. Atrasou 15 min mas avisaram pelo app.' },
  ],
  aurora: [
    { nome: 'Cláudia R.', nota: 5, quando: 'ontem', exame: 'Consulta com clínico geral', texto: 'Saí da consulta e fiz o eletro no andar de baixo. Muito prático.' },
    { nome: 'Diego M.', nota: 4, quando: 'há 5 dias', exame: 'Consulta com dermatologista', texto: 'Ótima médica. Estacionamento é pago.' },
  ],
  cardioponto: [
    { nome: 'Sérgio B.', nota: 5, quando: 'há 3 dias', exame: 'Ecocardiograma', texto: 'Equipe muito atenciosa, ambiente calmo.' },
  ],
  jardim: [
    { nome: 'Ana C.', nota: 4, quando: 'há 1 semana', exame: 'Hemograma completo', texto: 'Preço bom. Demorou um pouco para chamar.' },
    { nome: 'Lucas F.', nota: 5, quando: 'há 1 mês', exame: 'Raio-X de tórax', texto: 'Simples e rápido.' },
  ],
  vitta: [
    { nome: 'Helena S.', nota: 5, quando: 'há 2 dias', exame: 'Hemograma completo', texto: 'Coleta em casa no horário certinho. Recomendo para idosos.' },
  ],
};

export const exame = (id) => EXAMES.find((e) => e.id === id);
export const clinica = (id) => CLINICAS.find((c) => c.id === id);
export const clinicasDoExame = (exameId) =>
  CLINICAS.filter((c) => c.precos[exameId]).map((c) => ({ ...c, preco: c.precos[exameId] }));
export const menorPreco = (exameId) => Math.min(...clinicasDoExame(exameId).map((c) => c.preco));
export const reais = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// Horários livres: determinístico por clínica + dia, para a demo não mudar a cada recarga.
export function horariosLivres(clinicaId, data) {
  const base = ['07:00', '07:30', '08:00', '08:30', '09:00', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '16:00', '16:30', '17:00'];
  const semente = [...(clinicaId + data.toDateString())].reduce((s, ch) => s + ch.charCodeAt(0), 0);
  return base.filter((h, i) => {
    if (data.getDay() === 0) return false;
    if (data.getDay() === 6 && i > 7) return false;
    const mesmoDia = data.toDateString() === HOJE.toDateString();
    if (mesmoDia && Number(h.slice(0, 2)) < HOJE.getHours() + 2) return false; // 2 h de antecedência
    return (semente + i * 7) % 5 !== 0;
  });
}

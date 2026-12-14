// Assistente "Lia". Primeiro tenta a função /api/chat (Groq, se houver GROQ_API_KEY na Vercel);
// sem chave ou com erro, responde por regras usando só as fichas cadastradas.
import { EXAMES, clinicasDoExame, reais, exame } from './dados.js';

const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function acharExames(texto) {
  const t = norm(texto);
  return EXAMES.filter((e) => e.palavras.some((p) => t.includes(norm(p))) || t.includes(norm(e.nome)));
}

function melhorOpcao(exameId) {
  const lista = clinicasDoExame(exameId);
  const barata = [...lista].sort((a, b) => a.preco - b.preco)[0];
  const perto = [...lista].sort((a, b) => a.distancia - b.distancia)[0];
  return { barata, perto };
}

export function responderPorRegras(texto) {
  const t = norm(texto);
  const achados = acharExames(texto);

  if (/humano|atendente|pessoa|falar com alguem/.test(t))
    return { texto: 'Claro. Passei sua conversa para a central de atendimento: alguém da equipe responde aqui mesmo em poucos minutos (seg a sáb, 7h–20h).' };

  if (/dor no peito|falta de ar|desmai|sangramento forte|emergencia|urgencia|infarto|avc/.test(t))
    return { texto: 'Isso pode ser uma emergência. Não espere agendamento: ligue 192 (SAMU) ou vá ao pronto-socorro mais próximo agora.', alerta: true };

  if (/check.?up|rotina|exames basicos|exame geral/.test(t)) {
    const ids = ['hemograma', 'glicemia', 'colesterol', 'urina'];
    const total = ids.reduce((s, id) => s + Math.min(...clinicasDoExame(id).map((c) => c.preco)), 0);
    return {
      texto: `Um check-up de rotina costuma ter hemograma, glicemia, colesterol e urina. Todos são feitos numa só coleta, com jejum de 8 a 12 h. Juntando os menores preços da região sai por cerca de ${reais(total)}. Quem pede os exames é o médico: se ainda não tem o pedido, comece por uma consulta com clínico geral.`,
      acoes: [{ rotulo: 'Ver clínico geral', rota: '#/exame/clinico' }, { rotulo: 'Ver hemograma', rota: '#/exame/hemograma' }],
    };
  }

  if (achados.length) {
    const e = achados[0];
    const { barata, perto } = melhorOpcao(e.id);
    const querPreparo = /jejum|preparo|preparar|antes|posso comer|beber|agua/.test(t);
    const querDepois = /depois|apos|pos/.test(t);
    let texto = `${e.nome}: ${e.resumo}`;
    if (querPreparo || !querDepois) texto += `\n\nPreparo:\n• ${e.preparo.join('\n• ')}`;
    if (querDepois) texto += `\n\nDepois do exame:\n• ${e.depois.join('\n• ')}`;
    texto += `\n\nMais barato: ${barata.nome} (${reais(barata.preco)}).`;
    if (perto.id !== barata.id) texto += ` Mais perto: ${perto.nome}, a ${perto.distancia.toLocaleString('pt-BR')} km.`;
    const acoes = [{ rotulo: `Agendar por ${reais(barata.preco)}`, rota: `#/agendar/${barata.id}/${e.id}` }, { rotulo: 'Ver ficha completa', rota: `#/exame/${e.id}` }];
    if (achados[1]) acoes.push({ rotulo: `Ver ${achados[1].nome}`, rota: `#/exame/${achados[1].id}` });
    return { texto, acoes };
  }

  if (/preco|quanto custa|valor|barato/.test(t))
    return { texto: 'Me diga qual exame ou consulta você procura (por exemplo "quanto custa ultrassom de abdome?") que eu comparo os preços das clínicas credenciadas.' };

  if (/cancel|remarc|desmarc/.test(t))
    return { texto: 'Você pode remarcar ou cancelar em "Agenda", no menu de baixo. Cancelando com mais de 24 h de antecedência o valor volta inteiro na mesma forma de pagamento.', acoes: [{ rotulo: 'Abrir minha agenda', rota: '#/agenda' }] };

  if (/pix|cartao|pagamento|parcel|reembolso/.test(t))
    return { texto: 'Aceitamos Pix e cartão de crédito em até 3x sem juros. O pagamento fica guardado e só é repassado à clínica depois do atendimento. Se a clínica cancelar, o dinheiro volta na hora.' };

  if (/oi|ola|bom dia|boa tarde|boa noite/.test(t))
    return { texto: 'Oi! Eu sou a Lia. Posso explicar preparo de exames, comparar preços e achar horário. O que você precisa?' };

  return {
    texto: 'Não tenho essa informação nas fichas cadastradas e prefiro não chutar. Posso te passar para a equipe de atendimento, ou você pode me perguntar sobre um exame específico (preparo, preço, onde fazer).',
    acoes: [{ rotulo: 'Falar com a equipe', pergunta: 'Quero falar com um atendente' }],
  };
}

export async function perguntar(texto, historico) {
  try {
    const r = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto, historico: historico.slice(-6) }), signal: AbortSignal.timeout(8000),
    });
    if (r.ok) {
      const dados = await r.json();
      if (dados.texto) {
        const e = acharExames(texto)[0];
        const acoes = e ? [{ rotulo: 'Agendar', rota: `#/exame/${e.id}` }] : undefined;
        return { texto: dados.texto, acoes, fonte: 'groq' };
      }
    }
  } catch { /* sem função ou sem chave: cai nas regras */ }
  return { ...responderPorRegras(texto), fonte: 'regras' };
}

export const SUGESTOES = ['Preciso de jejum para colesterol?', 'Quanto custa ultrassom de abdome?', 'Quero fazer um check-up', 'O que fazer depois do hemograma?'];
export { exame };

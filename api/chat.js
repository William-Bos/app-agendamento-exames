// Função da Vercel: usa a Groq só se GROQ_API_KEY estiver configurada no projeto.
// A IA recebe as fichas e preços cadastrados e é instruída a responder só com base neles.
import { EXAMES, CLINICAS } from '../src/dados.js';

const contexto = EXAMES.map((e) => {
  const precos = CLINICAS.filter((c) => c.precos[e.id]).map((c) => `${c.nome} R$ ${c.precos[e.id]} (${c.distancia} km, nota ${c.nota})`);
  return `## ${e.nome}\n${e.resumo}\nPreparo: ${e.preparo.join('; ')}\nDepois: ${e.depois.join('; ')}\nOnde: ${precos.join(' | ')}`;
}).join('\n\n');

const SISTEMA = `Você é a Lia, assistente do app Agendê Saúde. Responda em português do Brasil, curto (até 5 linhas), gentil e direto.
Use SOMENTE as fichas abaixo. Se a resposta não estiver nelas, diga que não sabe e ofereça falar com a equipe. Nunca dê diagnóstico nem receite remédio.
Sinais de emergência (dor no peito, falta de ar, desmaio): mande ligar 192 ou ir ao pronto-socorro.
Pagamento: Pix ou cartão em até 3x; cancelamento com mais de 24 h devolve tudo.

${contexto}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const chave = process.env.GROQ_API_KEY;
  if (!chave) return res.status(503).json({ erro: 'sem chave' });
  const { texto = '', historico = [] } = req.body || {};
  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${chave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        temperature: 0.2, max_tokens: 400,
        messages: [{ role: 'system', content: SISTEMA }, ...historico.slice(-6), { role: 'user', content: String(texto).slice(0, 500) }],
      }),
    });
    if (!r.ok) return res.status(502).json({ erro: 'groq' });
    const dados = await r.json();
    return res.status(200).json({ texto: dados.choices?.[0]?.message?.content?.trim() });
  } catch {
    return res.status(502).json({ erro: 'groq' });
  }
}

import './estilo.css';
import { createIcons, ArrowLeft,ArrowUpDown,BadgeCheck,BellRing,CalendarCheck,CalendarDays,CalendarPlus,Check,CheckCheck,ChevronDown,ChevronRight,CircleCheck,CircleX,ClipboardList,Clock,CreditCard,Droplet,Eraser,FileText,HeartHandshake,HeartPulse,House,Info,MapPin,PlusCircle,QrCode,RotateCcw,ScanLine,Search,SearchX,Send,ShieldCheck,Sparkles,Star,Stethoscope,Store,Wallet } from 'lucide';
const icons = { ArrowLeft,ArrowUpDown,BadgeCheck,BellRing,CalendarCheck,CalendarDays,CalendarPlus,Check,CheckCheck,ChevronDown,ChevronRight,CircleCheck,CircleX,ClipboardList,Clock,CreditCard,Droplet,Eraser,FileText,HeartHandshake,HeartPulse,House,Info,MapPin,PlusCircle,QrCode,RotateCcw,ScanLine,Search,SearchX,Send,ShieldCheck,Sparkles,Star,Stethoscope,Store,Wallet };
import { HOJE, CATEGORIAS, EXAMES, CLINICAS, AVALIACOES, exame, clinica, clinicasDoExame, menorPreco, reais, horariosLivres } from './dados.js';
import { perguntar, SUGESTOES } from './ia.js';

const app = document.getElementById('app');
const ic = (nome, extra = '') => `<i data-lucide="${nome}" ${extra}></i>`;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const estrelas = (n) => `<span class="estrelas">${ic('star')}${n.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}</span>`;
const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const dataCurta = (d) => d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }).replace('.', '');

// ---------- estado salvo no aparelho ----------
const CHAVE = 'agende-v1';
const inicial = () => ({
  agendamentos: [
    { id: 'A1001', clinica: 'bem-viver', exame: 'hemograma', data: '2026-12-05', hora: '07:00', valor: 28, pagamento: 'Pix', status: 'realizado' },
    { id: 'A1002', clinica: 'aurora', exame: 'clinico', data: '2026-12-17', hora: '10:00', valor: 120, pagamento: 'Cartão 1x', status: 'confirmado' },
  ],
  minhasAvaliacoes: {},
  chat: [],
});
let estado = JSON.parse(localStorage.getItem(CHAVE) || 'null') || inicial();
const salvar = () => localStorage.setItem(CHAVE, JSON.stringify(estado));
window.reiniciarDemo = () => { localStorage.removeItem(CHAVE); location.hash = '#/'; location.reload(); };

// ---------- peças ----------
const navBaixo = (ativo) => `
  <nav class="nav-baixo">
    ${[['#/', 'house', 'Início'], ['#/busca', 'search', 'Buscar'], ['#/lia', 'sparkles', 'Lia'], ['#/agenda', 'calendar-days', 'Agenda']]
      .map(([h, i, t]) => `<a href="${h}" class="${ativo === h ? 'ativo' : ''}">${ic(i)}<span>${t}</span></a>`).join('')}
  </nav>`;

const topo = (titulo, voltar = 'history') => `
  <header class="topo">
    <button class="btn-icone" onclick="${voltar === 'history' ? 'history.back()' : `location.hash='${voltar}'`}" aria-label="Voltar">${ic('arrow-left')}</button>
    <h1>${titulo}</h1><span style="width:40px"></span>
  </header>`;

const cartaoClinica = (c, exameId) => `
  <a class="cartao-clinica" href="${exameId ? `#/agendar/${c.id}/${exameId}` : `#/clinica/${c.id}`}">
    <div class="logo" style="--cor:${c.cor}">${c.nome.split(' ').filter((p) => p.length > 2).slice(-1)[0][0]}</div>
    <div class="info">
      <strong>${c.nome}</strong>
      <div class="linha-meta">${estrelas(c.nota)}<span>· ${c.distancia.toLocaleString('pt-BR')} km</span><span>· ${c.bairro}</span></div>
      <div class="selo">${c.selo}</div>
    </div>
    ${exameId ? `<div class="preco">${reais(c.preco)}</div>` : ''}
  </a>`;

const cartaoExame = (e) => `
  <a class="cartao-exame" href="#/exame/${e.id}">
    <div class="ico-cat" style="--cor:${CATEGORIAS.find((c) => c.id === e.categoria).cor}">${ic(CATEGORIAS.find((c) => c.id === e.categoria).icone)}</div>
    <div class="info"><strong>${e.nome}</strong><span>${clinicasDoExame(e.id).length} clínicas · resultado ${e.resultado === '—' ? 'na consulta' : e.resultado.toLowerCase()}</span></div>
    <div class="preco"><small>a partir de</small>${reais(menorPreco(e.id))}</div>
  </a>`;

// ---------- telas ----------
const telas = {
  inicio() {
    const proximo = estado.agendamentos.filter((a) => a.status === 'confirmado').sort((a, b) => a.data.localeCompare(b.data))[0];
    const pendenteAvaliar = estado.agendamentos.find((a) => a.status === 'realizado' && !estado.minhasAvaliacoes[a.id]);
    return `
    <div class="rolagem">
      <div class="cabecalho-inicio">
        <div class="endereco">${ic('map-pin')}<div><small>Atendimento perto de</small><strong>Rua das Acácias, 120 ${ic('chevron-down')}</strong></div></div>
        <div class="avatar">M</div>
      </div>
      <h2 class="saudacao">Olá, Mariana.<br><span>Qual exame você precisa marcar?</span></h2>
      <form class="busca" onsubmit="event.preventDefault();location.hash='#/busca?q='+encodeURIComponent(this.q.value)">
        ${ic('search')}<input name="q" placeholder="Buscar exame, consulta ou clínica" autocomplete="off">
      </form>

      <a class="caixa-ia" href="#/lia">
        <div class="ia-topo"><div class="ia-bolha">${ic('sparkles')}</div><div><strong>Pergunte à Lia</strong><small>Assistente de exames · responde na hora</small></div></div>
        <p>"Preciso de jejum para o exame de colesterol?"</p>
        <div class="ia-campo">Digite sua dúvida ${ic('send')}</div>
      </a>

      ${proximo ? `<a class="aviso-proximo" href="#/agenda">${ic('calendar-check')}<div><small>Próximo agendamento</small><strong>${exame(proximo.exame).nome}</strong><span>${dataCurta(new Date(proximo.data + 'T12:00'))} às ${proximo.hora} · ${clinica(proximo.clinica).nome}</span></div>${ic('chevron-right')}</a>` : ''}

      <div class="categorias">
        ${CATEGORIAS.map((c) => `<a href="#/busca?cat=${c.id}" style="--cor:${c.cor}"><span>${ic(c.icone)}</span>${c.nome}</a>`).join('')}
      </div>

      ${pendenteAvaliar ? `<a class="aviso-avaliar" href="#/avaliar/${pendenteAvaliar.id}">${ic('star')}<div><strong>Como foi seu ${exame(pendenteAvaliar.exame).nome.toLowerCase()}?</strong><span>Avalie o ${clinica(pendenteAvaliar.clinica).nome} e ajude outros pacientes</span></div></a>` : ''}

      <h3 class="titulo-secao">Mais marcados esta semana</h3>
      <div class="carrossel">
        ${['hemograma', 'usg-abdome', 'eletro', 'clinico'].map((id) => { const e = exame(id); const cat = CATEGORIAS.find((c) => c.id === e.categoria);
          return `<a class="mini-exame" href="#/exame/${id}" style="--cor:${cat.cor}"><span>${ic(cat.icone)}</span><strong>${e.nome}</strong><small>a partir de ${reais(menorPreco(id))}</small></a>`; }).join('')}
      </div>

      <h3 class="titulo-secao">Clínicas perto de você</h3>
      <div class="lista">${[...CLINICAS].sort((a, b) => a.distancia - b.distancia).slice(0, 4).map((c) => cartaoClinica(c)).join('')}</div>
      <div class="espaco"></div>
    </div>${navBaixo('#/')}`;
  },

  busca(params) {
    const q = (params.get('q') || '').trim();
    const cat = params.get('cat') || '';
    const ordem = params.get('ordem') || 'preco';
    const n = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let exames = EXAMES.filter((e) => (!cat || e.categoria === cat) && (!q || n(e.nome).includes(n(q)) || e.palavras.some((p) => n(p).includes(n(q)) || n(q).includes(n(p)))));
    exames = exames.sort((a, b) => (ordem === 'preco' ? menorPreco(a.id) - menorPreco(b.id) : a.nome.localeCompare(b.nome)));
    const clinicas = q ? CLINICAS.filter((c) => n(c.nome).includes(n(q)) || n(c.bairro).includes(n(q))) : [];
    const url = (mud) => { const p = new URLSearchParams({ q, cat, ordem, ...mud }); [...p.keys()].forEach((k) => !p.get(k) && p.delete(k)); return '#/busca?' + p; };
    return `
    <div class="rolagem">
      <div class="topo-busca">
        <form class="busca" onsubmit="event.preventDefault();location.hash='#/busca?q='+encodeURIComponent(this.q.value)+'${cat ? `&cat=${cat}` : ''}'">
          ${ic('search')}<input name="q" value="${esc(q)}" placeholder="Buscar exame, consulta ou clínica" autocomplete="off" ${q ? '' : 'autofocus'}>
        </form>
        <div class="chips">
          <a class="chip ${!cat ? 'ativo' : ''}" href="${url({ cat: '' })}">Todos</a>
          ${CATEGORIAS.map((c) => `<a class="chip ${cat === c.id ? 'ativo' : ''}" href="${url({ cat: c.id })}">${c.nome}</a>`).join('')}
        </div>
        <div class="ordem">${ic('arrow-up-down')} Ordenar: <a class="${ordem === 'preco' ? 'ativo' : ''}" href="${url({ ordem: 'preco' })}">menor preço</a><a class="${ordem === 'nome' ? 'ativo' : ''}" href="${url({ ordem: 'nome' })}">A–Z</a></div>
      </div>
      ${clinicas.length ? `<h3 class="titulo-secao">Clínicas</h3><div class="lista">${clinicas.map((c) => cartaoClinica(c)).join('')}</div>` : ''}
      <h3 class="titulo-secao">${exames.length} ${exames.length === 1 ? 'exame ou consulta' : 'exames e consultas'}</h3>
      <div class="lista">${exames.map(cartaoExame).join('') || `<div class="vazio">${ic('search-x')}<p>Nada encontrado para "${esc(q)}".</p><a class="btn-sec" href="#/lia">Perguntar à Lia</a></div>`}</div>
      <div class="espaco"></div>
    </div>${navBaixo('#/busca')}`;
  },

  exame([id], params) {
    const e = exame(id); if (!e) return telas.inicio();
    const cat = CATEGORIAS.find((c) => c.id === e.categoria);
    const ordem = params.get('ordem') || 'preco';
    const lista = clinicasDoExame(id).sort((a, b) => (ordem === 'preco' ? a.preco - b.preco : ordem === 'nota' ? b.nota - a.nota : a.distancia - b.distancia));
    return `
    ${topo('Ficha do exame')}
    <div class="rolagem">
      <div class="ficha-cabeca" style="--cor:${cat.cor}">
        <span class="ico-grande">${ic(cat.icone)}</span>
        <small>${cat.nome}</small>
        <h2>${e.nome}</h2>
        <p>${e.resumo}</p>
        <div class="fatos"><div>${ic('clock')}<span>Duração</span><strong>${e.duracao}</strong></div><div>${ic('file-text')}<span>Resultado</span><strong>${e.resultado === '—' ? 'Na consulta' : e.resultado}</strong></div><div>${ic('wallet')}<span>A partir de</span><strong>${reais(menorPreco(id))}</strong></div></div>
      </div>
      <details class="bloco" open><summary>${ic('clipboard-list')} Preparo necessário</summary><ul>${e.preparo.map((p) => `<li>${p}</li>`).join('')}</ul></details>
      <details class="bloco"><summary>${ic('heart-handshake')} Depois do procedimento</summary><ul>${e.depois.map((p) => `<li>${p}</li>`).join('')}</ul></details>
      <p class="nota-medica">${ic('info')} Siga sempre a orientação do seu médico. Na dúvida, <a href="#/lia">pergunte à Lia</a>.</p>
      <h3 class="titulo-secao">Onde fazer <small>${lista.length} credenciadas</small></h3>
      <div class="chips chips-ordem">
        ${[['preco', 'Menor preço'], ['nota', 'Melhor avaliadas'], ['distancia', 'Mais perto']].map(([v, t]) => `<a class="chip ${ordem === v ? 'ativo' : ''}" href="#/exame/${id}?ordem=${v}">${t}</a>`).join('')}
      </div>
      <div class="lista">${lista.map((c) => cartaoClinica(c, id)).join('')}</div>
      <div class="espaco"></div>
    </div>`;
  },

  clinica([id]) {
    const c = clinica(id); if (!c) return telas.inicio();
    const avs = [...(AVALIACOES[id] || [])];
    Object.entries(estado.minhasAvaliacoes).forEach(([agId, av]) => { const ag = estado.agendamentos.find((a) => a.id === agId); if (ag?.clinica === id) avs.unshift({ ...av, nome: 'Você', quando: 'agora', exame: exame(ag.exame).nome }); });
    const dist = [5, 4, 3, 2, 1].map((n) => ({ n, p: n === 5 ? 78 : n === 4 ? 16 : n === 3 ? 4 : n === 2 ? 1 : 1 }));
    return `
    ${topo(c.nome)}
    <div class="rolagem">
      <div class="clinica-capa" style="--cor:${c.cor}">
        <div class="logo grande">${c.nome.split(' ').filter((p) => p.length > 2).slice(-1)[0][0]}</div>
        <h2>${c.nome}</h2>
        <div class="linha-meta">${estrelas(c.nota)}<span>(${c.avaliacoes.toLocaleString('pt-BR')} avaliações)</span></div>
        <div class="linha-meta">${ic('map-pin')}<span>${c.bairro} · ${c.distancia.toLocaleString('pt-BR')} km</span>${ic('clock')}<span>${c.abre}</span></div>
        <span class="selo">${ic('badge-check')} Credenciada verificada · ${c.selo}</span>
      </div>
      <h3 class="titulo-secao">Exames e consultas</h3>
      <div class="lista">
        ${Object.entries(c.precos).map(([eid, preco]) => `<a class="linha-preco" href="#/agendar/${c.id}/${eid}"><div><strong>${exame(eid).nome}</strong><small>${exame(eid).duracao} · resultado ${exame(eid).resultado.toLowerCase()}</small></div><span>${reais(preco)}</span>${ic('plus-circle')}</a>`).join('')}
      </div>
      <h3 class="titulo-secao">Avaliações</h3>
      <div class="resumo-notas">
        <div class="nota-grande"><strong>${c.nota.toLocaleString('pt-BR')}</strong>${'★'.repeat(5)}<small>${c.avaliacoes.toLocaleString('pt-BR')} avaliações</small></div>
        <div class="barras">${dist.map((d) => `<div><span>${d.n}</span><b><i style="width:${d.p}%"></i></b></div>`).join('')}</div>
      </div>
      <div class="lista">${avs.map((a) => `<div class="avaliacao"><div class="av-topo"><strong>${esc(a.nome)}</strong><span class="estrelas-txt">${'★'.repeat(a.nota)}${'☆'.repeat(5 - a.nota)}</span></div><small>${a.exame} · ${a.quando} · ${ic('badge-check')} atendimento confirmado</small><p>${esc(a.texto || '')}</p>${a.tags?.length ? `<div class="tags">${a.tags.map((t) => `<span>${t}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>
      <div class="espaco"></div>
    </div>`;
  },

  agendar([clinicaId, exameId], params) {
    const c = clinica(clinicaId), e = exame(exameId); if (!c || !e) return telas.inicio();
    const preco = c.precos[exameId];
    const dias = Array.from({ length: 14 }, (_, i) => new Date(HOJE.getFullYear(), HOJE.getMonth(), HOJE.getDate() + i));
    const diaSel = params.get('dia') ? new Date(params.get('dia') + 'T12:00') : dias.find((d) => horariosLivres(clinicaId, d).length);
    const horaSel = params.get('hora');
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const ocupados = estado.agendamentos.filter((a) => a.clinica === clinicaId && a.data === iso(diaSel) && a.status === 'confirmado').map((a) => a.hora);
    const horas = horariosLivres(clinicaId, diaSel).filter((h) => !ocupados.includes(h));
    const base = `#/agendar/${clinicaId}/${exameId}`;
    const pag = params.get('pag') || 'pix';
    const taxa = 0;
    return `
    ${topo('Agendar')}
    <div class="rolagem">
      <div class="resumo-agendar"><div class="logo" style="--cor:${c.cor}">${c.nome.split(' ').filter((p) => p.length > 2).slice(-1)[0][0]}</div><div><strong>${e.nome}</strong><small>${c.nome} · ${c.bairro}</small></div><span>${reais(preco)}</span></div>
      <h3 class="titulo-secao">Escolha o dia</h3>
      <div class="dias">${dias.map((d) => { const livre = horariosLivres(clinicaId, d).length > 0; const sel = iso(d) === iso(diaSel);
        return `<a class="dia ${sel ? 'ativo' : ''} ${livre ? '' : 'off'}" ${livre ? `href="${base}?dia=${iso(d)}&pag=${pag}"` : ''}><small>${iso(d) === iso(HOJE) ? 'hoje' : DIAS[d.getDay()]}</small><strong>${d.getDate()}</strong><small>${d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</small></a>`; }).join('')}</div>
      <h3 class="titulo-secao">Horários livres <small>${dataCurta(diaSel)}</small></h3>
      <div class="horas">${horas.map((h) => `<a class="hora ${h === horaSel ? 'ativo' : ''}" href="${base}?dia=${iso(diaSel)}&hora=${h}&pag=${pag}">${h}</a>`).join('') || '<p class="vazio-curto">Sem horários neste dia.</p>'}</div>
      <details class="bloco"><summary>${ic('clipboard-list')} Lembrete do preparo</summary><ul>${e.preparo.map((p) => `<li>${p}</li>`).join('')}</ul></details>
      <h3 class="titulo-secao">Pagamento</h3>
      <div class="pagamentos">
        ${[['pix', 'qr-code', 'Pix', 'Aprovação na hora'], ['cartao', 'credit-card', 'Cartão de crédito', 'Até 3x sem juros · final 4821'], ['local', 'store', 'Pagar na clínica', 'Sem garantia do horário promocional']]
          .map(([v, i, t, s]) => `<a class="pagamento ${pag === v ? 'ativo' : ''}" href="${base}?dia=${iso(diaSel)}${horaSel ? `&hora=${horaSel}` : ''}&pag=${v}">${ic(i)}<div><strong>${t}</strong><small>${s}</small></div><span class="radio"></span></a>`).join('')}
      </div>
      <div class="seguro">${ic('shield-check')}<p>O valor fica protegido e só é repassado à clínica depois do atendimento. Cancelamento grátis até 24 h antes.</p></div>
      <div class="espaco"></div>
    </div>
    <div class="rodape-acao">
      <div><small>${horaSel ? `${dataCurta(diaSel)} · ${horaSel}` : 'Escolha um horário'}</small><strong>${reais(preco + taxa)}</strong></div>
      <button class="btn" ${horaSel ? '' : 'disabled'} onclick="confirmarAgendamento('${clinicaId}','${exameId}','${iso(diaSel)}','${horaSel}','${pag}')">${pag === 'pix' ? 'Pagar com Pix' : pag === 'cartao' ? 'Pagar e agendar' : 'Agendar'}</button>
    </div>`;
  },

  pago([id]) {
    const a = estado.agendamentos.find((x) => x.id === id); if (!a) return telas.agenda();
    const c = clinica(a.clinica), e = exame(a.exame);
    return `
    <div class="rolagem centro">
      <div class="ok-anim">${ic('check')}</div>
      <h2>Agendamento confirmado!</h2>
      <p class="sub">${a.pagamento === 'Pix' ? 'Pix recebido' : a.pagamento === 'Na clínica' ? 'Pagamento na clínica' : 'Pagamento aprovado'} · protocolo ${a.id}</p>
      <div class="comprovante">
        <div><span>Exame</span><strong>${e.nome}</strong></div>
        <div><span>Clínica</span><strong>${c.nome}</strong></div>
        <div><span>Quando</span><strong>${dataCurta(new Date(a.data + 'T12:00'))} às ${a.hora}</strong></div>
        <div><span>Valor</span><strong>${reais(a.valor)} · ${a.pagamento}</strong></div>
      </div>
      <div class="seguro">${ic('bell-ring')}<p>Vamos te lembrar do preparo na véspera e 2 h antes, por notificação e WhatsApp.</p></div>
      <a class="btn largo" href="#/agenda">Ver minha agenda</a>
      <a class="btn-sec largo" href="#/">Voltar ao início</a>
    </div>`;
  },

  agenda() {
    const prox = estado.agendamentos.filter((a) => a.status === 'confirmado').sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
    const feitos = estado.agendamentos.filter((a) => a.status !== 'confirmado');
    const item = (a) => { const c = clinica(a.clinica), e = exame(a.exame); const av = estado.minhasAvaliacoes[a.id];
      return `<div class="ag-item ${a.status}">
        <div class="ag-data"><strong>${a.data.slice(8)}</strong><small>${new Date(a.data + 'T12:00').toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</small></div>
        <div class="info"><strong>${e.nome}</strong><small>${c.nome} · ${a.hora}</small>
          <span class="status">${a.status === 'confirmado' ? `${ic('circle-check')} Confirmado · ${reais(a.valor)} ${a.pagamento}` : a.status === 'cancelado' ? `${ic('circle-x')} Cancelado · valor devolvido` : `${ic('check-check')} Realizado`}</span>
          ${a.status === 'confirmado' ? `<div class="ag-acoes"><a href="#/exame/${e.id}">Ver preparo</a><button onclick="cancelarAgendamento('${a.id}')">Cancelar</button></div>` : ''}
          ${a.status === 'realizado' ? (av ? `<span class="ja-avaliou">Sua nota: ${'★'.repeat(av.nota)}</span>` : `<a class="btn mini" href="#/avaliar/${a.id}">${ic('star')} Avaliar atendimento</a>`) : ''}
        </div></div>`; };
    return `
    <header class="topo simples"><h1>Minha agenda</h1></header>
    <div class="rolagem">
      <h3 class="titulo-secao">Próximos</h3>
      <div class="lista">${prox.map(item).join('') || `<div class="vazio">${ic('calendar-plus')}<p>Nenhum agendamento futuro.</p><a class="btn-sec" href="#/busca">Marcar exame</a></div>`}</div>
      <h3 class="titulo-secao">Histórico</h3>
      <div class="lista">${feitos.map(item).join('')}</div>
      <button class="link-reiniciar" onclick="reiniciarDemo()">${ic('rotate-ccw')} Recomeçar demonstração</button>
      <div class="espaco"></div>
    </div>${navBaixo('#/agenda')}`;
  },

  avaliar([id], params) {
    const a = estado.agendamentos.find((x) => x.id === id); if (!a) return telas.agenda();
    const c = clinica(a.clinica), e = exame(a.exame);
    const nota = Number(params.get('nota') || 0);
    const tagsSel = (params.get('tags') || '').split(',').filter(Boolean);
    const TAGS = ['Pontualidade', 'Atendimento gentil', 'Limpeza', 'Explicaram o resultado', 'Coleta sem dor', 'Fácil de chegar'];
    const url = (m) => `#/avaliar/${id}?` + new URLSearchParams({ nota, tags: tagsSel.join(','), ...m });
    return `
    ${topo('Avaliar atendimento', '#/agenda')}
    <div class="rolagem">
      <div class="resumo-agendar"><div class="logo" style="--cor:${c.cor}">${c.nome.split(' ').filter((p) => p.length > 2).slice(-1)[0][0]}</div><div><strong>${c.nome}</strong><small>${e.nome} · ${new Date(a.data + 'T12:00').toLocaleDateString('pt-BR')}</small></div></div>
      <h2 class="pergunta">Como foi seu atendimento?</h2>
      <div class="estrelas-escolha">${[1, 2, 3, 4, 5].map((n) => `<a href="${url({ nota: n })}" class="${n <= nota ? 'cheia' : ''}" aria-label="${n} estrelas">★</a>`).join('')}</div>
      <p class="legenda-nota">${['Toque nas estrelas', 'Muito ruim', 'Ruim', 'Regular', 'Bom', 'Excelente'][nota]}</p>
      ${nota ? `<h3 class="titulo-secao">${nota >= 4 ? 'O que foi bom?' : 'O que pode melhorar?'}</h3>
      <div class="chips quebra">${TAGS.map((t) => { const on = tagsSel.includes(t); const nt = on ? tagsSel.filter((x) => x !== t) : [...tagsSel, t];
        return `<a class="chip ${on ? 'ativo' : ''}" href="${url({ tags: nt.join(',') })}">${t}</a>`; }).join('')}</div>
      <textarea id="comentario" placeholder="Conte como foi (opcional). Seu comentário aparece com o selo de atendimento confirmado."></textarea>` : ''}
      <p class="nota-medica">${ic('badge-check')} Só quem realizou o exame pelo app pode avaliar. Isso evita nota falsa.</p>
      <div class="espaco"></div>
    </div>
    <div class="rodape-acao"><button class="btn largo" ${nota ? '' : 'disabled'} onclick="enviarAvaliacao('${id}',${nota},'${tagsSel.join(',')}')">Enviar avaliação</button></div>`;
  },

  lia() {
    const msgs = estado.chat;
    return `
    <header class="topo simples lia-topo"><div class="ia-bolha">${ic('sparkles')}</div><div><h1>Lia</h1><small>Assistente de exames · online</small></div><button class="btn-icone" onclick="limparChat()" aria-label="Limpar conversa">${ic('eraser')}</button></header>
    <div class="rolagem chat" id="chat">
      <div class="msg ia"><p>Oi, Mariana! Eu sou a Lia. Tiro dúvidas sobre preparo de exames, comparo preços das clínicas credenciadas e encontro horário pra você.</p></div>
      ${msgs.map((m) => `<div class="msg ${m.de}${m.alerta ? ' alerta' : ''}"><p>${esc(m.texto).replace(/\n/g, '<br>')}</p>${m.acoes ? `<div class="msg-acoes">${m.acoes.map((a) => a.rota ? `<a href="${a.rota}">${a.rotulo}</a>` : `<button onclick="enviarLia(${esc(JSON.stringify(a.pergunta))})">${a.rotulo}</button>`).join('')}</div>` : ''}${m.de === 'ia' ? `<small class="fonte">${m.fonte === 'groq' ? 'IA · baseada nas fichas cadastradas' : 'Baseada nas fichas cadastradas'}</small>` : ''}</div>`).join('')}
      <div id="digitando" class="msg ia digitando" hidden><p><i></i><i></i><i></i></p></div>
      ${msgs.length ? '' : `<div class="sugestoes">${SUGESTOES.map((s) => `<button onclick="enviarLia('${s}')">${s}</button>`).join('')}</div>`}
    </div>
    <form class="campo-chat" onsubmit="event.preventDefault();enviarLia(this.t.value);this.t.value=''">
      <input name="t" placeholder="Pergunte sobre um exame..." autocomplete="off"><button class="btn-icone cheio" aria-label="Enviar">${ic('send')}</button>
    </form>
    ${navBaixo('#/lia')}`;
  },
};

// ---------- ações ----------
window.confirmarAgendamento = (clinicaId, exameId, data, hora, pag) => {
  const id = 'A' + (1000 + estado.agendamentos.length + 1);
  const rot = { pix: 'Pix', cartao: 'Cartão 1x', local: 'Na clínica' }[pag];
  estado.agendamentos.push({ id, clinica: clinicaId, exame: exameId, data, hora, valor: clinica(clinicaId).precos[exameId], pagamento: rot, status: 'confirmado' });
  salvar();
  if (pag === 'pix') return mostrarPix(id);
  location.hash = `#/pago/${id}`;
};

function mostrarPix(id) {
  const a = estado.agendamentos.find((x) => x.id === id);
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `<div class="folha"><div class="puxador"></div><h3>Pague com Pix</h3><p class="sub">${reais(a.valor)} · expira em 10 min</p>
    <div class="qr">${Array.from({ length: 121 }, (_, i) => `<i class="${(i * 37 + (i % 11) * 13) % 3 === 0 || [0, 1, 2, 11, 13, 22, 23, 24, 8, 9, 10, 19, 21, 30, 31, 32, 88, 89, 90, 99, 101, 110, 111, 112].includes(i) ? 'p' : ''}"></i>`).join('')}</div>
    <button class="btn-sec largo" onclick="this.textContent='Código copiado'">${'Copiar código Pix'}</button>
    <p class="aguardando"><span class="spinner"></span> Aguardando pagamento...</p></div>`;
  app.appendChild(modal);
  setTimeout(() => { modal.remove(); location.hash = `#/pago/${id}`; }, 2600);
}

window.cancelarAgendamento = (id) => {
  const a = estado.agendamentos.find((x) => x.id === id);
  a.status = 'cancelado'; salvar(); render();
};

window.enviarAvaliacao = (id, nota, tags) => {
  const texto = document.getElementById('comentario')?.value.trim() || '';
  estado.minhasAvaliacoes[id] = { nota, texto, tags: tags.split(',').filter(Boolean) };
  salvar();
  location.hash = `#/clinica/${estado.agendamentos.find((a) => a.id === id).clinica}`;
};

window.limparChat = () => { estado.chat = []; salvar(); render(); };

window.enviarLia = async (texto) => {
  texto = String(texto || '').trim(); if (!texto) return;
  const historico = estado.chat.map((m) => ({ role: m.de === 'eu' ? 'user' : 'assistant', content: m.texto }));
  estado.chat.push({ de: 'eu', texto }); salvar(); render();
  document.getElementById('digitando').hidden = false; rolarChat();
  const [r] = await Promise.all([perguntar(texto, historico), new Promise((ok) => setTimeout(ok, 700))]);
  estado.chat.push({ de: 'ia', ...r }); salvar();
  if (location.hash.startsWith('#/lia')) render();
};
const rolarChat = () => { const c = document.getElementById('chat'); if (c) c.scrollTop = c.scrollHeight; };

// ---------- roteador ----------
function render() {
  const [caminho, busca = ''] = location.hash.slice(1).split('?');
  const partes = (caminho || '/').split('/').filter(Boolean);
  const params = new URLSearchParams(busca);
  const nome = partes[0] || 'inicio';
  const tela = telas[nome] || telas.inicio;
  app.innerHTML = `<div class="tela tela-${nome}">${nome === 'busca' || nome === 'inicio' ? tela(params) : tela(partes.slice(1), params)}</div>`;
  createIcons({ icons, attrs: { 'stroke-width': 2 } });
  if (nome === 'lia') rolarChat();
}
let ultimaTela = '';
window.addEventListener('hashchange', () => {
  const nome = location.hash.split('?')[0];
  const mesma = nome === ultimaTela; ultimaTela = nome;
  const rol = document.querySelector('.rolagem')?.scrollTop || 0;
  render();
  if (mesma) { const r = document.querySelector('.rolagem'); if (r) r.scrollTop = rol; }
});
ultimaTela = location.hash.split('?')[0];
render();

if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('/sw.js');

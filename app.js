// DADOS
const projetos = [
  { id:1, nome:'Integradados', responsavel:'Rodrigo Curado', status:'Em andamento', pct:25, tendencia:'Piorando', decisao:'20/04/2026', obs:'Pendências críticas sem prazo definido' },
  { id:2, nome:'Apis – Escritório de Processos', responsavel:'Thais Barbosa', status:'Em andamento', pct:45, tendencia:'Piorando', decisao:'—', obs:'Pendências estruturais e indefinição de continuidade' },
  { id:3, nome:'Carreira +', responsavel:'Sueine P. & Márcia Saito', status:'Em andamento', pct:40, tendencia:'Estável', decisao:'—', obs:'Atraso na formalização do contrato com FGV' },
  { id:4, nome:'Comunica PGE', responsavel:'Anelise Beltrão', status:'Em andamento', pct:60, tendencia:'Estável', decisao:'—', obs:'Lacuna em comunicação interna não endereçada' },
  { id:5, nome:'Conexões Estratégicas', responsavel:'Júlio Rogério', status:'Em andamento', pct:70, tendencia:'Estável', decisao:'—', obs:'Entregas concluídas aguardam autorização do Gabinete' },
  { id:6, nome:'PGE Digital 2030', responsavel:'Rômulo', status:'Em andamento', pct:10, tendencia:'Piorando', decisao:'—', obs:'Redefinição estratégica após mudança de liderança' },
];

let atividades = [
  { id:1, titulo:'1.1 Diagnóstico do Núcleo de Cadastro', projeto:'Integradados', entrega:'1 – Base de dados Núcleo de Cadastro', responsavel:'Rodrigo', inicio:'21/05/2024', fim:'15/07/2024', status:'Concluído', atrasada:false, pendencia:false, escalar:false, obs:'Identificação de problemas estruturais.', entregas:'Mapeamento completo realizado.' },
  { id:2, titulo:'1.4 1ª onda de tratamento (Futuro)', projeto:'Integradados', entrega:'1 – Base de dados Núcleo de Cadastro', responsavel:'Rodrigo', inicio:'15/10/2024', fim:'20/12/2024', status:'Em andamento', atrasada:true, pendencia:true, descPendencia:'Etapa 3 em andamento com IA generativa.', impacto:'Alto', gargalo:'Dependência tecnológica', acao:'Revisão de prazo', escalar:true, obs:'Em fase piloto.', entregas:'Etapas 1 e 2 concluídas.' },
  { id:3, titulo:'2.3 Levantamento de processos administrativos', projeto:'Apis', entrega:'2 – Sistemática de diagnóstico', responsavel:'Glaucia/Guilherme', inicio:'01/10/2024', fim:'29/11/2024', status:'Em andamento', atrasada:false, pendencia:false, escalar:false, obs:'', entregas:'Apresentação iniciada.' },
  { id:4, titulo:'1.2 Acompanhar reestruturação carreira técnica', projeto:'Carreira +', entrega:'1 – Movimentação interna', responsavel:'Márcia', inicio:'30/08/2024', fim:'29/11/2024', status:'Em andamento', atrasada:false, pendencia:false, escalar:false, obs:'', entregas:'' },
  { id:5, titulo:'1.3 Elaborar e validar política de comunicação', projeto:'Comunica PGE', entrega:'1 – Estratégia Integrada', responsavel:'Anelise', inicio:'29/11/2024', fim:'30/04/2025', status:'Em andamento', atrasada:false, pendencia:false, escalar:false, obs:'Conclusão prevista 30/04/2025.', entregas:'' },
  { id:6, titulo:'5.1 Revisão do PDTIC', projeto:'PGE Digital 2030', entrega:'5 – Planejamento digital', responsavel:'Rômulo', inicio:'01/03/2025', fim:'30/06/2025', status:'Não iniciado', atrasada:true, pendencia:true, descPendencia:'Aguardando definição do novo patrocinador.', impacto:'Alto', gargalo:'Risco estratégico', acao:'Aprovação da nova liderança', escalar:true, obs:'', entregas:'' },
];

let alertas = [
  { id:1, titulo:'APIs com pendências estruturais e indefinição sobre continuidade', projeto:'Apis – Escritório de Processos', tipo:'Gargalo operacional', nivel:'Critico', desc:'Entregas críticas não concluídas, com dependência da FGV e encaminhamento do projeto de atendimento sem definição pelo GT.', ativo:true },
  { id:2, titulo:'Comunica PGE com lacuna em comunicação interna não endereçada', projeto:'Comunica PGE', tipo:'Escopo', nivel:'Critico', desc:'Projeto em fase final sem contemplar adequadamente a comunicação interna, exigindo definição de nova iniciativa.', ativo:true },
  { id:3, titulo:'Conexões Estratégicas com entregas concluídas sem implementação', projeto:'Conexões Estratégicas', tipo:'Dependência de decisão', nivel:'Critico', desc:'Produtos concluídos (CIOT e núcleo interáreas) aguardam autorização do Gabinete para implementação.', ativo:true },
  { id:4, titulo:'Integradados com pendências críticas sem prazo definido', projeto:'Integradados', tipo:'Risco de prazo', nivel:'Critico', desc:'Pendências no painel à vista e obrigações de fazer sem definição de cronograma e dependência da FGV.', ativo:true },
  { id:5, titulo:'PGE Digital 2030 em redefinição estratégica após mudança de liderança', projeto:'PGE Digital 2030', tipo:'Risco estratégico', nivel:'Critico', desc:'Novo patrocinador solicitou revisão integral do projeto e do PDTIC, sem cronograma definido.', ativo:true },
  { id:6, titulo:'Carreira+ com atraso na formalização de contrato', projeto:'Carreira +', tipo:'Gargalo operacional', nivel:'Critico', desc:'Formalização com a FGV pendente, impactando atualização do cronograma do projeto.', ativo:true },
];

let deliberacoes = [
  { id:1, desc:'Manter projeto ativo até conclusão das entregas estruturais', projeto:'Apis', tipo:'Governança', status:'Pendente', responsavel:'Coord. Gestão Estratégica', prazo:'60 dias', obs:'Reavaliar após conclusão das entregas' },
  { id:2, desc:'Definir encaminhamento do projeto de atendimento', projeto:'Apis', tipo:'Escopo', status:'Pendente', responsavel:'GT responsável', prazo:'Próxima reunião', obs:'Aguardar proposta do GT' },
  { id:3, desc:'Autorizar implementação das entregas concluídas (CIOT e núcleo interáreas)', projeto:'Conexões Estratégicas', tipo:'Governança', status:'Pendente', responsavel:'Gabinete', prazo:'Imediato', obs:'—' },
  { id:4, desc:'Aprovar nova liderança e prazo para reformulação do projeto', projeto:'PGE Digital 2030', tipo:'Governança', status:'Pendente', responsavel:'Nova liderança', prazo:'30 dias', obs:'Apresentar nova proposta' },
  { id:5, desc:'Revisar cronograma e definir prazos para pendências críticas', projeto:'Integradados', tipo:'Prazo', status:'Pendente', responsavel:'Coordenação do projeto', prazo:'20 dias', obs:'Incluir dependências da FGV' },
  { id:6, desc:'Designar liderança para estruturar proposta de comunicação interna', projeto:'Comunica PGE', tipo:'Governança', status:'Pendente', responsavel:'Alta gestão', prazo:'Próxima reunião', obs:'—' },
  { id:7, desc:'Acompanhar formalização do contrato com a FGV', projeto:'Carreira +', tipo:'Recurso', status:'Pendente', responsavel:'Coordenação do projeto', prazo:'15 dias', obs:'Ajustar cronograma se necessário' },
];

let nextId = 100;
let editandoAtividade = null;
let editandoAlerta = null;

// NAVEGAÇÃO
function showScreen(id, el) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  el.classList.add('active');
  if (id === 'visao') renderProjetos();
  if (id === 'atividades') renderAtividades();
  if (id === 'alertas') renderAlertas();
  if (id === 'deliberacoes') renderDelibs();
}

// HELPERS
function statusBadge(s) {
  if (s === 'Concluído') return `<span class="badge badge-ok">Concluído</span>`;
  if (s === 'Em andamento') return `<span class="badge badge-warn">Em andamento</span>`;
  if (s === 'Aprovada') return `<span class="badge badge-ok">Aprovada</span>`;
  if (s === 'Rejeitada') return `<span class="badge badge-danger">Rejeitada</span>`;
  if (s === 'Pendente') return `<span class="badge badge-warn">Pendente</span>`;
  return `<span class="badge badge-info">Não iniciado</span>`;
}

function tendenciaBadge(t) {
  if (t === 'Piorando') return `<span class="tag tag-red">${t}</span>`;
  if (t === 'Melhorando') return `<span class="tag tag-green">${t}</span>`;
  return `<span class="tag tag-amber">${t}</span>`;
}

function toast(msg, tipo = 'success') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast toast-${tipo}`;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 2800);
}

// VISÃO GERAL
function renderProjetos() {
  document.getElementById('m-projetos').textContent = projetos.length;
  document.getElementById('m-atividades').textContent = atividades.length;
  document.getElementById('m-alertas').textContent = alertas.filter(a => a.ativo).length;
  document.getElementById('m-deliberacoes').textContent = deliberacoes.filter(d => d.status === 'Pendente').length;

  const el = document.getElementById('projetos-lista');
  el.innerHTML = projetos.map(p => `
    <div class="project-card">
      <div class="project-header">
        <div>
          <div class="project-name">${p.nome}</div>
          <div class="project-owner">${p.responsavel}</div>
        </div>
        ${statusBadge(p.status)}
      </div>
      <div class="progress-wrap">
        <div class="progress-bar"><div class="progress-fill" style="width:${p.pct}%"></div></div>
        <div class="progress-pct">${p.pct}%</div>
      </div>
      <div class="project-meta">
        <div class="project-meta-item">Tendência: <span>${p.tendencia}</span> ${tendenciaBadge(p.tendencia)}</div>
        <div class="project-meta-item">Próxima decisão: <span>${p.decisao}</span></div>
        <div class="project-meta-item" style="flex:1">Obs: <span>${p.obs}</span></div>
      </div>
    </div>
  `).join('');
}

// ATIVIDADES
function renderAtividades() {
  const fProj = document.getElementById('f-proj').value;
  const fStatus = document.getElementById('f-status').value;
  const fPend = document.getElementById('f-pend').value;

  let lista = atividades;
  if (fProj) lista = lista.filter(a => a.projeto === fProj);
  if (fStatus) lista = lista.filter(a => a.status === fStatus);
  if (fPend === 'sim') lista = lista.filter(a => a.pendencia);

  const tbody = document.getElementById('ativ-tbody');
  const empty = document.getElementById('ativ-empty');

  if (!lista.length) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  tbody.innerHTML = lista.map(a => `
    <tr>
      <td>
        <div class="td-main">${a.titulo}</div>
        <div class="td-sub">${a.projeto}</div>
      </td>
      <td style="font-size:12px;color:#6b7280;max-width:180px">${a.entrega}</td>
      <td style="font-size:12px;color:#6b7280">${a.inicio}<br>${a.fim}</td>
      <td>${statusBadge(a.status)}</td>
      <td>${a.atrasada ? '<span class="tag tag-red">Sim</span>' : '<span class="tag tag-gray">Não</span>'}</td>
      <td>${a.pendencia ? '<span class="tag tag-red">Sim</span>' : '<span class="tag tag-gray">Não</span>'}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-outline btn-sm" onclick="abrirFormAtiv(${a.id})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="excluirAtiv(${a.id})">Excluir</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function excluirAtiv(id) {
  atividades = atividades.filter(a => a.id !== id);
  renderAtividades();
  document.getElementById('m-atividades').textContent = atividades.length;
  toast('Atividade removida.', 'warning');
}

function abrirFormAtiv(id = null) {
  editandoAtividade = id;
  const modal = document.getElementById('modal-ativ');
  const a = id ? atividades.find(x => x.id === id) : null;

  document.getElementById('form-ativ-titulo').textContent = id ? 'Editar atividade' : 'Nova atividade';
  document.getElementById('fa-titulo').value = a ? a.titulo : '';
  document.getElementById('fa-projeto').value = a ? a.projeto : '';
  document.getElementById('fa-entrega').value = a ? a.entrega : '';
  document.getElementById('fa-responsavel').value = a ? a.responsavel : '';
  document.getElementById('fa-status').value = a ? a.status : 'Não iniciado';
  document.getElementById('fa-inicio').value = a ? a.inicio : '';
  document.getElementById('fa-fim').value = a ? a.fim : '';
  document.getElementById('fa-obs').value = a ? a.obs : '';
  document.getElementById('fa-entregas').value = a ? a.entregas : '';
  document.getElementById('fa-impacto').value = a ? (a.impacto || '') : '';
  document.getElementById('fa-gargalo').value = a ? (a.gargalo || '') : '';
  document.getElementById('fa-acao').value = a ? (a.acao || '') : '';
  document.getElementById('fa-desc-pend').value = a ? (a.descPendencia || '') : '';

  setToggle('tg-atrasada', a ? a.atrasada : false);
  setToggle('tg-pendencia', a ? a.pendencia : false);
  setToggle('tg-escalar', a ? a.escalar : false);

  togglePendFields();
  modal.classList.add('open');
}

function setToggle(id, val) {
  const el = document.getElementById(id);
  el.dataset.val = val ? '1' : '0';
  el.classList.toggle('on', val);
}

function clickToggle(id) {
  const el = document.getElementById(id);
  const novo = el.dataset.val === '1' ? false : true;
  setToggle(id, novo);
  if (id === 'tg-pendencia') togglePendFields();
}

function togglePendFields() {
  const show = document.getElementById('tg-pendencia').dataset.val === '1';
  document.getElementById('pend-fields').style.display = show ? 'block' : 'none';
}

function salvarAtiv() {
  const obj = {
    id: editandoAtividade || (++nextId),
    titulo: document.getElementById('fa-titulo').value || 'Nova atividade',
    projeto: document.getElementById('fa-projeto').value,
    entrega: document.getElementById('fa-entrega').value,
    responsavel: document.getElementById('fa-responsavel').value,
    status: document.getElementById('fa-status').value,
    inicio: document.getElementById('fa-inicio').value,
    fim: document.getElementById('fa-fim').value,
    atrasada: document.getElementById('tg-atrasada').dataset.val === '1',
    pendencia: document.getElementById('tg-pendencia').dataset.val === '1',
    escalar: document.getElementById('tg-escalar').dataset.val === '1',
    descPendencia: document.getElementById('fa-desc-pend').value,
    impacto: document.getElementById('fa-impacto').value,
    gargalo: document.getElementById('fa-gargalo').value,
    acao: document.getElementById('fa-acao').value,
    obs: document.getElementById('fa-obs').value,
    entregas: document.getElementById('fa-entregas').value,
  };

  if (editandoAtividade) {
    const idx = atividades.findIndex(a => a.id === editandoAtividade);
    atividades[idx] = obj;
  } else {
    atividades.push(obj);
  }

  fecharModal('modal-ativ');
  renderAtividades();
  toast(editandoAtividade ? 'Atividade atualizada!' : 'Atividade cadastrada!', 'success');
}

// ALERTAS
function renderAlertas() {
  const fAtivo = document.getElementById('f-alerta-ativo').value;
  const fTipo = document.getElementById('f-alerta-tipo').value;

  let lista = alertas;
  if (fAtivo === 'sim') lista = lista.filter(a => a.ativo);
  if (fAtivo === 'nao') lista = lista.filter(a => !a.ativo);
  if (fTipo) lista = lista.filter(a => a.tipo === fTipo);

  document.getElementById('alertas-lista').innerHTML = lista.length
    ? lista.map(a => `
      <div class="alert-card">
        <div class="alert-header">
          <div class="alert-title">${a.titulo}</div>
          <span class="badge badge-danger">${a.tipo}</span>
        </div>
        <div class="alert-desc">${a.desc}</div>
        <div class="alert-footer">
          <span class="alert-project">Projeto: ${a.projeto}</span>
          <div style="display:flex;gap:8px">
            <button class="btn btn-outline btn-sm" onclick="abrirFormAlerta(${a.id})">Editar</button>
            <button class="btn btn-sm ${a.ativo ? 'btn-danger' : 'btn-approve'}" onclick="toggleAlerta(${a.id})">
              ${a.ativo ? 'Desativar' : 'Reativar'}
            </button>
          </div>
        </div>
      </div>
    `).join('')
    : '<div class="empty-state">Nenhum alerta encontrado.</div>';
}

function toggleAlerta(id) {
  const a = alertas.find(x => x.id === id);
  a.ativo = !a.ativo;
  renderAlertas();
  document.getElementById('m-alertas').textContent = alertas.filter(a => a.ativo).length;
  toast(a.ativo ? 'Alerta reativado.' : 'Alerta desativado.', 'warning');
}

function abrirFormAlerta(id = null) {
  editandoAlerta = id;
  const a = id ? alertas.find(x => x.id === id) : null;

  document.getElementById('form-alerta-titulo').textContent = id ? 'Editar alerta' : 'Novo alerta';
  document.getElementById('al-titulo').value = a ? a.titulo : '';
  document.getElementById('al-projeto').value = a ? a.projeto : '';
  document.getElementById('al-tipo').value = a ? a.tipo : '';
  document.getElementById('al-nivel').value = a ? a.nivel : 'Critico';
  document.getElementById('al-desc').value = a ? a.desc : '';

  setToggle('tg-ativo', a ? a.ativo : true);
  document.getElementById('modal-alerta').classList.add('open');
}

function salvarAlerta() {
  const obj = {
    id: editandoAlerta || (++nextId),
    titulo: document.getElementById('al-titulo').value || 'Novo alerta',
    projeto: document.getElementById('al-projeto').value,
    tipo: document.getElementById('al-tipo').value,
    nivel: document.getElementById('al-nivel').value,
    desc: document.getElementById('al-desc').value,
    ativo: document.getElementById('tg-ativo').dataset.val === '1',
  };

  if (editandoAlerta) {
    const idx = alertas.findIndex(a => a.id === editandoAlerta);
    alertas[idx] = obj;
  } else {
    alertas.push(obj);
  }

  fecharModal('modal-alerta');
  renderAlertas();
  document.getElementById('m-alertas').textContent = alertas.filter(a => a.ativo).length;
  toast(editandoAlerta ? 'Alerta atualizado!' : 'Alerta cadastrado!', 'success');
}

// DELIBERAÇÕES
function renderDelibs() {
  const fStatus = document.getElementById('f-delib-status').value;
  const fProj = document.getElementById('f-delib-proj').value;

  let lista = deliberacoes;
  if (fStatus) lista = lista.filter(d => d.status === fStatus);
  if (fProj) lista = lista.filter(d => d.projeto === fProj);

  document.getElementById('delib-lista').innerHTML = lista.length
    ? lista.map(d => `
      <div class="delib-card">
        <div class="delib-header">
          <div class="delib-desc">${d.desc}</div>
          ${statusBadge(d.status)}
        </div>
        <div class="delib-meta">
          <div class="delib-meta-item">Projeto: <span>${d.projeto}</span></div>
          <div class="delib-meta-item">Tipo: <span>${d.tipo}</span></div>
          <div class="delib-meta-item">Responsável: <span>${d.responsavel}</span></div>
          <div class="delib-meta-item">Prazo: <span>${d.prazo}</span></div>
        </div>
        ${d.obs && d.obs !== '—' ? `<div style="font-size:12px;color:#6b7280">Obs: ${d.obs}</div>` : ''}
        <div class="delib-actions">
          <button class="btn btn-approve btn-sm" onclick="decidirDelib(${d.id}, 'Aprovada')">Aprovar</button>
          <button class="btn btn-reject btn-sm" onclick="decidirDelib(${d.id}, 'Rejeitada')">Rejeitar</button>
          ${d.status !== 'Pendente' ? `<button class="btn btn-outline btn-sm" onclick="decidirDelib(${d.id}, 'Pendente')">Reabrir</button>` : ''}
        </div>
      </div>
    `).join('')
    : '<div class="empty-state">Nenhuma deliberação encontrada.</div>';

  document.getElementById('m-deliberacoes').textContent = deliberacoes.filter(d => d.status === 'Pendente').length;
}

function decidirDelib(id, status) {
  const d = deliberacoes.find(x => x.id === id);
  d.status = status;
  renderDelibs();
  const msgs = { Aprovada: 'Deliberação aprovada!', Rejeitada: 'Deliberação rejeitada.', Pendente: 'Deliberação reaberta.' };
  const tipos = { Aprovada: 'success', Rejeitada: 'danger', Pendente: 'warning' };
  toast(msgs[status], tipos[status]);
}

function salvarDelib() {
  const obj = {
    id: ++nextId,
    desc: document.getElementById('nd-desc').value || 'Nova deliberação',
    projeto: document.getElementById('nd-projeto').value,
    tipo: document.getElementById('nd-tipo').value,
    status: 'Pendente',
    responsavel: document.getElementById('nd-resp').value || '—',
    prazo: document.getElementById('nd-prazo').value || '—',
    obs: document.getElementById('nd-obs').value || '—',
  };
  deliberacoes.unshift(obj);
  fecharModal('modal-delib');
  renderDelibs();
  toast('Deliberação registrada!', 'success');
}

// MODAIS
function fecharModal(id) {
  document.getElementById(id).classList.remove('open');
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
  const hoje = new Date();
  document.getElementById('data-hoje').textContent =
    'Ciclo · ' + hoje.toLocaleDateString('pt-BR', { day:'2-digit', month:'long', year:'numeric' });
  renderProjetos();
});

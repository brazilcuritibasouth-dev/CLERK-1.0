import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  MessageSquare,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  Church,
  Users,
  BookOpen,
  CalendarCheck,
  Award,
  Send,
  Settings,
  Download,
  RefreshCw,
  Lock,
  Phone,
  CheckCheck,
  TrendingUp,
  Filter,
  Target,
  X,
  FileSpreadsheet,
  Flame,
  CalendarX,
  Edit3,
  Vote,
  Search,
  Layers
} from 'lucide-react';

// ==========================================
// ELDER CLERK — ILLUSTRATED COMIC / STREETWEAR STYLE (REFERÊNCIA IMAGE_856F90)
// Terno/blazer escuro, óculos de armação escura, camisa branca, gravata,
// plaqueta "ELDER CLERK" e corrente iced-out "BAPTIZE" • Poses dinâmicas por atividade
// ==========================================
const ELDER_CLERK_POSES = [
  { id: 'confident', label: 'Confiante', desc: 'Braços cruzados abaixo da corrente BAPTIZE' },
  { id: 'pointing', label: 'Explicando', desc: 'Dedo indicador levantado nos dados e gráficos' },
  { id: 'thinking', label: 'Analisando', desc: 'Mão no queixo • Avaliando tendências' },
  { id: 'wave', label: 'Saudação', desc: 'Aceno amigável ao Presidente' },
  { id: 'hype', label: 'Foco Baptize', desc: 'Apontando para a corrente BAPTIZE' },
];

// Coordenadas percentuais (background-position e background-size) para recortar cada pose do sheet image_8506b3.jpg
const ELDER_CLERK_SHEET_CROPS = {
  confident: { bgPos: '0% 8%', bgSize: '520% auto' },
  pointing: { bgPos: '25% 8%', bgSize: '520% auto' },
  thinking: { bgPos: '50% 8%', bgSize: '520% auto' },
  wave: { bgPos: '75% 8%', bgSize: '520% auto' },
  hype: { bgPos: '100% 8%', bgSize: '520% auto' },
};

const ELDER_CLERK_SHEET_URL = 'image_8506b3.jpg'; // Replace with a hosted https:// URL or imported asset

function ElderClerkCharacter({ pose = 'confident', className = 'w-14 h-14', showBg = true }) {
  const safePose = ELDER_CLERK_SHEET_CROPS[pose] ? pose : 'confident';
  const crop = ELDER_CLERK_SHEET_CROPS[safePose];
  const [imgLoaded, setImgLoaded] = useState(false);
  const isThinking = safePose === 'thinking';
  const isPointing = safePose === 'pointing';
  const isWave = safePose === 'wave';
  const isHype = safePose === 'hype';

  useEffect(() => {
    let active = true;
    const probe = new Image();
    probe.onload = () => active && setImgLoaded(true);
    probe.onerror = () => active && setImgLoaded(false);
    probe.src = ELDER_CLERK_SHEET_URL;
    return () => {
      active = false;
    };
  }, []);

  const badgeTone = isThinking
    ? 'bg-amber-400 text-slate-950'
    : isPointing
      ? 'bg-sky-400 text-slate-950'
      : isWave
        ? 'bg-emerald-400 text-slate-950'
        : isHype
          ? 'bg-indigo-400 text-slate-950'
          : 'bg-slate-900/90 text-sky-200';

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden select-none ${
        showBg ? 'rounded-full bg-slate-900 ring-2 ring-sky-400/80 shadow-sm' : 'rounded-xl'
      } ${className}`}
      aria-label={`Elder CLERK (${safePose})`}
    >
      {imgLoaded ? (
        <div
          role="img"
          aria-label={`Elder CLERK - ${safePose}`}
          className="w-full h-full bg-no-repeat transition-all duration-300"
          style={{
            backgroundImage: `url("${ELDER_CLERK_SHEET_URL}")`,
            backgroundPosition: crop.bgPos,
            backgroundSize: crop.bgSize,
          }}
        />
      ) : (
        <div aria-hidden="true" className="w-full h-full" />
      )}
      {showBg && (
        <span
          className={`pointer-events-none absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full ring-1 ring-slate-900 ${badgeTone}`}
        />
      )}
    </div>
  );
}

// ==========================================
// CONSTANTES, HELPERS E BASE DE DADOS (10 ZONAS, 25 DISTRITOS, 102 ÁREAS)
// ==========================================
const REFERENCE_DATE = new Date('2026-12-25T12:00:00');

const PERIOD_LABELS = {
  day: { label: 'Dia', full: 'Hoje (25/12/2026)' },
  week: { label: 'Semana', full: 'Semana Atual' },
  month: { label: 'Mês', full: 'Dezembro 2026' },
};

const METRIC_META = {
  novosPesquisadores: { label: 'Novos Pesquisadores', short: 'Novos', color: '#0f2942' },
  licoes: { label: 'Lições Ensinadas', short: 'Lições', color: '#4f46e5' },
  licoesComMembro: { label: 'Lições com Membro', short: 'C/ Membro', color: '#6366f1' },
  comDataBatismo: { label: 'Datas Batismais Marcadas', short: 'Datas', color: '#d97706' },
  naSacramental: { label: 'Visitantes na Sacramental', short: 'Sacramental', color: '#0284c7' },
  batismosMes: { label: 'Batismos Realizados', short: 'Batismos', color: '#059669' },
};

function daysBeforeRefISO(days) {
  const d = new Date(REFERENCE_DATE.getTime() - days * 86400000);
  return d.toISOString().slice(0, 10);
}

function calculateDaysSince(isoDate) {
  if (!isoDate) return 0;
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return 0;
  return Math.max(0, Math.round((REFERENCE_DATE.getTime() - parsed.getTime()) / 86400000));
}

function formatDateBR(isoDate) {
  if (!isoDate) return '—';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function formatMonthsAndDays(days) {
  const months = Math.floor(days / 30);
  const rem = days % 30;
  if (months === 0) return `${days}d`;
  if (rem === 0) return `${months}m`;
  return `${months}m ${rem}d`;
}

function formatDurationFull(days) {
  const months = Math.floor(days / 30);
  const rem = days % 30;
  if (months === 0) return `${days} dias`;
  if (rem === 0) return `${months} ${months === 1 ? 'mês' : 'meses'}`;
  return `${months} ${months === 1 ? 'mês' : 'meses'} e ${rem}d`;
}

function getDroughtTier(days) {
  if (days >= 90) {
    return {
      id: 'critical',
      label: 'Crítico (90+ dias)',
      barColor: '#e11d48',
      badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
      cardBorder: 'border-rose-300',
      softBg: 'bg-rose-50/70',
    };
  }
  if (days >= 60) {
    return {
      id: 'warning',
      label: 'Atenção (60–89 dias)',
      barColor: '#f59e0b',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
      cardBorder: 'border-amber-300',
      softBg: 'bg-amber-50/70',
    };
  }
  if (days >= 30) {
    return {
      id: 'watch',
      label: 'Observação (30–59 dias)',
      barColor: '#eab308',
      badgeBg: 'bg-yellow-100 text-yellow-900 border-yellow-300',
      cardBorder: 'border-yellow-200',
      softBg: 'bg-yellow-50/50',
    };
  }
  return {
    id: 'recent',
    label: 'Recente (< 30 dias)',
    barColor: '#059669',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    cardBorder: 'border-emerald-200',
    softBg: 'bg-emerald-50/50',
  };
}

function getBaseUnitName(areaName) {
  return areaName.replace(/\s+(B|C|D|E)$/i, '').trim();
}

function scaleVal(baseValue, period, key) {
  const v = Number(baseValue) || 0;
  if (period === 'week') return v;
  if (period === 'day') {
    if (key === 'batismosMes') return v >= 2 ? 1 : 0;
    return Math.max(0, Math.round(v / 6));
  }
  if (key === 'comDataBatismo') return v;
  return Math.round(v * 4.2);
}

function scaleGoalForPeriod(weeklyGoal, period) {
  const g = Number(weeklyGoal) || 1;
  if (period === 'day') return Math.max(1, Math.round(g / 6));
  if (period === 'month') return Math.max(1, Math.round(g * 4.2));
  return g;
}

function aggregateAreas(areas, period) {
  const visitors = [];
  let novosPesquisadores = 0;
  let referencias = 0;
  let licoes = 0;
  let licoesComMembro = 0;
  let comDataBatismo = 0;
  let novosConvites = 0;
  let batismosMes = 0;
  let naSacramental = 0;

  areas.forEach((a) => {
    novosPesquisadores += scaleVal(a.novosPesquisadores, period, 'novosPesquisadores');
    referencias += scaleVal(a.referencias, period, 'referencias');
    licoes += scaleVal(a.licoes, period, 'licoes');
    licoesComMembro += scaleVal(a.licoesComMembro, period, 'licoesComMembro');
    comDataBatismo += scaleVal(a.comDataBatismo, period, 'comDataBatismo');
    novosConvites += scaleVal(a.novosConvites, period, 'novosConvites');
    batismosMes += scaleVal(a.batismosMes, period, 'batismosMes');
    naSacramental += scaleVal(a.naSacramental, period, 'naSacramental');
    (a.visitantes1aVez || []).forEach((v) => visitors.push(v));
  });

  return {
    novosPesquisadores,
    referencias,
    licoes,
    licoesComMembro,
    comDataBatismo,
    novosConvites,
    batismosMes,
    naSacramental,
    visitantes1aVezCount: visitors.length,
  };
}

function buildCuritibaSulDataset() {
  const zonesList = [
    { id: 'z-jardim-do-sol', name: 'Zona Jardim do Sol', shortName: 'Jardim do Sol', leaders: 'Élder Souza & Élder Lima', goalBaptisms: 12 },
    { id: 'z-luz', name: 'Zona Luz', shortName: 'Luz', leaders: 'Élder Rocha & Élder Alves', goalBaptisms: 14 },
    { id: 'z-novo-mundo', name: 'Zona Novo Mundo', shortName: 'Novo Mundo', leaders: 'Élder Mendes & Élder Costa', goalBaptisms: 10 },
    { id: 'z-portao', name: 'Zona Portão', shortName: 'Portão', leaders: 'Élder Ribeiro & Élder Reis', goalBaptisms: 15 },
    { id: 'z-boqueirao', name: 'Zona Boqueirão', shortName: 'Boqueirão', leaders: 'Élder Prado & Élder Nunes', goalBaptisms: 11 },
    { id: 'z-sao-jose', name: 'Zona São José', shortName: 'São José', leaders: 'Élder Freitas & Élder Gomes', goalBaptisms: 9 },
    { id: 'z-ipe', name: 'Zona Ipê', shortName: 'Ipê', leaders: 'Élder Martins & Élder Dias', goalBaptisms: 9 },
    { id: 'z-paranagua', name: 'Zona Paranaguá', shortName: 'Paranaguá', leaders: 'Élder Castro & Élder Melo', goalBaptisms: 11 },
    { id: 'z-guarapuava', name: 'Zona Guarapuava', shortName: 'Guarapuava', leaders: 'Élder Barros & Élder Cruz', goalBaptisms: 9 },
    { id: 'z-uniao', name: 'Zona União', shortName: 'União', leaders: 'Élder Ramos & Élder Pires', goalBaptisms: 7 },
  ];

  const blueprint = [
    {
      zoneId: 'z-jardim-do-sol',
      districts: [
        { id: 'd-bairro-novo', name: 'Distrito Bairro Novo', shortName: 'Bairro Novo', leader: 'Élder Borges', areas: [
          ['Parigot de Souza', 'Élderes', 'Borges & Pinto'],
          ['Parigot de Souza B', 'Élderes', 'Larson & Silva'],
          ['Parigot de Souza C', 'Sisters', 'Valente & Souza'],
          ['Bairro Novo', 'Élderes', 'Mota & Rocha'],
          ['Osmar', 'Élderes', 'Frost & Reis'],
          ['Jd. do Sul', 'Élderes', 'Alves & Castro'],
          ['Jd. do Sul B', 'Sisters', 'Carneiro & Goulart'],
        ]},
        { id: 'd-pioneiros', name: 'Distrito Pioneiros', shortName: 'Pioneiros', leader: 'Élder Brian', areas: [
          ['Pioneiros', 'Élderes', 'Brian & Franco'],
          ['Quitandinha', 'Élderes', 'Zuliani & Dias'],
        ]},
        { id: 'd-fazenda-rio-grande', name: 'Distrito Fazenda Rio Grande', shortName: 'Faz. Rio Grande', leader: 'Élder Gomez', areas: [
          ['Rio Iguaçu', 'Élderes', 'Gomez & Camargo'],
          ['Fazenda Rio Grande', 'Sisters', 'Abreu & Barros'],
          ['Fazenda Rio Grande B', 'Élderes', 'Ribeiro & Wright'],
        ]},
      ],
    },
    {
      zoneId: 'z-luz',
      districts: [
        { id: 'd-luz', name: 'Distrito Luz', shortName: 'Luz', leader: 'Élder Tullo', areas: [
          ['Luz', 'Élderes', 'Tullo & Iarob'],
          ['Luz B', 'Élderes', 'Faria & Melo'],
          ['Luz C', 'Sisters', 'Harris & Almeida'],
          ['Pinheirinho', 'Élderes', 'Santos & Neto'],
        ]},
        { id: 'd-estacao', name: 'Distrito Estação', shortName: 'Estação', leader: 'Élder Willian', areas: [
          ['Campina da Barra', 'Élderes', 'Willian & Flores'],
          ['Estação', 'Sisters', 'Ferreira & Barth'],
          ['Estação B', 'Élderes', 'Sá & Vieira'],
        ]},
        { id: 'd-lapa', name: 'Distrito Lapa', shortName: 'Lapa', leader: 'Élder Silva', areas: [
          ['Lapa', 'Élderes', 'Silva & Queiroz'],
        ]},
        { id: 'd-tatuquara', name: 'Distrito Tatuquara', shortName: 'Tatuquara', leader: 'Élder Reis', areas: [
          ['Jardim da Ordem', 'Élderes', 'Reis & Dean'],
          ['Tatuquara', 'Élderes', 'Rangel & Mello'],
          ['Rio Bonito', 'Élderes', 'Johns & Werner'],
        ]},
      ],
    },
    {
      zoneId: 'z-novo-mundo',
      districts: [
        { id: 'd-itatiaia', name: 'Distrito Itatiaia', shortName: 'Itatiaia', leader: 'Élder Silvestre', areas: [
          ['Itatiaia', 'Élderes', 'Silvestre & Moraes'],
          ['Itatiaia B', 'Sisters', 'Farias & Farias'],
          ['Parque dos Três', 'Élderes', 'Escobar & Hugo'],
          ['Caiuá', 'Sisters', 'Hably & Cardozo'],
        ]},
        { id: 'd-fazendinha', name: 'Distrito Fazendinha', shortName: 'Fazendinha', leader: 'Élder Soares', areas: [
          ['Fazendinha', 'Élderes', 'Soares & Maciel'],
          ['Fazendinha B', 'Sisters', 'Werner & Hall'],
          ['Vila Aurora', 'Élderes', 'Stout & Kubiak'],
          ['Novo Mundo', 'Sisters', 'Vieira & Lindz'],
          ['Novo Mundo B', 'Élderes', 'Sampaio & Lopes'],
        ]},
      ],
    },
    {
      zoneId: 'z-portao',
      districts: [
        { id: 'd-itacolomi', name: 'Distrito Itacolomi', shortName: 'Itacolomi', leader: 'Élder Talbot', areas: [
          ['Itacolomi', 'Élderes', 'Talbot & Wilson'],
          ['Itacolomi B', 'Sisters', 'Cohn & McLain'],
          ['Itacolomi C', 'Élderes', 'Ruggiero & Hansen'],
          ['Itacolomi D', 'Élderes', 'Sato & Duarte'],
          ['Itacolomi E', 'Sisters', 'Ferraz & Hofmann'],
        ]},
        { id: 'd-campo-belo', name: 'Distrito Campo Belo', shortName: 'Campo Belo', leader: 'Élder Rocha', areas: [
          ['Campo Belo', 'Élderes', 'Rocha & Paula'],
          ['Campo Belo B', 'Élderes', 'Rufino & Teurlen'],
          ['Gralha Azul', 'Sisters', 'Malha & Tubin'],
          ['Gralha Azul B', 'Élderes', 'Thomas & Costa'],
          ['Portão', 'Élderes', 'Logan & Snyder'],
        ]},
        { id: 'd-agua-verde', name: 'Distrito Água Verde', shortName: 'Água Verde', leader: 'Élder Barros', areas: [
          ['Água Verde', 'Élderes', 'Barros & Duarte'],
          ['Água Verde B', 'Sisters', 'Martins & Johns'],
          ['Água Verde C', 'Élderes', 'Ribeiro & Camara'],
          ['LIBRAS', 'Élderes', 'Lima & Silva'],
        ]},
        { id: 'd-vila-izabel', name: 'Distrito Vila Izabel', shortName: 'Vila Izabel', leader: 'Élder Mendes', areas: [
          ['Vila Izabel', 'Élderes', 'Mendes & Chinel'],
          ['Vila Izabel B', 'Sisters', 'Santi & Franco'],
          ['Vila Izabel C', 'Élderes', 'Demori & Maciel'],
        ]},
      ],
    },
    {
      zoneId: 'z-boqueirao',
      districts: [
        { id: 'd-acordes', name: 'Distrito Acordes', shortName: 'Acordes', leader: 'Élder Acordes', areas: [
          ['Acordes', 'Élderes', 'Diniz & Mendes'],
          ['Acordes B', 'Sisters', 'Ferraz & Haidt'],
          ['Xaxim', 'Élderes', 'Yermani & Pinheiro'],
        ]},
        { id: 'd-derosso', name: 'Distrito Derosso', shortName: 'Derosso', leader: 'Élder Derosso', areas: [
          ['Derosso', 'Élderes', 'Pinto & Jimenez'],
          ['Derosso B', 'Sisters', 'Nunes & Jacob'],
        ]},
        { id: 'd-carmo', name: 'Distrito Carmo', shortName: 'Carmo', leader: 'Élder Carmo', areas: [
          ['Carmo', 'Élderes', 'Carmo & João'],
          ['Alto XV', 'Sisters', 'Mota & Ramires'],
          ['Alto XV B', 'Élderes', 'Souza & Alves'],
        ]},
      ],
    },
    {
      zoneId: 'z-sao-jose',
      districts: [
        { id: 'd-colonia-rio-grande', name: 'Distrito Colônia Rio Grande', shortName: 'Colônia Rio Grande', leader: 'Élder Soares', areas: [
          ['Colônia Rio Grande', 'Élderes', 'Soares & Lima'],
          ['Colônia Rio Grande B', 'Sisters', 'Caleffi & Ruiz'],
          ['São José', 'Élderes', 'West & Vich'],
          ['São José B', 'Sisters', 'Mota & Block'],
          ['São José C', 'Élderes', 'Alves & Moro'],
        ]},
        { id: 'd-bom-pastor', name: 'Distrito Bom Pastor', shortName: 'Bom Pastor', leader: 'Élder Palmer', areas: [
          ['Bom Pastor', 'Élderes', 'Palmer & Oliveira'],
          ['São Marcos', 'Élderes', 'Estevão & Tezuz'],
          ['Parque Iguaçu', 'Sisters', 'Paz & Jones'],
        ]},
      ],
    },
    {
      zoneId: 'z-ipe',
      districts: [
        { id: 'd-jardim-ipe', name: 'Distrito Jardim Ipê', shortName: 'Jardim Ipê', leader: 'Élder Afonso', areas: [
          ['Jardim Ipê', 'Élderes', 'Afonso & Strong'],
          ['Guatupê', 'Sisters', 'Moreira & Cazar'],
          ['Pinheiros', 'Élderes', 'Ribeiro & Pereira'],
          ['Pinheiros B', 'Sisters', 'Assis & Lefrand'],
        ]},
        { id: 'd-afonso-pena', name: 'Distrito Afonso Pena', shortName: 'Afonso Pena', leader: 'Élder Pires', areas: [
          ['Afonso Pena', 'Élderes', 'Pires & Ferreira'],
          ['Parque da Fonte', 'Élderes', 'Reyes & Roland'],
          ['Parque da Fonte B', 'Sisters', 'Lemos & Falcone'],
        ]},
      ],
    },
    {
      zoneId: 'z-paranagua',
      districts: [
        { id: 'd-guarani', name: 'Distrito Guarani', shortName: 'Guarani', leader: 'Élder Miller', areas: [
          ['Guarani', 'Élderes', 'Miller & Todd'],
          ['Guarani B', 'Sisters', 'Maia & Gadelha'],
          ['Estrela', 'Élderes', 'Santos & Dennis'],
          ['Estrela B', 'Sisters', 'Rotta & Bauer'],
          ['Serrinha', 'Élderes', 'Pereira & Roth'],
          ['Serrinha B', 'Sisters', 'Melo & Cassis'],
        ]},
        { id: 'd-matinhos', name: 'Distrito Matinhos', shortName: 'Matinhos', leader: 'Élder Decker', areas: [
          ['Matinhos', 'Élderes', 'Decker & Foster'],
          ['Matinhos B', 'Sisters', 'Souto & Soares'],
          ['Ipanema', 'Élderes', 'Vitor & Rucinski'],
        ]},
      ],
    },
    {
      zoneId: 'z-guarapuava',
      districts: [
        { id: 'd-guarapuava', name: 'Distrito Guarapuava', shortName: 'Guarapuava', leader: 'Élder Janho', areas: [
          ['Guarapuava', 'Élderes', 'Janho & Ortiz'],
          ['Guarapuava B', 'Sisters', 'Martins & Viana'],
          ['Vila Bela', 'Élderes', 'Silva & Borges'],
          ['Vila Bela B', 'Sisters', 'Soares & Kruger'],
          ['Bonsucesso', 'Élderes', 'Paiva & Silva'],
          ['Bonsucesso B', 'Sisters', 'Mori & Tavares'],
        ]},
        { id: 'd-irati', name: 'Distrito Irati', shortName: 'Irati', leader: 'Élder Jans', areas: [
          ['Irati', 'Élderes', 'Jans & Decker'],
          ['Irati B', 'Sisters', 'Santos & Pereira'],
          ['Irati C', 'Élderes', 'Myers & Maes'],
          ['Prudentópolis', 'Élderes', 'Eugene & Barros'],
        ]},
      ],
    },
    {
      zoneId: 'z-uniao',
      districts: [
        { id: 'd-canoinhas', name: 'Distrito Canoinhas', shortName: 'Canoinhas', leader: 'Élder Duarte', areas: [
          ['Canoinhas', 'Élderes', 'Duarte & Reis'],
          ['Canoinhas B', 'Sisters', 'Thom & Knowles'],
        ]},
        { id: 'd-uniao-da-vitoria', name: 'Distrito União da Vitória', shortName: 'União da Vitória', leader: 'Élder Cid', areas: [
          ['União da Vitória', 'Élderes', 'Cid & Souza'],
          ['União da Vitória B', 'Sisters', 'Cabo & Cruz'],
        ]},
      ],
    },
  ];

  const sampleVisitors = [
    'Ana Paula', 'Lucas Silva', 'Mariana Costa', 'Rafael Souza', 'Camila Rocha',
    'Bruno Alves', 'Juliana Reis', 'Diego Mendes', 'Larissa Dias', 'Felipe Lima',
    'Beatriz Melo', 'Thiago Nunes', 'Patrícia Cruz', 'Gabriel Pires', 'Fernanda Ramos',
  ];

  const districtsList = [];
  const areasList = [];
  let areaCounter = 1;

  blueprint.forEach((zBlock) => {
    zBlock.districts.forEach((dBlock) => {
      districtsList.push({
        id: dBlock.id,
        zoneId: zBlock.zoneId,
        name: dBlock.name,
        shortName: dBlock.shortName,
        leader: dBlock.leader,
      });

      dBlock.areas.forEach(([areaName, compType, dupla], idx) => {
        const seed = (areaCounter * 17 + idx * 7) % 100;
        let daysAgo = 14;
        if (seed < 14) daysAgo = 104 + (seed % 28);
        else if (seed < 32) daysAgo = 64 + (seed % 24);
        else if (seed < 62) daysAgo = 33 + (seed % 25);
        else daysAgo = 7 + (seed % 20);

        const comDataBatismo = daysAgo >= 90 && seed % 3 === 0 ? 0 : (seed % 4) + (daysAgo < 30 ? 2 : 0);
        const batismosMes = daysAgo < 30 ? ((seed % 2) + 1) : (seed % 9 === 0 ? 1 : 0);
        const visitorCount = seed % 5 === 0 ? 2 : seed % 2 === 0 ? 1 : 0;
        const visitantes1aVez = Array.from({ length: visitorCount }, (_, vIdx) =>
          sampleVisitors[(areaCounter + vIdx * 3) % sampleVisitors.length]
        );

        areasList.push({
          id: `area-${areaCounter}`,
          zoneId: zBlock.zoneId,
          districtId: dBlock.id,
          area: areaName,
          baseUnit: getBaseUnitName(areaName),
          compType,
          dupla,
          role: compType === 'Élderes' ? 'Líder de Área / Dupla' : 'Sisters da Área',
          telefone: `+55 41 998${String(100000 + areaCounter * 731).slice(0, 6)}`,
          ultimoBatismo: daysBeforeRefISO(daysAgo),
          novosPesquisadores: 3 + (seed % 7),
          referencias: 2 + ((seed + 3) % 5),
          licoes: 10 + (seed % 14),
          licoesComMembro: 4 + (seed % 7),
          comDataBatismo,
          novosConvites: 2 + (seed % 5),
          batismosMes,
          naSacramental: 3 + (seed % 8),
          visitantes1aVez,
        });
        areaCounter += 1;
      });
    });
  });

  return { zonesList, districtsList, areasList };
}

const INITIAL_DATASET = buildCuritibaSulDataset();

// ==========================================
// APLICATIVO PRINCIPAL — PAINEL DA MISSÃO CURITIBA SUL
// ==========================================
export default function App() {
  // 4 Abas Principais: 'overview' | 'drought' | 'charts' | 'whatsapp'
  const [activeTab, setActiveTab] = useState('overview');
  const [period, setPeriod] = useState('week'); // 'day' | 'week' | 'month'
  const [elderClerkOpen, setElderClerkOpen] = useState(false);
  const [elderClerkCorner, setElderClerkCorner] = useState('right'); // 'right' | 'left'
  const [elderClerkPoseOverride, setElderClerkPoseOverride] = useState(null); // null = automático por contexto

  // Estado Hierárquico (10 Zonas, 25 Distritos, 102 Áreas)
  const [zones, setZones] = useState(() => INITIAL_DATASET.zonesList);
  const [districts, setDistricts] = useState(() => INITIAL_DATASET.districtsList);
  const [rawAreas, setRawAreas] = useState(() => INITIAL_DATASET.areasList);

  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [selectedDistrictId, setSelectedDistrictId] = useState(null);
  const [selectedAreaId, setSelectedAreaId] = useState(null);

  // Busca Instantânea e Feedback
  const [quickSearch, setQuickSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [expandedAlert, setExpandedAlert] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Rastreador "Sem Batismo"
  const [droughtViewMode, setDroughtViewMode] = useState('area'); // 'area' | 'unit'
  const [droughtThreshold, setDroughtThreshold] = useState('all'); // 'all' | '30' | '60' | '90'
  const [droughtZoneFilter, setDroughtZoneFilter] = useState('all');
  const [droughtOnlyZeroDates, setDroughtOnlyZeroDates] = useState(false);
  const [droughtSearch, setDroughtSearch] = useState('');

  // Gráficos
  const [chartType, setChartType] = useState('compare'); // 'compare' | 'trend' | 'funnel' | 'drought_rank' | 'goals'
  const [chartMetric, setChartMetric] = useState('batismosMes');

  // Google Sheets & Modal de Zonas
  const [sheetModalOpen, setSheetModalOpen] = useState(false);
  const [sheetModalTab, setSheetModalTab] = useState('sheets'); // 'sheets' | 'zones'
  const [sheetUrl, setSheetUrl] = useState('');
  const [sheetStatus, setSheetStatus] = useState({
    sourceName: 'Google Sheets • Sec Tecnologia',
    lastSync: '17:45',
    syncing: false,
    error: null,
  });

  // Central WhatsApp (Conta Própria da Missão)
  const [waAccountName, setWaAccountName] = useState('Central PME Missão');
  const [waAccountPhone, setWaAccountPhone] = useState('+55 41 99900-0102');
  const [waAccountModalOpen, setWaAccountModalOpen] = useState(false);
  const [waMode, setWaMode] = useState('drought_support'); // 'drought_support' | 'daily_summaries' | 'extra_polls'
  const [waSelectedDroughtAreaId, setWaSelectedDroughtAreaId] = useState(() => INITIAL_DATASET.areasList[0]?.id || 'area-1');
  const [waDroughtTargetRole, setWaDroughtTargetRole] = useState('dupla'); // 'dupla' | 'zl'
  const [waSummaryAudience, setWaSummaryAudience] = useState('aps'); // 'aps' | 'zl'
  const [waSummaryZoneId, setWaSummaryZoneId] = useState(() => INITIAL_DATASET.zonesList[0]?.id || 'z-jardim-do-sol');
  const [waMessageOverride, setWaMessageOverride] = useState('');
  const [waPollQuestion, setWaPollQuestion] = useState('Quantos amigos da sua área têm data batismal confirmada para este mês?');
  const [waPollOptions, setWaPollOptions] = useState(['0 amigos', '1 a 2 amigos', '3 a 5 amigos', '6+ amigos']);
  const [waPollsHistory, setWaPollsHistory] = useState([]);
  const [waDispatchLog, setWaDispatchLog] = useState([
    {
      id: 'log-init-1',
      time: '07:30',
      recipient: 'Assistentes do Presidente (APs)',
      zoneBadge: 'Todas as 10 Zonas',
      preview: 'Resumo diário automático da Missão Brasil Curitiba Sul enviado via Central PME Missão.',
      status: 'Entregue ✓✓',
    },
  ]);

  // Assistente IA Elder CLERK (Somente Leitura)
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: 'Olá Presidente! Eu sou o Elder CLERK (modo somente leitura). Posso consultar os indicadores de Dia, Semana e Mês das 10 zonas, 25 distritos e 102 áreas da Missão Brasil Curitiba Sul.',
    },
  ]);
  const chatEndRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Áreas enriquecidas com Zona, Distrito, dias sem batismo e faixa de seca
  const enrichedAreas = useMemo(() => {
    const zoneMap = new Map(zones.map((z) => [z.id, z]));
    const distMap = new Map(districts.map((d) => [d.id, d]));

    return rawAreas.map((ar) => {
      const z = zoneMap.get(ar.zoneId);
      const d = distMap.get(ar.districtId);
      const diasSemBatismo = calculateDaysSince(ar.ultimoBatismo);
      const tier = getDroughtTier(diasSemBatismo);
      return {
        ...ar,
        zona: z?.name || 'Zona',
        zonaCurta: z?.shortName || 'Zona',
        zoneLeaders: z?.leaders || 'Líderes de Zona',
        distrito: d?.name || 'Distrito',
        distritoCurto: d?.shortName || 'Distrito',
        diasSemBatismo,
        ultimoBatismoBR: formatDateBR(ar.ultimoBatismo),
        mesesEDiasTexto: formatMonthsAndDays(diasSemBatismo),
        duracaoCompleta: formatDurationFull(diasSemBatismo),
        tier,
        criticaSemData: diasSemBatismo >= 60 && ar.comDataBatismo === 0,
      };
    });
  }, [rawAreas, zones, districts]);

  // Agrupamento por Ala/Unidade (ex: Parigot de Souza, Luz) para o rastreador Sem Batismo
  const groupedUnitsDrought = useMemo(() => {
    const map = new Map();

    enrichedAreas.forEach((ar) => {
      const key = `${ar.zoneId}::${ar.baseUnit.toLowerCase()}`;
      if (!map.has(key)) {
        map.set(key, {
          unitKey: key,
          unitName: ar.baseUnit,
          zoneId: ar.zoneId,
          zona: ar.zona,
          distrito: ar.distrito,
          areas: [ar],
        });
      } else {
        map.get(key).areas.push(ar);
      }
    });

    return Array.from(map.values()).map((u) => {
      // O batismo mais recente da unidade é o menor diasSemBatismo entre as duplas que cobrem aquela ala/unidade
      const sortedByRecent = [...u.areas].sort((a, b) => a.diasSemBatismo - b.diasSemBatismo);
      const mostRecentArea = sortedByRecent[0];
      const diasSemBatismo = mostRecentArea.diasSemBatismo;
      const tier = getDroughtTier(diasSemBatismo);
      const totalDatas = u.areas.reduce((s, a) => s + a.comDataBatismo, 0);
      const totalLicoes = u.areas.reduce((s, a) => s + a.licoes, 0);
      const totalSacramental = u.areas.reduce((s, a) => s + a.naSacramental, 0);

      return {
        ...u,
        primaryAreaId: mostRecentArea.id,
        diasSemBatismo,
        ultimoBatismoBR: mostRecentArea.ultimoBatismoBR,
        mesesEDiasTexto: formatMonthsAndDays(diasSemBatismo),
        tier,
        comDataBatismo: totalDatas,
        licoes: totalLicoes,
        naSacramental: totalSacramental,
        criticaSemData: diasSemBatismo >= 60 && totalDatas === 0,
      };
    });
  }, [enrichedAreas]);

  // Busca Instantânea (Áreas, Distritos e Zonas)
  const quickSearchResults = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (!q) return { zones: [], districts: [], areas: [] };

    const matchedZones = zones.filter((z) => z.name.toLowerCase().includes(q)).slice(0, 3);
    const matchedDistricts = districts
      .filter((d) => d.name.toLowerCase().includes(q))
      .map((d) => ({
        ...d,
        zoneName: zones.find((z) => z.id === d.zoneId)?.name || '',
      }))
      .slice(0, 5);
    const matchedAreas = enrichedAreas
      .filter(
        (a) =>
          a.area.toLowerCase().includes(q) ||
          a.dupla.toLowerCase().includes(q) ||
          a.distrito.toLowerCase().includes(q) ||
          a.zona.toLowerCase().includes(q)
      )
      .slice(0, 10);

    return { zones: matchedZones, districts: matchedDistricts, areas: matchedAreas };
  }, [quickSearch, zones, districts, enrichedAreas]);

  // Escopo Hierárquico Atual
  const currentZone = useMemo(() => zones.find((z) => z.id === selectedZoneId) || null, [zones, selectedZoneId]);
  const currentDistrict = useMemo(
    () => districts.find((d) => d.id === selectedDistrictId) || null,
    [districts, selectedDistrictId]
  );
  const currentArea = useMemo(
    () => enrichedAreas.find((a) => a.id === selectedAreaId) || null,
    [enrichedAreas, selectedAreaId]
  );

  const currentLevel = useMemo(() => {
    if (selectedAreaId) return 'area';
    if (selectedDistrictId) return 'district';
    if (selectedZoneId) return 'zone';
    return 'mission';
  }, [selectedZoneId, selectedDistrictId, selectedAreaId]);

  const scopedAreas = useMemo(() => {
    if (selectedAreaId) return enrichedAreas.filter((a) => a.id === selectedAreaId);
    if (selectedDistrictId) return enrichedAreas.filter((a) => a.districtId === selectedDistrictId);
    if (selectedZoneId) return enrichedAreas.filter((a) => a.zoneId === selectedZoneId);
    return enrichedAreas;
  }, [enrichedAreas, selectedZoneId, selectedDistrictId, selectedAreaId]);

  const scopedMetrics = useMemo(() => aggregateAreas(scopedAreas, period), [scopedAreas, period]);

  const firstTimeVisitorsList = useMemo(() => {
    const list = [];
    scopedAreas.forEach((a) => {
      (a.visitantes1aVez || []).forEach((v) => {
        list.push({
          visitor: v,
          area: a.area,
          dupla: a.dupla,
          compType: a.compType,
          zona: a.zona,
          zoneId: a.zoneId,
          areaId: a.id,
        });
      });
    });
    return list;
  }, [scopedAreas]);

  // Estatísticas de Seca Batismal no Escopo Atual e na Missão Inteira
  const scopedDroughtSorted = useMemo(
    () => [...scopedAreas].sort((a, b) => b.diasSemBatismo - a.diasSemBatismo),
    [scopedAreas]
  );
  const scopedDrought60Count = useMemo(
    () => scopedAreas.filter((a) => a.diasSemBatismo >= 60).length,
    [scopedAreas]
  );
  const scopedDrought90Count = useMemo(
    () => scopedAreas.filter((a) => a.diasSemBatismo >= 90).length,
    [scopedAreas]
  );

  const missionDroughtStats = useMemo(() => {
    const c90 = enrichedAreas.filter((a) => a.diasSemBatismo >= 90).length;
    const c60_89 = enrichedAreas.filter((a) => a.diasSemBatismo >= 60 && a.diasSemBatismo < 90).length;
    const c30_59 = enrichedAreas.filter((a) => a.diasSemBatismo >= 30 && a.diasSemBatismo < 60).length;
    const cRecent = enrichedAreas.filter((a) => a.diasSemBatismo < 30).length;
    const criticalZeroDates = enrichedAreas.filter((a) => a.diasSemBatismo >= 60 && a.comDataBatismo === 0).length;
    return {
      c90,
      c60_89,
      c30_59,
      cRecent,
      total60Plus: c90 + c60_89,
      criticalZeroDates,
    };
  }, [enrichedAreas]);

  // Lista Filtrada na Aba "Sem Batismo" (suporta Por Área/Dupla [102] ou Agrupado por Unidade/Ala)
  const filteredDroughtItems = useMemo(() => {
    const source = droughtViewMode === 'unit' ? groupedUnitsDrought : enrichedAreas;
    const q = droughtSearch.trim().toLowerCase();

    return source
      .filter((item) => {
        if (droughtZoneFilter !== 'all' && item.zoneId !== droughtZoneFilter) return false;
        if (droughtThreshold === '30' && item.diasSemBatismo < 30) return false;
        if (droughtThreshold === '60' && item.diasSemBatismo < 60) return false;
        if (droughtThreshold === '90' && item.diasSemBatismo < 90) return false;
        if (droughtOnlyZeroDates && item.comDataBatismo > 0) return false;
        if (q) {
          const nameStr = droughtViewMode === 'unit'
            ? `${item.unitName} ${item.zona} ${item.distrito}`
            : `${item.area} ${item.dupla} ${item.zona} ${item.distrito}`;
          if (!nameStr.toLowerCase().includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.diasSemBatismo - a.diasSemBatismo);
  }, [
    droughtViewMode,
    groupedUnitsDrought,
    enrichedAreas,
    droughtZoneFilter,
    droughtThreshold,
    droughtOnlyZeroDates,
    droughtSearch,
  ]);

  // ==========================================
  // NAVEGAÇÃO HIERÁRQUICA
  // ==========================================
  const selectMissionLevel = () => {
    setSelectedZoneId(null);
    setSelectedDistrictId(null);
    setSelectedAreaId(null);
  };

  const selectZoneLevel = (zoneId) => {
    setSelectedZoneId(zoneId);
    setSelectedDistrictId(null);
    setSelectedAreaId(null);
  };

  const selectDistrictLevel = (districtId) => {
    const dist = districts.find((d) => d.id === districtId);
    if (dist) setSelectedZoneId(dist.zoneId);
    setSelectedDistrictId(districtId);
    setSelectedAreaId(null);
  };

  const selectAreaLevel = (areaId) => {
    const ar = enrichedAreas.find((a) => a.id === areaId);
    if (ar) {
      setSelectedZoneId(ar.zoneId);
      setSelectedDistrictId(ar.districtId);
      setSelectedAreaId(ar.id);
      setActiveTab('overview');
    }
  };

  const goUpOneLevel = () => {
    if (selectedAreaId) setSelectedAreaId(null);
    else if (selectedDistrictId) setSelectedDistrictId(null);
    else if (selectedZoneId) setSelectedZoneId(null);
  };

  const openWhatsAppSupportForArea = (areaId, targetRole = 'dupla') => {
    setWaMode('drought_support');
    setWaSelectedDroughtAreaId(areaId);
    setWaDroughtTargetRole(targetRole);
    setWaMessageOverride('');
    setActiveTab('whatsapp');
  };

  // ==========================================
  // GOOGLE SHEETS CSV COM AS 102 ÁREAS REAIS & EDIÇÃO DE ZONAS
  // ==========================================
  const handleRenameZone = (zoneId, newName) => {
    setZones((prev) =>
      prev.map((z) =>
        z.id === zoneId
          ? { ...z, name: newName, shortName: newName.replace(/^Zona\s+/i, '').trim() || newName }
          : z
      )
    );
  };

  const handleRenameZoneLeaders = (zoneId, newLeaders) => {
    setZones((prev) => prev.map((z) => (z.id === zoneId ? { ...z, leaders: newLeaders } : z)));
  };

  const handleDownloadCsvTemplate102 = () => {
    const headers =
      'area_id,area_nome,tipo_dupla,missionarios,zona_nome,distrito_nome,ultimo_batismo_data,novos_pesq_dia,novos_pesq_semana,novos_pesq_mes,referencias_semana,licoes_dia,licoes_semana,licoes_mes,licoes_com_membro_semana,datas_batismais,convidados_igreja_semana,batismos_dia,batismos_semana,batismos_mes,visitantes_sacramental_semana,visitantes_1a_vez\n';
    const rows = enrichedAreas
      .map((a) =>
        [
          a.id,
          `"${a.area}"`,
          `"${a.compType}"`,
          `"${a.dupla}"`,
          `"${a.zona}"`,
          `"${a.distrito}"`,
          a.ultimoBatismo,
          scaleVal(a.novosPesquisadores, 'day', 'novosPesquisadores'),
          a.novosPesquisadores,
          scaleVal(a.novosPesquisadores, 'month', 'novosPesquisadores'),
          a.referencias,
          scaleVal(a.licoes, 'day', 'licoes'),
          a.licoes,
          scaleVal(a.licoes, 'month', 'licoes'),
          a.licoesComMembro,
          a.comDataBatismo,
          a.novosConvites,
          scaleVal(a.batismosMes, 'day', 'batismosMes'),
          a.batismosMes,
          scaleVal(a.batismosMes, 'month', 'batismosMes'),
          a.naSacramental,
          `"${(a.visitantes1aVez || []).join('; ')}"`,
        ].join(',')
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pme_curitiba_sul_102_areas_dia_semana_mes.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Planilha Modelo (Dia, Semana e Mês) com as 102 Áreas baixada!');
  };

  const handleSyncGoogleSheets = async () => {
    if (!sheetUrl.trim()) {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      setSheetStatus({
        sourceName: 'Google Sheets • Sec Tecnologia',
        lastSync: timeStr,
        syncing: false,
        error: null,
      });
      setSheetModalOpen(false);
      showToast('Todas as 102 áreas da Missão Curitiba Sul sincronizadas!');
      return;
    }

    setSheetStatus((prev) => ({ ...prev, syncing: true, error: null }));
    try {
      const res = await fetch(sheetUrl.trim());
      if (!res.ok) throw new Error('Não foi possível acessar o link CSV publicado.');
      const text = await res.text();
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      if (lines.length < 2) throw new Error('O CSV publicado está vazio.');

      const zMap = new Map();
      const newZones = [];
      const dMap = new Map();
      const newDistricts = [];
      const importedAreas = [];

      for (let i = 1; i < lines.length; i++) {
        // Parse CSV respeitando aspas
        const cols = (lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || lines[i].split(',')).map((c) =>
          c.replace(/^"|"$/g, '').trim()
        );
        if (cols.length >= 15) {
          const isExtended23Cols = cols.length >= 22;
          const areaName = cols[1] || `Área ${i}`;
          const compType = cols[2] || 'Élderes';
          const dupla = cols[3] || 'Missionários';
          const zName = cols[4] || 'Zona Portão';
          const dName = cols[5] || 'Distrito Portão';

          let zObj = zMap.get(zName.toLowerCase());
          if (!zObj) {
            zObj = {
              id: `z-csv-${newZones.length + 1}`,
              name: zName,
              shortName: zName.replace(/^Zona\s+/i, ''),
              leaders: dupla,
              goalBaptisms: 14,
            };
            zMap.set(zName.toLowerCase(), zObj);
            newZones.push(zObj);
          }

          const dKey = `${zObj.id}::${dName.toLowerCase()}`;
          let dObj = dMap.get(dKey);
          if (!dObj) {
            dObj = {
              id: `d-csv-${newDistricts.length + 1}`,
              zoneId: zObj.id,
              name: dName,
              shortName: dName.replace(/^Distrito\s+/i, ''),
              leader: dupla.split('&')[0].trim(),
            };
            dMap.set(dKey, dObj);
            newDistricts.push(dObj);
          }

          importedAreas.push({
            id: cols[0] || `area-csv-${i}`,
            zoneId: zObj.id,
            districtId: dObj.id,
            area: areaName,
            baseUnit: getBaseUnitName(areaName),
            compType,
            dupla,
            role: compType,
            telefone: '+55 41 99840-0000',
            ultimoBatismo: cols[6] || daysBeforeRefISO(30),
            novosPesquisadores: Number(isExtended23Cols ? cols[8] : cols[7]) || 0,
            referencias: Number(isExtended23Cols ? cols[10] : cols[8]) || 0,
            licoes: Number(isExtended23Cols ? cols[12] : cols[9]) || 0,
            licoesComMembro: Number(isExtended23Cols ? cols[14] : cols[10]) || 0,
            comDataBatismo: Number(isExtended23Cols ? cols[15] : cols[11]) || 0,
            novosConvites: Number(isExtended23Cols ? cols[16] : cols[12]) || 0,
            batismosMes: Number(isExtended23Cols ? cols[18] : cols[13]) || 0,
            naSacramental: Number(isExtended23Cols ? cols[20] : cols[14]) || 0,
            visitantes1aVez: (isExtended23Cols ? cols[21] : cols[15])
              ? (isExtended23Cols ? cols[21] : cols[15]).split(';').map((s) => s.trim()).filter(Boolean)
              : [],
          });
        }
      }

      if (importedAreas.length === 0) {
        throw new Error('Formato CSV inválido. Use a Planilha Modelo das 102 Áreas.');
      }

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      setZones(newZones);
      setDistricts(newDistricts);
      setRawAreas(importedAreas);
      selectMissionLevel();
      setSheetStatus({
        sourceName: `Google Sheets (${importedAreas.length} áreas)`,
        lastSync: timeStr,
        syncing: false,
        error: null,
      });
      setSheetModalOpen(false);
      showToast(`Sincronizado com sucesso: ${newZones.length} zonas e ${importedAreas.length} áreas!`);
    } catch (err) {
      setSheetStatus((prev) => ({
        ...prev,
        syncing: false,
        error: err.message || 'Falha ao importar planilha publicada.',
      }));
    }
  };

  // ==========================================
  // MENSAGENS AUTOMÁTICAS DO WHATSAPP DA MISSÃO
  // ==========================================
  const generatedWaPreview = useMemo(() => {
    if (waMessageOverride.trim()) return waMessageOverride;

    if (waMode === 'drought_support') {
      const targetArea =
        enrichedAreas.find((a) => a.id === waSelectedDroughtAreaId) ||
        [...enrichedAreas].sort((a, b) => b.diasSemBatismo - a.diasSemBatismo)[0];
      if (!targetArea) return '';

      if (waDroughtTargetRole === 'zl') {
        return `Olá Líderes da *${targetArea.zona}* (${targetArea.zoneLeaders})! 🙏\n\nMensagem da *${waAccountName}* em nome do Presidente: gostaríamos de dar um apoio especial à área *${targetArea.area}* (${targetArea.distrito} — ${targetArea.dupla}).\n\nA área está há *${targetArea.diasSemBatismo} dias* (${targetArea.mesesEDiasTexto}) desde o último batismo (${targetArea.ultimoBatismoBR}) e hoje conta com *${targetArea.comDataBatismo} data(s) batismal(is)* marcada(s). Vocês podem priorizar uma divisão ou revisão de metas com eles nesta semana?`;
      }

      return `Olá *${targetArea.dupla}*! 🙌\n\nAqui é a *${waAccountName}* em nome do Presidente. Muito obrigado por sua dedicação na área *${targetArea.area}* (*${targetArea.zona}* • ${targetArea.distrito})!\n\nVimos no PME que a área está há *${targetArea.diasSemBatismo} dias* desde o último batismo (${targetArea.ultimoBatismoBR}), com *${targetArea.licoes} lições/sem* e *${targetArea.comDataBatismo} data(s) marcada(s)*. Como podemos apoiar vocês e o conselho da ala a preparar o próximo batismo em *${targetArea.area}*?`;
    }

    if (waMode === 'daily_summaries') {
      const periodInfo = PERIOD_LABELS[period] || PERIOD_LABELS.week;
      if (waSummaryAudience === 'aps') {
        const mTotals = aggregateAreas(enrichedAreas, period);
        const zoneLines = zones
          .map((z) => {
            const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
            const zAgg = aggregateAreas(zAreas, period);
            const z60 = zAreas.filter((a) => a.diasSemBatismo >= 60).length;
            return `• *${z.shortName} (${zAreas.length})*: ${zAgg.batismosMes} bat | ${zAgg.naSacramental} sac | ${z60} área(s) 60+d`;
          })
          .join('\n');

        return `📊 *Resumo APs (${periodInfo.label}) • Missão Brasil Curitiba Sul*\n_10 Zonas • 25 Distritos • 102 Áreas • Período: ${periodInfo.full}_\n\n${zoneLines}\n\n*Total Missão (${periodInfo.label}):* ${mTotals.batismosMes} batismos | ${mTotals.licoes} lições (${mTotals.licoesComMembro} c/ membro) | ${mTotals.visitantes1aVezCount} visitantes de 1ª vez.\n⚠️ *Foco Batismal:* ${missionDroughtStats.total60Plus} áreas há 60+ dias s/ batizar (${missionDroughtStats.c90} críticas 90+d).`;
      }

      const zObj = zones.find((z) => z.id === waSummaryZoneId) || zones[0];
      const zAreas = enrichedAreas.filter((a) => a.zoneId === zObj.id);
      const zAgg = aggregateAreas(zAreas, period);
      const zVisitors = [];
      zAreas.forEach((a) => (a.visitantes1aVez || []).forEach((v) => zVisitors.push(`${v} (${a.area})`)));
      const zDrought = zAreas.filter((a) => a.diasSemBatismo >= 60).sort((a, b) => b.diasSemBatismo - a.diasSemBatismo);

      return `⛪ *Relatório (${periodInfo.label}) • ${zObj.name}* (${zAreas.length} áreas)\nLíderes: ${zObj.leaders} • _${periodInfo.full}_\n\n• Novos Pesquisadores: *${zAgg.novosPesquisadores}*\n• Lições Totais / c/ Membro: *${zAgg.licoes}* (*${zAgg.licoesComMembro}* c/ membro)\n• Datas Batismais Marcadas: *${zAgg.comDataBatismo}*\n• Batismos Realizados (${periodInfo.label}): *${zAgg.batismosMes}*\n\n👋 *Visitantes de 1ª Vez (${zVisitors.length} na lista):* ${zVisitors.length > 0 ? zVisitors.slice(0, 6).join(', ') : 'Nenhum registrado'}\n🎯 *Áreas 60+ dias s/ batismo (${zDrought.length}):* ${zDrought.length > 0 ? zDrought.map((a) => `${a.area} (${a.diasSemBatismo}d)`).join(', ') : 'Nenhuma área acima de 60 dias!'}`;
    }

    return '';
  }, [
    waMode,
    waMessageOverride,
    waSelectedDroughtAreaId,
    waDroughtTargetRole,
    waSummaryAudience,
    waSummaryZoneId,
    waAccountName,
    enrichedAreas,
    zones,
    missionDroughtStats,
    period,
  ]);

  const handleSendWhatsAppAction = () => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    if (waMode === 'extra_polls') {
      if (!waPollQuestion.trim()) return;
      const newPoll = {
        id: `poll-${Date.now()}`,
        question: waPollQuestion.trim(),
        sentAt: `Hoje • ${timeStr}`,
        responsesCount: 12,
        totalTargets: enrichedAreas.length,
        breakdown: waPollOptions
          .filter((o) => o.trim())
          .map((opt, idx) => ({ label: opt, votes: idx === 1 ? 7 : idx === 2 ? 4 : 1 })),
      };
      setWaPollsHistory((prev) => [newPoll, ...prev]);
      setWaDispatchLog((prev) => [
        {
          id: `log-${Date.now()}`,
          time: timeStr,
          recipient: `Enquete p/ as ${enrichedAreas.length} Duplas da Missão`,
          zoneBadge: '10 Zonas',
          preview: `📊 [Enquete WhatsApp] ${waPollQuestion}`,
          status: 'Enquete Ativa ✓✓',
        },
        ...prev,
      ]);
      showToast(`Enquete enviada para todas as ${enrichedAreas.length} áreas!`);
      return;
    }

    let recipientLabel = 'Liderança da Missão';
    let zoneBadgeLabel = 'Curitiba Sul';

    if (waMode === 'drought_support') {
      const targetArea = enrichedAreas.find((a) => a.id === waSelectedDroughtAreaId) || enrichedAreas[0];
      zoneBadgeLabel = targetArea.zona;
      recipientLabel =
        waDroughtTargetRole === 'zl'
          ? `ZL ${targetArea.zona} (${targetArea.zoneLeaders})`
          : `${targetArea.area} (${targetArea.dupla})`;
    } else if (waMode === 'daily_summaries') {
      if (waSummaryAudience === 'aps') {
        recipientLabel = 'Assistentes do Presidente (APs)';
        zoneBadgeLabel = 'Todas as 10 Zonas';
      } else {
        const zObj = zones.find((z) => z.id === waSummaryZoneId) || zones[0];
        recipientLabel = `Líderes da ${zObj.name}`;
        zoneBadgeLabel = zObj.name;
      }
    }

    setWaDispatchLog((prev) => [
      {
        id: `log-${Date.now()}`,
        time: timeStr,
        recipient: recipientLabel,
        zoneBadge: zoneBadgeLabel,
        preview: generatedWaPreview.replace(/\n+/g, ' ').slice(0, 140) + '...',
        status: 'Enviado pela Conta Oficial ✓✓',
      },
      ...prev,
    ]);
    setWaMessageOverride('');
    showToast(`Mensagem enviada pela conta oficial para ${recipientLabel}!`);
  };

  // ==========================================
  // ELDER CLERK — ASSISTENTE IA FLUTUANTE (SOMENTE LEITURA - GEMINI API)
  // ==========================================
  useEffect(() => {
    if (elderClerkOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, elderClerkOpen]);

  const buildCuritibaSulSnapshotForAI = () => {
    const zonesSummary = zones.map((z) => {
      const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
      const aggDay = aggregateAreas(zAreas, 'day');
      const aggWeek = aggregateAreas(zAreas, 'week');
      const aggMonth = aggregateAreas(zAreas, 'month');
      const zDists = districts
        .filter((d) => d.zoneId === z.id)
        .map((d) => {
          const dAreas = zAreas.filter((a) => a.districtId === d.id);
          return `${d.shortName} (${dAreas.length} áreas)`;
        });

      return {
        zona: z.name,
        lideres: z.leaders,
        distritos: zDists,
        totalAreas: zAreas.length,
        metasBatismos: {
          dia: scaleGoalForPeriod(z.goalBaptisms, 'day'),
          semana: scaleGoalForPeriod(z.goalBaptisms, 'week'),
          mes: scaleGoalForPeriod(z.goalBaptisms, 'month'),
        },
        indicadoresDia: {
          batismos: aggDay.batismosMes,
          novosPesquisadores: aggDay.novosPesquisadores,
          licoes: aggDay.licoes,
          licoesComMembro: aggDay.licoesComMembro,
        },
        indicadoresSemana: {
          batismos: aggWeek.batismosMes,
          datasBatismaisMarcadas: aggWeek.comDataBatismo,
          visitantesSacramental: aggWeek.naSacramental,
          visitantes1aVez: aggWeek.visitantes1aVezCount,
          licoesTotais: aggWeek.licoes,
          licoesComMembro: aggWeek.licoesComMembro,
        },
        indicadoresMes: {
          batismos: aggMonth.batismosMes,
          novosPesquisadores: aggMonth.novosPesquisadores,
          licoesTotais: aggMonth.licoes,
          licoesComMembro: aggMonth.licoesComMembro,
          visitantesSacramental: aggMonth.naSacramental,
        },
        areas60MaisDiasSemBatismo: zAreas.filter((a) => a.diasSemBatismo >= 60).length,
        areas90MaisDiasSemBatismo: zAreas.filter((a) => a.diasSemBatismo >= 90).length,
      };
    });

    // Lista compacta de todas as 102 áreas para a IA responder sobre qualquer área específica
    const all102Compact = enrichedAreas.map(
      (a) =>
        `${a.area} [${a.compType} | ${a.zona} > ${a.distritoCurto}]: últ.bat=${a.ultimoBatismoBR} (${a.diasSemBatismo}d), datas=${a.comDataBatismo}, batSem=${a.batismosMes}, batMes=${scaleVal(a.batismosMes, 'month', 'batismosMes')}, sacSem=${a.naSacramental}, licSem=${a.licoes}, 1aVez=${a.visitantes1aVez.length}`
    );

    return JSON.stringify({
      missao: 'Missão Brasil Curitiba Sul',
      dataReferencia: '25/12/2026',
      periodoSelecionadoNoPainel: PERIOD_LABELS[period]?.full || 'Semana',
      totaisEstrutura: { zonas: zones.length, distritos: districts.length, areas: enrichedAreas.length },
      totaisMissaoPorPeriodo: {
        dia: aggregateAreas(enrichedAreas, 'day'),
        semana: aggregateAreas(enrichedAreas, 'week'),
        mes: aggregateAreas(enrichedAreas, 'month'),
      },
      resumoAreasSemBatizar: missionDroughtStats,
      resumoPorZona: zonesSummary,
      todasAs102Areas: all102Compact,
    });
  };

  const buildLocalReadOnlyFallback = (question) => {
    const q = question.toLowerCase();
    const pLabel = PERIOD_LABELS[period]?.label || 'Semana';
    if (
      q.includes('alter') ||
      q.includes('mudar') ||
      q.includes('mude') ||
      q.includes('renome') ||
      q.includes('editar') ||
      q.includes('apagar') ||
      q.includes('enviar') ||
      q.includes('disparar')
    ) {
      return '🔒 **Elder CLERK • Modo Somente Leitura:** Presidente, por segurança da Missão Brasil Curitiba Sul, eu não posso alterar números do PME, renomear zonas, mudar configurações do aplicativo nem disparar mensagens no WhatsApp. Posso apenas consultar e analisar os indicadores de **Dia, Semana e Mês** das 10 zonas e 102 áreas para o senhor!';
    }

    if (q.includes('90') || q.includes('sem data') || q.includes('sem batiz')) {
      const critical = enrichedAreas
        .filter((a) => a.diasSemBatismo >= 90 && a.comDataBatismo === 0)
        .sort((a, b) => b.diasSemBatismo - a.diasSemBatismo);
      return `Na **Missão Brasil Curitiba Sul**, temos atualmente **${missionDroughtStats.c90} áreas com 90+ dias sem batizar**, sendo **${critical.length} áreas críticas com 90+ dias e 0 datas batismais marcadas**:\n\n${critical
        .slice(0, 10)
        .map(
          (a) =>
            `• **${a.area}** (${a.compType} • ${a.zona}, ${a.distrito}) — **Há ${a.diasSemBatismo} dias** (${a.mesesEDiasTexto}, último em ${a.ultimoBatismoBR})`
        )
        .join('\n')}`;
    }

    if (q.includes('guarapuava') || q.includes('união') || q.includes('paranaguá') || q.includes('interior') || q.includes('litoral')) {
      const targetIds = ['z-paranagua', 'z-guarapuava', 'z-uniao'];
      const lines = zones
        .filter((z) => targetIds.includes(z.id))
        .map((z) => {
          const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
          const agg = aggregateAreas(zAreas, period);
          const c60 = zAreas.filter((a) => a.diasSemBatismo >= 60).length;
          return `• **${z.name}** (${zAreas.length} áreas • *${pLabel}*): ${agg.batismosMes} batismos | ${agg.comDataBatismo} datas marcadas | ${agg.naSacramental} na sacramental (${agg.visitantes1aVezCount} de 1ª vez) | ${c60} área(s) 60+ dias s/ batizar.`;
        });
      return `Panorama do **Litoral e Interior (Paranaguá, Guarapuava e União)** no período **${pLabel}**:\n\n${lines.join('\n')}`;
    }

    const zoneComp = zones.map((z) => {
      const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
      const agg = aggregateAreas(zAreas, period);
      return `• **${z.name}** (${zAreas.length} áreas): ${agg.batismosMes} bat. | ${agg.licoes} lições | ${agg.visitantes1aVezCount} visit. 1ª vez | ${agg.comDataBatismo} datas`;
    });
    return `Comparativo das **10 Zonas da Missão Brasil Curitiba Sul (102 Áreas)** — Período: **${pLabel}**:\n\n${zoneComp.join('\n')}`;
  };

  const askReadOnlyAI = async (customPrompt) => {
    const question = (customPrompt || aiInput).trim();
    if (!question || aiLoading) return;

    setAiInput('');
    setAiMessages((prev) => [...prev, { role: 'user', text: question }]);
    setAiLoading(true);

    const systemPrompt = `Você é o "Elder CLERK", o Secretário Analítico Virtual amigável e eficiente do Presidente da Missão Brasil Curitiba Sul no aplicativo "Painel da Missão • PME".
TRAVA DE SEGURANÇA INVIOLÁVEL (MODO SOMENTE LEITURA):
1. Seu nome é Elder CLERK e você opera ESTRITAMENTE em MODO SOMENTE LEITURA.
2. Você NÃO tem permissão para alterar números, editar datas, renomear zonas/distritos/áreas, mudar configurações do app ou enviar mensagens no WhatsApp.
3. Caso o usuário peça para modificar qualquer dado ou configuração, ou enviar um WhatsApp por ele, recuse educadamente como Elder CLERK informando que está bloqueado em Modo Somente Leitura para proteção da missão, e ofereça a análise dos dados.
4. Responda sempre em Português do Brasil de forma executiva, respeitosa ("Presidente"), clara e pastoral, citando os nomes reais das 10 Zonas (Jardim do Sol, Luz, Novo Mundo, Portão, Boqueirão, São José, Ipê, Paranaguá, Guarapuava, União), Distritos e Áreas (ex: Parigot de Souza, Libras, Alto XV, Irati, Canoinhas, etc.) e os dias exatos sem batismo.

DADOS COMPLETOS DA MISSÃO BRASIL CURITIBA SUL (10 ZONAS, 25 DISTRITOS, 102 ÁREAS):
${buildCuritibaSulSnapshotForAI()}`;

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
    const payload = {
      contents: [{ parts: [{ text: question }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
    };

    let answer = null;
    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result = await response.json();
        const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          answer = text;
          break;
        }
        throw new Error('Sem texto');
      } catch (e) {
        if (attempt < delays.length) {
          await new Promise((res) => setTimeout(res, delays[attempt]));
        }
      }
    }

    if (!answer) {
      answer = buildLocalReadOnlyFallback(question);
    }

    setAiMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
    setAiLoading(false);
  };

  // ==========================================
  // RENDERIZADOR DO EXPLORADOR DE GRÁFICOS (5 VISUALIZAÇÕES LIMPAS)
  // ==========================================
  const renderChartContent = () => {
    const meta = METRIC_META[chartMetric];

    // 1. COMPARAÇÃO (Todas as 10 Zonas na visão Missão, Distritos na Zona, Áreas no Distrito)
    if (chartType === 'compare') {
      let rows = [];
      if (currentLevel === 'mission') {
        rows = zones.map((z) => {
          const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
          return {
            id: z.id,
            onClick: () => selectZoneLevel(z.id),
            title: z.name,
            subtitle: `${zAreas.length} áreas`,
            badge: null,
            val: aggregateAreas(zAreas, period)[chartMetric],
          };
        });
      } else if (currentLevel === 'zone') {
        rows = districts
          .filter((d) => d.zoneId === selectedZoneId)
          .map((dist) => {
            const dAreas = enrichedAreas.filter((a) => a.districtId === dist.id);
            return {
              id: dist.id,
              onClick: () => selectDistrictLevel(dist.id),
              title: dist.name,
              subtitle: `${dAreas.length} áreas`,
              badge: currentZone?.shortName,
              val: aggregateAreas(dAreas, period)[chartMetric],
            };
          });
      } else {
        const targetDistId = currentLevel === 'district' ? selectedDistrictId : currentArea?.districtId;
        rows = enrichedAreas
          .filter((a) => a.districtId === targetDistId)
          .map((ar) => ({
            id: ar.id,
            onClick: () => selectAreaLevel(ar.id),
            title: ar.area,
            subtitle: ar.compType,
            badge: ar.zonaCurta,
            highlight: ar.id === currentArea?.id,
            val: scaleVal(ar[chartMetric], period, chartMetric),
          }));
      }

      const maxVal = Math.max(...rows.map((r) => r.val), 1);

      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {currentLevel === 'mission'
                  ? `Comparativo das ${zones.length} Zonas • Toque em uma barra para detalhar`
                  : `Comparativo em ${currentDistrict?.name || currentZone?.name || currentArea?.distrito}`}
              </p>
              <h4 className="text-base font-extrabold text-slate-900">{meta.label}</h4>
            </div>
          </div>

          <div className="space-y-3">
            {rows.map((r) => {
              const pct = Math.max(5, Math.round((r.val / maxVal) * 100));
              return (
                <div
                  key={r.id}
                  onClick={r.onClick}
                  className="cursor-pointer group p-2 rounded-xl hover:bg-slate-50 transition"
                >
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm mb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`font-bold group-hover:text-blue-900 ${r.highlight ? 'text-blue-900 underline' : 'text-slate-900'}`}>
                        {r.title}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">({r.subtitle})</span>
                      {r.badge && (
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-900 text-[10px] font-bold border border-blue-200">
                          {r.badge}
                        </span>
                      )}
                    </div>
                    <span className="font-extrabold text-slate-900">{r.val}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: r.highlight ? '#0f2942' : meta.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 2. TEMPO SEM BATISMO (Distribuição por faixas + Top Áreas no Escopo)
    if (chartType === 'drought_rank') {
      const distCounts = [
        { label: 'Recente (< 30 dias)', count: scopedAreas.filter((a) => a.diasSemBatismo < 30).length, color: '#059669' },
        { label: 'Observação (30–59 dias)', count: scopedAreas.filter((a) => a.diasSemBatismo >= 30 && a.diasSemBatismo < 60).length, color: '#eab308' },
        { label: 'Atenção (60–89 dias)', count: scopedAreas.filter((a) => a.diasSemBatismo >= 60 && a.diasSemBatismo < 90).length, color: '#f59e0b' },
        { label: 'Crítico (90+ dias)', count: scopedAreas.filter((a) => a.diasSemBatismo >= 90).length, color: '#e11d48' },
      ];
      const totalScoped = Math.max(1, scopedAreas.length);
      const top12 = [...scopedAreas].sort((a, b) => b.diasSemBatismo - a.diasSemBatismo).slice(0, 12);
      const maxDays = Math.max(...top12.map((a) => a.diasSemBatismo), 90);

      return (
        <div className="space-y-6">
          {/* Distribuição nas 4 Faixas */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Distribuição das {scopedAreas.length} Áreas por Tempo Sem Batismo
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-2.5">
              {distCounts.map((d, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-[11px] font-bold text-slate-600">{d.label}</span>
                  </div>
                  <p className="text-xl font-extrabold text-slate-900 mt-1">
                    {d.count}{' '}
                    <span className="text-xs font-medium text-slate-500">
                      ({Math.round((d.count / totalScoped) * 100)}%)
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking Horizontal das Áreas Há Mais Tempo Sem Batizar */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-extrabold text-slate-900">
              Ranking: Áreas Há Mais Dias Sem Batizar ({currentArea?.area || currentDistrict?.name || currentZone?.name || 'Missão Curitiba Sul'})
            </h4>
            {top12.map((ar) => {
              const pct = Math.max(8, Math.round((ar.diasSemBatismo / maxDays) * 100));
              return (
                <div
                  key={ar.id}
                  onClick={() => selectAreaLevel(ar.id)}
                  className="p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-extrabold text-slate-900">{ar.area}</span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                        {ar.compType}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-900 text-[10px] font-bold border border-blue-200">
                        {ar.zona}
                      </span>
                      {ar.criticaSemData && (
                        <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-extrabold">
                          0 datas
                        </span>
                      )}
                    </div>
                    <span className="font-extrabold text-slate-900 whitespace-nowrap">
                      Há {ar.diasSemBatismo} dias
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: ar.tier.barColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 3. TENDÊNCIA DINÂMICA ADAPTADA A DIA, SEMANA E MÊS
    if (chartType === 'trend') {
      let labels = [];
      let factors = [];
      let subtitleText = '';

      if (period === 'day') {
        // Comparativo diário dos últimos 7 dias (Seg a Dom / Hoje)
        labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Hoje'];
        factors = [0.72, 0.85, 0.81, 0.92, 0.96, 1.18, 1.0];
        subtitleText = 'Evolução Diária nos Últimos 7 Dias (Visão Dia)';
      } else if (period === 'week') {
        // Evolução semanal nas últimas 6 semanas
        labels = ['Sem -5', 'Sem -4', 'Sem -3', 'Sem -2', 'Sem -1', 'Sem Atual'];
        factors = [0.76, 0.82, 0.79, 0.89, 0.95, 1.0];
        subtitleText = 'Evolução Semanal nas Últimas 6 Semanas (Visão Semana)';
      } else {
        // Evolução mensal nos últimos 6 meses (Jul a Dez)
        labels = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez (Mês)'];
        factors = [0.74, 0.8, 0.85, 0.88, 0.94, 1.0];
        subtitleText = 'Evolução Mensal nos Últimos 6 Meses (Visão Mês)';
      }

      const base = Math.max(1, scopedMetrics[chartMetric] || 6);
      const series = factors.map((f, idx) =>
        idx === factors.length - 1 ? scopedMetrics[chartMetric] : Math.max(0, Math.round(base * f))
      );

      const maxVal = Math.max(...series, 4) * 1.22;
      const W = 560;
      const H = 220;
      const padX = 44;
      const padY = 28;
      const plotW = W - padX * 2;
      const plotH = H - padY * 2;

      const pts = series.map((val, idx) => ({
        x: padX + (idx / (series.length - 1)) * plotW,
        y: padY + plotH - (val / maxVal) * plotH,
        val,
        label: labels[idx],
      }));

      const pathLine = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      const pathArea = `${pathLine} L ${pts[pts.length - 1].x} ${padY + plotH} L ${pts[0].x} ${padY + plotH} Z`;

      return (
        <div>
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {subtitleText}
              </p>
              <h4 className="text-base font-extrabold text-slate-900">
                {meta.label} • {PERIOD_LABELS[period]?.label}
              </h4>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <TrendingUp className="w-3.5 h-3.5" /> Tendência ({PERIOD_LABELS[period]?.label})
            </span>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-56 overflow-visible">
            <defs>
              <linearGradient id="curitibaTrendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={meta.color} stopOpacity="0.24" />
                <stop offset="100%" stopColor={meta.color} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {[0, 0.5, 1].map((t, idx) => {
              const y = padY + plotH - t * plotH;
              return (
                <g key={idx}>
                  <line x1={padX} y1={y} x2={W - padX} y2={y} stroke="#e2e8f0" strokeDasharray="4 4" />
                  <text x={padX - 10} y={y + 4} textAnchor="end" className="fill-slate-400 text-[11px]">
                    {Math.round(maxVal * t)}
                  </text>
                </g>
              );
            })}
            <path d={pathArea} fill="url(#curitibaTrendFill)" />
            <path d={pathLine} fill="none" stroke={meta.color} strokeWidth="3" strokeLinecap="round" />
            {pts.map((p, idx) => (
              <g key={idx}>
                <circle cx={p.x} cy={p.y} r="5" fill="#fff" stroke={meta.color} strokeWidth="3" />
                <text x={p.x} y={p.y - 11} textAnchor="middle" className="fill-slate-900 text-[12px] font-extrabold">
                  {p.val}
                </text>
                <text x={p.x} y={H - 5} textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    // 4. FUNIL PME
    if (chartType === 'funnel') {
      const stages = [
        { label: '1. Encontrar • Novos Pesquisadores', val: scopedMetrics.novosPesquisadores, color: '#0f2942' },
        { label: '2. Ensinar • Lições com Membro', val: scopedMetrics.licoesComMembro, color: '#4f46e5' },
        { label: '3. Convidar • Datas Batismais Marcadas', val: scopedMetrics.comDataBatismo, color: '#d97706' },
        { label: '4. Resultado • Visitantes na Sacramental', val: scopedMetrics.naSacramental, color: '#0284c7' },
        { label: '5. Resultado • Batismos Realizados', val: scopedMetrics.batismosMes, color: '#059669' },
      ];
      const maxTop = Math.max(...stages.map((s) => s.val), 1);

      return (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Conversão das Etapas do PME
            </p>
            <h4 className="text-base font-extrabold text-slate-900">
              Funil Missionário ({currentArea?.area || currentDistrict?.name || currentZone?.name || '102 Áreas • Missão Inteira'})
            </h4>
          </div>
          <div className="space-y-3">
            {stages.map((st, idx) => {
              const pct = Math.max(12, Math.round((st.val / maxTop) * 100));
              return (
                <div key={idx}>
                  <div className="flex justify-between items-center text-xs sm:text-sm mb-1">
                    <span className="font-bold text-slate-700">{st.label}</span>
                    <span className="font-extrabold text-slate-900">{st.val}</span>
                  </div>
                  <div className="w-full h-7 bg-slate-100 rounded-lg p-1 flex items-center">
                    <div
                      className="h-full rounded-md transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: st.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 5. METAS DAS 10 ZONAS (ESCALADAS PARA DIA, SEMANA OU MÊS)
    const periodTitleMap = {
      day: 'Meta Diária de Batismos',
      week: 'Meta Semanal de Batismos',
      month: 'Meta Mensal de Batismos',
    };

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {periodTitleMap[period] || 'Meta de Batismos'} • {PERIOD_LABELS[period]?.full}
            </p>
            <h4 className="text-base font-extrabold text-slate-900">
              Progresso de Metas nas {zones.length} Zonas ({PERIOD_LABELS[period]?.label})
            </h4>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-900 border border-blue-200">
            Período: {PERIOD_LABELS[period]?.label}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {zones.map((z) => {
            const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
            const actual = aggregateAreas(zAreas, period).batismosMes;
            const goal = scaleGoalForPeriod(z.goalBaptisms, period);
            const pct = Math.min(100, Math.round((actual / goal) * 100));
            return (
              <div
                key={z.id}
                onClick={() => selectZoneLevel(z.id)}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-500 cursor-pointer transition"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-extrabold text-slate-900">{z.name}</span>
                  <span className="text-xs font-extrabold text-emerald-700">
                    {actual} / {goal} ({pct}%)
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mb-2">
                  {zAreas.length} áreas • ZL: {z.leaders}
                </p>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Pose contextual dinâmica do Elder CLERK de acordo com a tela ou estado
  const activeClerkPose = useMemo(() => {
    if (elderClerkPoseOverride) return elderClerkPoseOverride;
    if (aiLoading) return 'thinking';
    if (activeTab === 'drought') return 'thinking';
    if (activeTab === 'charts') return 'pointing';
    if (activeTab === 'whatsapp') return 'wave';
    if (currentLevel !== 'mission') return 'hype';
    return 'confident';
  }, [elderClerkPoseOverride, aiLoading, activeTab, currentLevel]);

  // Frase curta contextual do Elder CLERK no banner do topo
  const clerkQuickInsight = useMemo(() => {
    const pLabel = PERIOD_LABELS[period]?.label || 'Semana';
    if (activeTab === 'drought') {
      return `Presidente, monitorando ${missionDroughtStats.c90} áreas com 90+ dias sem batizar (${missionDroughtStats.criticalZeroDates} estão com 0 datas marcadas).`;
    }
    if (activeTab === 'charts') {
      return `Analisando gráficos de ${pLabel}: ${scopedMetrics.batismosMes} batismos e ${scopedMetrics.comDataBatismo} datas batismais no escopo selecionado.`;
    }
    if (activeTab === 'whatsapp') {
      return `Conta oficial pronta para enviar relatórios de ${pLabel} aos APs, ZLs ou apoiar qualquer uma das 102 duplas.`;
    }
    if (currentArea) {
      return `${currentArea.area} está há ${currentArea.diasSemBatismo} dias desde o último batismo (${currentArea.ultimoBatismoBR}) com ${currentArea.comDataBatismo} data(s) marcada(s).`;
    }
    return `Visão ${pLabel} • ${scopedAreas.length} áreas ativas: ${scopedMetrics.batismosMes} batismos, ${scopedMetrics.licoes} lições e ${scopedMetrics.visitantes1aVezCount} visitantes de 1ª vez.`;
  }, [activeTab, period, missionDroughtStats, scopedMetrics, currentArea, scopedAreas.length]);

  // ==========================================
  // RENDERIZAÇÃO PRINCIPAL
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-28 font-sans">
      {/* Toast de Feedback */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-full shadow-xl text-xs sm:text-sm font-bold flex items-center gap-2 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* CABEÇALHO SUPERIOR */}
      <header className="bg-slate-900 text-white sticky top-0 z-30 shadow-md border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 pt-3.5 pb-3 space-y-3">
          {/* Linha 1: Título da Missão + Botão Zonas/Sheets */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center">
                <Church className="w-5 h-5 text-sky-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight leading-none">
                    Painel da Missão
                  </h1>
                  <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    Brasil Curitiba Sul
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {zones.length} Zonas • {districts.length} Distritos • {enrichedAreas.length} Áreas • Sync {sheetStatus.lastSync}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Seletor Global: Dia | Semana | Mês */}
              <div className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex items-center">
                {(['day', 'week', 'month']).map((pKey) => (
                  <button
                    key={pKey}
                    onClick={() => setPeriod(pKey)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${
                      period === pKey
                        ? 'bg-sky-500 text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {PERIOD_LABELS[pKey].label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setSheetModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Zonas / Sheets</span>
              </button>
            </div>
          </div>

          {/* Linha 2: Busca Instantânea + Pílulas Rápidas das 10 Zonas */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={quickSearch}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Buscar área, dupla, distrito ou zona (ex: Parigot, Libras, Irati, Alto XV)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-800/90 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400"
              />
              {quickSearch && (
                <button
                  onClick={() => setQuickSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Dropdown de Resultados da Busca Instantânea */}
              {searchFocused && quickSearch.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 max-h-72 overflow-y-auto z-40 p-2 space-y-1">
                  {quickSearchResults.zones.length === 0 &&
                    quickSearchResults.districts.length === 0 &&
                    quickSearchResults.areas.length === 0 && (
                      <p className="text-xs text-slate-500 p-3 text-center">
                        Nenhuma área, distrito ou zona encontrada para "{quickSearch}".
                      </p>
                    )}

                  {quickSearchResults.zones.map((z) => (
                    <button
                      key={z.id}
                      onMouseDown={() => {
                        selectZoneLevel(z.id);
                        setQuickSearch('');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-blue-50 flex items-center justify-between text-xs"
                    >
                      <span className="font-extrabold text-blue-900">{z.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">Zona</span>
                    </button>
                  ))}

                  {quickSearchResults.districts.map((d) => (
                    <button
                      key={d.id}
                      onMouseDown={() => {
                        selectDistrictLevel(d.id);
                        setQuickSearch('');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900">{d.name}</span>
                        <span className="text-slate-500 ml-1.5">• {d.zoneName}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                        Distrito
                      </span>
                    </button>
                  ))}

                  {quickSearchResults.areas.map((a) => (
                    <button
                      key={a.id}
                      onMouseDown={() => {
                        selectAreaLevel(a.id);
                        setQuickSearch('');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-extrabold text-slate-900">{a.area}</span>
                        <span className="text-slate-500 ml-1.5">
                          ({a.dupla}) • {a.zonaCurta}
                        </span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${a.tier.badgeBg}`}>
                        {a.diasSemBatismo}d s/ bat.
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pílulas Horizontais das 10 Zonas */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={selectMissionLevel}
                className={`px-3 py-1 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                  !selectedZoneId
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Missão Inteira ({enrichedAreas.length})
              </button>
              {zones.map((z) => {
                const active = selectedZoneId === z.id;
                return (
                  <button
                    key={z.id}
                    onClick={() => selectZoneLevel(z.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition ${
                      active
                        ? 'bg-sky-400 text-slate-950 font-extrabold shadow-sm'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {z.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Barra das 4 Abas Principais */}
        <div className="bg-slate-950/60 border-t border-slate-800">
          <div className="max-w-5xl mx-auto px-4 flex items-center gap-1 overflow-x-auto">
            {[
              { id: 'overview', label: 'Painel', icon: LayoutDashboard },
              { id: 'drought', label: `Sem Batismo (${missionDroughtStats.total60Plus})`, icon: Flame },
              { id: 'charts', label: 'Gráficos', icon: BarChart3 },
              { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold border-b-2 whitespace-nowrap transition ${
                    isActive
                      ? 'border-sky-400 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-4">
        {/* BANNER CONTEXTUAL DO ELDER CLERK (POSIÇÃO 1: INSIGHT RÁPIDO NO TOPO) */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-3 sm:px-4 border border-slate-700 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setElderClerkOpen(true)}
              className="shrink-0 hover:scale-105 transition-transform"
              title="Perguntar ao Elder CLERK"
            >
              <ElderClerkCharacter pose={activeClerkPose} className="w-12 h-12 sm:w-14 sm:h-14" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black tracking-wide text-sky-300 uppercase">
                  Elder CLERK • Pose {ELDER_CLERK_POSES.find((p) => p.id === activeClerkPose)?.label}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-700/80 text-slate-200">
                  <Lock className="w-2.5 h-2.5 text-amber-300" /> Somente Leitura
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 font-medium mt-0.5 line-clamp-2">
                {clerkQuickInsight}
              </p>
            </div>
          </div>
          <button
            onClick={() => setElderClerkOpen(true)}
            className="shrink-0 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
          >
            Perguntar
          </button>
        </div>

        {/* BREADCRUMB DE HIERARQUIA (MISSÃO -> ZONA -> DISTRITO -> DUPLA) */}
        {(selectedZoneId || selectedDistrictId || selectedAreaId) && (
          <div className="bg-white rounded-2xl px-3.5 py-2.5 border border-slate-200 shadow-sm flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs font-bold flex-wrap">
              <button onClick={selectMissionLevel} className="text-blue-700 hover:underline">
                Missão Curitiba Sul
              </button>
              {currentZone && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <button
                    onClick={() => selectZoneLevel(currentZone.id)}
                    className={currentDistrict ? 'text-blue-700 hover:underline' : 'text-slate-900 font-extrabold'}
                  >
                    {currentZone.name}
                  </button>
                </>
              )}
              {currentDistrict && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <button
                    onClick={() => selectDistrictLevel(currentDistrict.id)}
                    className={currentArea ? 'text-blue-700 hover:underline' : 'text-slate-900 font-extrabold'}
                  >
                    {currentDistrict.name}
                  </button>
                </>
              )}
              {currentArea && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-900 font-extrabold">{currentArea.area}</span>
                </>
              )}
            </div>
            <button
              onClick={goUpOneLevel}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Voltar nível
            </button>
          </div>
        )}

        {/* ==========================================
            ABA 1: PAINEL PRINCIPAL (OVERVIEW)
           ========================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* 4 Cartões das Etapas do PME */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {/* 1. Encontrar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    1. Encontrar
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Users className="w-4 h-4 text-slate-800" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  {scopedMetrics.novosPesquisadores}
                </p>
                <p className="text-xs font-bold text-slate-600">Novos Pesquisadores</p>
                <p className="text-[11px] text-slate-500 mt-1.5 pt-1.5 border-t border-slate-100">
                  Referências: <strong className="text-slate-800">{scopedMetrics.referencias}</strong>
                </p>
              </div>

              {/* 2. Ensinar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                    2. Ensinar
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">{scopedMetrics.licoes}</p>
                <p className="text-xs font-bold text-slate-600">Lições Ensinadas</p>
                <p className="text-[11px] text-slate-500 mt-1.5 pt-1.5 border-t border-slate-100">
                  Com membro: <strong className="text-indigo-700">{scopedMetrics.licoesComMembro}</strong>
                </p>
              </div>

              {/* 3. Convidar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                    3. Convidar
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center">
                    <CalendarCheck className="w-4 h-4 text-amber-600" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  {scopedMetrics.comDataBatismo}
                </p>
                <p className="text-xs font-bold text-slate-600">Com Data Batismal</p>
                <p className="text-[11px] text-slate-500 mt-1.5 pt-1.5 border-t border-slate-100">
                  Convidados Igreja: <strong className="text-amber-700">{scopedMetrics.novosConvites}</strong>
                </p>
              </div>

              {/* 4. Resultado */}
              <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm bg-gradient-to-br from-white to-emerald-50/40">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    4. Resultado
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Award className="w-4 h-4 text-emerald-700" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-black text-emerald-700 mt-2">
                  {scopedMetrics.batismosMes}
                </p>
                <p className="text-xs font-bold text-slate-700">
                  Batismos ({PERIOD_LABELS[period].label})
                </p>
                <p className="text-[11px] text-slate-600 mt-1.5 pt-1.5 border-t border-emerald-100">
                  Sacramental: <strong>{scopedMetrics.naSacramental}</strong> ({scopedMetrics.visitantes1aVezCount} 1ª vez)
                </p>
              </div>
            </div>

            {/* Alerta Rápido: Visitantes de 1ª Vez na Igreja */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <button
                onClick={() => setExpandedAlert(expandedAlert === 'visitors' ? null : 'visitors')}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                    <Church className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      Visitantes de 1ª Vez na Sacramental ({firstTimeVisitorsList.length} registrados)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Toque para {expandedAlert === 'visitors' ? 'ocultar' : 'ver'} os nomes por ala e dupla
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    expandedAlert === 'visitors' ? 'rotate-90' : ''
                  }`}
                />
              </button>

              {expandedAlert === 'visitors' && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                  {firstTimeVisitorsList.length === 0 ? (
                    <p className="text-xs text-slate-500 py-2">Nenhum visitante de 1ª vez neste filtro.</p>
                  ) : (
                    firstTimeVisitorsList.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => selectAreaLevel(item.areaId)}
                        className="p-2.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 cursor-pointer flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{item.visitor}</p>
                          <p className="text-[11px] text-slate-500">
                            {item.area} • {item.zona}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          {item.compType}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Destaque no Painel: Top 3 Áreas Há Mais Tempo Sem Batizar no Escopo */}
            {currentLevel !== 'area' && scopedDroughtSorted.length > 0 && (
              <div className="bg-white rounded-2xl p-4 border border-rose-200/80 shadow-sm space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-rose-600" />
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Áreas Há Mais Tempo Sem Batizar ({scopedDrought60Count} com 60+ dias • {scopedDrought90Count} críticas 90+d)
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveTab('drought')}
                    className="text-xs font-extrabold text-rose-700 hover:underline"
                  >
                    Ver todas no rastreador →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {scopedDroughtSorted.slice(0, 3).map((ar) => (
                    <div
                      key={ar.id}
                      onClick={() => selectAreaLevel(ar.id)}
                      className={`p-3 rounded-xl border ${ar.tier.cardBorder} ${ar.tier.softBg} cursor-pointer hover:shadow-sm transition`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold text-slate-900">{ar.area}</span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${ar.tier.badgeBg}`}>
                          {ar.diasSemBatismo} dias
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1">
                        {ar.zona} • {ar.distritoCurto}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Último: <strong>{ar.ultimoBatismoBR}</strong> • Datas: <strong>{ar.comDataBatismo}</strong>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DRILL-DOWN NÍVEL 1: LISTA DAS 10 ZONAS */}
            {currentLevel === 'mission' && (
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Zonas da Missão Brasil Curitiba Sul ({zones.length})
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">Toque em uma zona para abrir distritos</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {zones.map((z) => {
                    const zAreas = enrichedAreas.filter((a) => a.zoneId === z.id);
                    const zDists = districts.filter((d) => d.zoneId === z.id);
                    const agg = aggregateAreas(zAreas, period);
                    const drought60 = zAreas.filter((a) => a.diasSemBatismo >= 60).length;

                    return (
                      <div
                        key={z.id}
                        onClick={() => selectZoneLevel(z.id)}
                        className="p-3.5 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-sm bg-slate-50/50 cursor-pointer transition space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-extrabold text-slate-900">{z.name}</h4>
                            <p className="text-[11px] text-slate-500">
                              {zDists.length} distritos • {zAreas.length} áreas • ZL: {z.leaders}
                            </p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>

                        <div className="grid grid-cols-4 gap-1.5 pt-1 text-center">
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/70">
                            <p className="text-xs font-black text-slate-900">{agg.novosPesquisadores}</p>
                            <p className="text-[10px] text-slate-500">Novos</p>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/70">
                            <p className="text-xs font-black text-indigo-700">{agg.licoes}</p>
                            <p className="text-[10px] text-slate-500">Lições</p>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/70">
                            <p className="text-xs font-black text-amber-700">{agg.comDataBatismo}</p>
                            <p className="text-[10px] text-slate-500">Datas</p>
                          </div>
                          <div className="bg-emerald-50 p-1.5 rounded-lg border border-emerald-200">
                            <p className="text-xs font-black text-emerald-700">{agg.batismosMes}</p>
                            <p className="text-[10px] text-emerald-700 font-bold">Batismos</p>
                          </div>
                        </div>

                        {drought60 > 0 && (
                          <p className="text-[11px] font-bold text-rose-700">
                            ⚠️ {drought60} área(s) há 60+ dias sem batizar
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* DRILL-DOWN NÍVEL 2: DISTRITOS DA ZONA */}
            {currentLevel === 'zone' && currentZone && (
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Distritos da {currentZone.name}
                  </h3>
                  <p className="text-xs text-slate-500">Líderes de Zona: {currentZone.leaders}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {districts
                    .filter((d) => d.zoneId === currentZone.id)
                    .map((d) => {
                      const dAreas = enrichedAreas.filter((a) => a.districtId === d.id);
                      const agg = aggregateAreas(dAreas, period);
                      return (
                        <div
                          key={d.id}
                          onClick={() => selectDistrictLevel(d.id)}
                          className="p-3.5 rounded-2xl border border-slate-200 hover:border-blue-500 bg-slate-50/50 cursor-pointer transition space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-extrabold text-slate-900">{d.name}</h4>
                              <p className="text-[11px] text-slate-500">
                                {dAreas.length} áreas • Líder: {d.leader}
                              </p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </div>
                          <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                            <span>Batismos: <strong className="text-emerald-700">{agg.batismosMes}</strong></span>
                            <span>Lições: <strong>{agg.licoes}</strong></span>
                            <span>Datas: <strong>{agg.comDataBatismo}</strong></span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* DRILL-DOWN NÍVEL 3: DUPLAS / ÁREAS DO DISTRITO */}
            {currentLevel === 'district' && currentDistrict && (
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Áreas e Duplas • {currentDistrict.name} ({currentZone?.name})
                  </h3>
                  <p className="text-xs text-slate-500">Toque em uma área para abrir a ficha completa</p>
                </div>

                <div className="space-y-2.5">
                  {scopedAreas.map((ar) => (
                    <div
                      key={ar.id}
                      onClick={() => selectAreaLevel(ar.id)}
                      className="p-3.5 rounded-2xl border border-slate-200 hover:border-blue-500 bg-slate-50/40 cursor-pointer transition flex items-center justify-between gap-3 flex-wrap"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-extrabold text-slate-900">{ar.area}</span>
                          <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800 text-[10px] font-bold">
                            {ar.compType}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${ar.tier.badgeBg}`}>
                            {ar.duracaoCompleta} s/ batismo
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">{ar.dupla}</p>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-bold">
                        <span>Lições: { scaleVal(ar.licoes, period, 'licoes') }</span>
                        <span>Datas: { scaleVal(ar.comDataBatismo, period, 'comDataBatismo') }</span>
                        <span className="text-emerald-700">
                          Bat.: { scaleVal(ar.batismosMes, period, 'batismosMes') }
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DRILL-DOWN NÍVEL 4: FICHA INDIVIDUAL DA ÁREA / DUPLA (COM ELDER CLERK EM POSE) */}
            {currentLevel === 'area' && currentArea && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-black text-slate-900">{currentArea.area}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-900 border border-blue-200">
                        {currentArea.zona}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                        {currentArea.compType} ({currentArea.role})
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-700 mt-1">{currentArea.dupla}</p>
                    <p className="text-xs text-slate-500">
                      {currentArea.distrito} • Telefone: {currentArea.telefone}
                    </p>
                  </div>

                  <button
                    onClick={() => openWhatsAppSupportForArea(currentArea.id, 'dupla')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition"
                  >
                    <Phone className="w-3.5 h-3.5" /> Mensagem via WhatsApp Oficial
                  </button>
                </div>

                {/* Histórico de Batismo da Área + Diagnóstico Visual do Elder CLERK (POSIÇÃO 2) */}
                <div className={`p-4 rounded-2xl border ${currentArea.tier.cardBorder} ${currentArea.tier.softBg} flex items-center justify-between gap-3 flex-wrap`}>
                  <div className="space-y-1">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${currentArea.tier.badgeBg}`}>
                      {currentArea.tier.label}
                    </span>
                    <p className="text-base font-black text-slate-900">
                      {currentArea.duracaoCompleta} desde o último batismo
                    </p>
                    <p className="text-xs text-slate-600">
                      Data do último batismo registrado: <strong>{currentArea.ultimoBatismoBR}</strong> • Datas marcadas atuais: <strong>{currentArea.comDataBatismo}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setElderClerkOpen(true);
                      askReadOnlyAI(`Analise os indicadores da área ${currentArea.area} (${currentArea.zona}) e compare com a média da zona.`);
                    }}
                    className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-xl text-xs font-extrabold transition"
                  >
                    <ElderClerkCharacter pose="pointing" className="w-9 h-9" />
                    <span>Pedir análise ao Elder CLERK</span>
                  </button>
                </div>

                {/* Visitantes de 1ª Vez desta Área */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-extrabold text-slate-800 mb-1.5">
                    Visitantes de 1ª Vez na Igreja ({currentArea.visitantes1aVez.length})
                  </p>
                  {currentArea.visitantes1aVez.length === 0 ? (
                    <p className="text-xs text-slate-500">Nenhum visitante de 1ª vez registrado recentemente.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {currentArea.visitantes1aVez.map((v, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* LINHAS DE TENDÊNCIA DE TODOS OS INDICADORES (RODAPÉ DO PAINEL) */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Tendências Gerais • {PERIOD_LABELS[period].full}
                  </p>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Linhas de Tendência de Todos os Indicadores
                  </h3>
                </div>
                <button
                  onClick={() => setActiveTab('charts')}
                  className="text-xs font-extrabold text-sky-700 hover:underline"
                >
                  Abrir explorador completo →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  {
                    key: 'novosPesquisadores',
                    label: 'Novos Pesquisadores',
                    value: scopedMetrics.novosPesquisadores,
                    color: '#0f2942',
                    factors: [0.76, 0.83, 0.81, 0.91, 0.96, 1.0],
                  },
                  {
                    key: 'licoes',
                    label: 'Lições Ensinadas',
                    value: scopedMetrics.licoes,
                    color: '#4f46e5',
                    factors: [0.78, 0.84, 0.87, 0.9, 0.95, 1.0],
                  },
                  {
                    key: 'licoesComMembro',
                    label: 'Lições com Membro',
                    value: scopedMetrics.licoesComMembro,
                    color: '#6366f1',
                    factors: [0.7, 0.79, 0.84, 0.88, 0.94, 1.0],
                  },
                  {
                    key: 'comDataBatismo',
                    label: 'Datas Batismais Marcadas',
                    value: scopedMetrics.comDataBatismo,
                    color: '#d97706',
                    factors: [0.72, 0.76, 0.85, 0.89, 0.93, 1.0],
                  },
                  {
                    key: 'naSacramental',
                    label: 'Visitantes na Sacramental',
                    value: scopedMetrics.naSacramental,
                    color: '#0284c7',
                    factors: [0.74, 0.82, 0.79, 0.9, 0.97, 1.0],
                  },
                  {
                    key: 'batismosMes',
                    label: `Batismos (${PERIOD_LABELS[period].label})`,
                    value: scopedMetrics.batismosMes,
                    color: '#059669',
                    factors: [0.68, 0.75, 0.82, 0.86, 0.95, 1.0],
                  },
                ].map((item) => {
                  const series = item.factors.map((f, idx) =>
                    idx === item.factors.length - 1 ? item.value : Math.max(0, Math.round(Math.max(1, item.value) * f))
                  );
                  const maxVal = Math.max(...series, 1);
                  const width = 180;
                  const height = 44;
                  const points = series
                    .map((val, idx) => {
                      const x = (idx / (series.length - 1)) * (width - 8) + 4;
                      const y = height - 6 - (val / maxVal) * (height - 14);
                      return `${x},${y}`;
                    })
                    .join(' ');
                  const deltaPct =
                    series[0] > 0 ? Math.round(((series[series.length - 1] - series[0]) / series[0]) * 100) : 0;

                  return (
                    <div
                      key={item.key}
                      onClick={() => {
                        if (METRIC_META[item.key]) setChartMetric(item.key);
                        setChartType('trend');
                        setActiveTab('charts');
                      }}
                      className="p-3 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:border-sky-400 cursor-pointer transition space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-700 truncate">{item.label}</span>
                        <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          {deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`}
                        </span>
                      </div>
                      <div className="flex items-end justify-between gap-2">
                        <span className="text-xl font-black text-slate-900 leading-none">{item.value}</span>
                        <svg viewBox={`0 0 ${width} ${height}`} className="w-28 h-9 shrink-0">
                          <polyline
                            fill="none"
                            stroke={item.color}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={points}
                          />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 2: RASTREADOR "SEM BATISMO"
           ========================================== */}
        {activeTab === 'drought' && (
          <div className="space-y-4">
            {/* Resumo das Faixas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3.5">
                <p className="text-[11px] font-extrabold text-rose-700 uppercase">Crítico (90+ dias)</p>
                <p className="text-2xl font-black text-rose-900 mt-1">{missionDroughtStats.c90}</p>
                <p className="text-[11px] text-rose-700">0 datas: {missionDroughtStats.criticalZeroDates} áreas</p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
                <p className="text-[11px] font-extrabold text-amber-800 uppercase">Atenção (60–89d)</p>
                <p className="text-2xl font-black text-amber-950 mt-1">{missionDroughtStats.c60_89}</p>
                <p className="text-[11px] text-amber-800">Total 60+: {missionDroughtStats.total60Plus}</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-3.5">
                <p className="text-[11px] font-extrabold text-yellow-800 uppercase">Observação (30–59d)</p>
                <p className="text-2xl font-black text-yellow-950 mt-1">{missionDroughtStats.c30_59}</p>
                <p className="text-[11px] text-yellow-800">Acompanhamento</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
                <p className="text-[11px] font-extrabold text-emerald-800 uppercase">Recente (&lt; 30d)</p>
                <p className="text-2xl font-black text-emerald-950 mt-1">{missionDroughtStats.cRecent}</p>
                <p className="text-[11px] text-emerald-800">Batismo recente</p>
              </div>
            </div>

            {/* Filtros */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setDroughtViewMode('area')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold ${
                      droughtViewMode === 'area' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Por Área ({enrichedAreas.length})
                  </button>
                  <button
                    onClick={() => setDroughtViewMode('unit')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1 ${
                      droughtViewMode === 'unit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" /> Agrupado por Ala ({groupedUnitsDrought.length})
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { id: 'all', label: 'Todas' },
                    { id: '30', label: '30+ dias' },
                    { id: '60', label: '60+ dias' },
                    { id: '90', label: '90+ dias' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setDroughtThreshold(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        droughtThreshold === f.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                  <button
                    onClick={() => setDroughtOnlyZeroDates((v) => !v)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                      droughtOnlyZeroDates
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    0 Datas Marcadas
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={droughtSearch}
                  onChange={(e) => setDroughtSearch(e.target.value)}
                  placeholder="Filtrar área, dupla ou distrito..."
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50"
                />
                <select
                  value={droughtZoneFilter}
                  onChange={(e) => setDroughtZoneFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                >
                  <option value="all">Todas as 10 Zonas</option>
                  {zones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Lista de Resultados */}
            <div className="space-y-2.5">
              {filteredDroughtItems.map((item) => {
                const isUnit = droughtViewMode === 'unit';
                const title = isUnit ? item.unitName : item.area;
                const areaIdForAction = isUnit ? item.primaryAreaId : item.id;
                return (
                  <div
                    key={isUnit ? item.unitKey : item.id}
                    className={`bg-white rounded-2xl p-4 border ${item.tier.cardBorder} shadow-xs flex items-center justify-between gap-3 flex-wrap`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => selectAreaLevel(areaIdForAction)}
                          className="text-sm font-black text-slate-900 hover:text-blue-700 underline-offset-2 hover:underline"
                        >
                          {title}
                        </button>
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-900 text-[10px] font-bold border border-blue-200">
                          {item.zona}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${item.tier.badgeBg}`}>
                          Há {item.diasSemBatismo} dias ({item.mesesEDiasTexto})
                        </span>
                        {item.criticaSemData && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white">
                            60+ dias • 0 datas
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">
                        {isUnit
                          ? `${item.areas.length} dupla(s) na ala • Último batismo da unidade: ${item.ultimoBatismoBR} • Datas marcadas: ${item.comDataBatismo}`
                          : `${item.dupla} (${item.compType}) • ${item.distrito} • Último: ${item.ultimoBatismoBR} • Datas: ${item.comDataBatismo}`}
                      </p>
                    </div>

                    <button
                      onClick={() => openWhatsAppSupportForArea(areaIdForAction, 'dupla')}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 transition"
                    >
                      <Phone className="w-3.5 h-3.5" /> Apoiar via WhatsApp
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 3: EXPLORADOR DE GRÁFICOS SIMPLIFICADO
           ========================================== */}
        {activeTab === 'charts' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
              {/* Seletor dos 5 Tipos de Gráfico */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { id: 'compare', label: 'Comparação' },
                  { id: 'trend', label: `Tendência (${PERIOD_LABELS[period].label})` },
                  { id: 'funnel', label: 'Funil PME' },
                  { id: 'drought_rank', label: 'Tempo s/ Batismo' },
                  { id: 'goals', label: 'Metas por Zona' },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setChartType(c.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                      chartType === c.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Seletor de Indicador quando aplicável */}
              {(chartType === 'compare' || chartType === 'trend') && (
                <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-500 mr-1 flex items-center gap-1">
                    <Filter className="w-3 h-3" /> Indicador:
                  </span>
                  {Object.entries(METRIC_META).map(([k, info]) => (
                    <button
                      key={k}
                      onClick={() => setChartMetric(k)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                        chartMetric === k
                          ? 'bg-blue-50 text-blue-900 border-blue-300 font-extrabold'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {info.short}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
              {renderChartContent()}
            </div>
          </div>
        )}

        {/* ==========================================
            ABA 4: CENTRAL WHATSAPP (CONTA PRÓPRIA DO APP)
           ========================================== */}
        {activeTab === 'whatsapp' && (
          <div className="space-y-4">
            {/* Cabeçalho da Conta Própria Conectada */}
            <div className="bg-emerald-900 text-white rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-extrabold">{waAccountName}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-400 text-emerald-950">
                      Conta Oficial Online
                    </span>
                  </div>
                  <p className="text-xs text-emerald-200">{waAccountPhone} • Disparos automáticos e enquetes</p>
                </div>
              </div>

              <button
                onClick={() => setWaAccountModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Settings className="w-3.5 h-3.5" /> Configurar Conta
              </button>
            </div>

            {/* Modos de Disparo */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto">
                {[
                  { id: 'drought_support', label: 'Apoiar Área s/ Batismo' },
                  { id: 'daily_summaries', label: `Resumos (${PERIOD_LABELS[period].label}) APs & ZLs` },
                  { id: 'extra_polls', label: 'Enquetes Extras WhatsApp' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setWaMode(m.id);
                      setWaMessageOverride('');
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                      waMode === m.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {waMode === 'drought_support' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Área / Dupla</label>
                    <select
                      value={waSelectedDroughtAreaId}
                      onChange={(e) => {
                        setWaSelectedDroughtAreaId(e.target.value);
                        setWaMessageOverride('');
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                    >
                      {[...enrichedAreas]
                        .sort((a, b) => b.diasSemBatismo - a.diasSemBatismo)
                        .map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.area} ({a.zonaCurta}) — {a.diasSemBatismo}d s/ batismo
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Destinatário</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setWaDroughtTargetRole('dupla');
                          setWaMessageOverride('');
                        }}
                        className={`py-2 rounded-xl text-xs font-extrabold border ${
                          waDroughtTargetRole === 'dupla'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        Direto p/ a Dupla
                      </button>
                      <button
                        onClick={() => {
                          setWaDroughtTargetRole('zl');
                          setWaMessageOverride('');
                        }}
                        className={`py-2 rounded-xl text-xs font-extrabold border ${
                          waDroughtTargetRole === 'zl'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        Líderes de Zona (ZL)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {waMode === 'daily_summaries' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Público do Relatório</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setWaSummaryAudience('aps');
                          setWaMessageOverride('');
                        }}
                        className={`py-2 rounded-xl text-xs font-extrabold border ${
                          waSummaryAudience === 'aps'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        APs (10 Zonas)
                      </button>
                      <button
                        onClick={() => {
                          setWaSummaryAudience('zl');
                          setWaMessageOverride('');
                        }}
                        className={`py-2 rounded-xl text-xs font-extrabold border ${
                          waSummaryAudience === 'zl'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        Líderes de Zona
                      </button>
                    </div>
                  </div>

                  {waSummaryAudience === 'zl' && (
                    <div>
                      <label className="text-xs font-bold text-slate-600 block mb-1">Selecionar Zona</label>
                      <select
                        value={waSummaryZoneId}
                        onChange={(e) => {
                          setWaSummaryZoneId(e.target.value);
                          setWaMessageOverride('');
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                      >
                        {zones.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              )}

              {waMode === 'extra_polls' ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">
                      Pergunta da Enquete para as {enrichedAreas.length} Duplas
                    </label>
                    <input
                      type="text"
                      value={waPollQuestion}
                      onChange={(e) => setWaPollQuestion(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {waPollOptions.map((opt, idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const next = [...waPollOptions];
                          next[idx] = e.target.value;
                          setWaPollOptions(next);
                        }}
                        placeholder={`Opção ${idx + 1}`}
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">
                    Pré-visualização da Mensagem (editável)
                  </label>
                  <textarea
                    rows={7}
                    value={generatedWaPreview}
                    onChange={(e) => setWaMessageOverride(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 bg-emerald-50/40 text-xs font-medium text-slate-800 leading-relaxed"
                  />
                </div>
              )}

              <button
                onClick={handleSendWhatsAppAction}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition"
              >
                {waMode === 'extra_polls' ? <Vote className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                <span>
                  {waMode === 'extra_polls'
                    ? `Disparar Enquete Oficial para ${enrichedAreas.length} Duplas`
                    : `Enviar Mensagem pela Conta Oficial (${waAccountName})`}
                </span>
              </button>
            </div>

            {/* Histórico de Enquetes e Disparos */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Últimos Disparos da Conta Oficial
              </h4>
              {waDispatchLog.map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-slate-900">{log.recipient}</span>
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCheck className="w-3.5 h-3.5" /> {log.time} • {log.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{log.preview}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ==========================================
          MODAL GOOGLE SHEETS & EDIÇÃO DAS 10 ZONAS
         ========================================== */}
      {sheetModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">Base Google Sheets & Zonas</h3>
              <button
                onClick={() => setSheetModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setSheetModalTab('sheets')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-extrabold ${
                  sheetModalTab === 'sheets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Google Sheets (102 Áreas)
              </button>
              <button
                onClick={() => setSheetModalTab('zones')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-extrabold ${
                  sheetModalTab === 'zones' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Editar Nomes das Zonas ({zones.length})
              </button>
            </div>

            {sheetModalTab === 'sheets' ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Baixe a planilha modelo já preenchida com as <strong>102 áreas da Missão Brasil Curitiba Sul</strong> (colunas de Dia, Semana e Mês) ou cole abaixo o link CSV publicado do Google Sheets.
                </p>

                <button
                  onClick={handleDownloadCsvTemplate102}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4 text-blue-700" />
                  Baixar Planilha Modelo com as 102 Áreas (.csv)
                </button>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Link CSV Publicado do Google Sheets (opcional)
                  </label>
                  <input
                    type="url"
                    value={sheetUrl}
                    onChange={(e) => setSheetUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50"
                  />
                </div>

                {sheetStatus.error && (
                  <p className="text-xs font-bold text-rose-600 bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                    {sheetStatus.error}
                  </p>
                )}

                <button
                  onClick={handleSyncGoogleSheets}
                  disabled={sheetStatus.syncing}
                  className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition"
                >
                  <RefreshCw className={`w-4 h-4 ${sheetStatus.syncing ? 'animate-spin' : ''}`} />
                  {sheetStatus.syncing ? 'Sincronizando...' : 'Sincronizar Base PME Agora'}
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {zones.map((z) => (
                  <div key={z.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Edit3 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <input
                        type="text"
                        value={z.name}
                        onChange={(e) => handleRenameZone(z.id, e.target.value)}
                        className="w-full text-xs font-extrabold bg-white px-2.5 py-1.5 rounded-lg border border-slate-200"
                      />
                    </div>
                    <input
                      type="text"
                      value={z.leaders}
                      onChange={(e) => handleRenameZoneLeaders(z.id, e.target.value)}
                      placeholder="Líderes de Zona"
                      className="w-full text-[11px] bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL CONFIGURAR CONTA WHATSAPP */}
      {waAccountModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">Conta Oficial WhatsApp do App</h3>
              <button
                onClick={() => setWaAccountModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Nome Exibido nos Relatórios</label>
              <input
                type="text"
                value={waAccountName}
                onChange={(e) => setWaAccountName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Número Dedicado da Missão</label>
              <input
                type="text"
                value={waAccountPhone}
                onChange={(e) => setWaAccountPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              />
            </div>
            <button
              onClick={() => {
                setWaAccountModalOpen(false);
                showToast('Conta oficial WhatsApp atualizada!');
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
            >
              Salvar Configuração
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          POSIÇÃO 3: BOLHA FLUTUANTE DO ELDER CLERK + CHAT DRAWER SOMENTE LEITURA
          Pode alternar canto direito/esquerdo e trocar entre as 5 poses Streetwear/Comic
         ========================================== */}
      {elderClerkOpen && (
        <div
          className={`fixed bottom-24 ${
            elderClerkCorner === 'right' ? 'right-4' : 'left-4'
          } z-50 w-[calc(100vw-2rem)] sm:w-[410px] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[76vh]`}
        >
          {/* Cabeçalho do Chat Elder CLERK */}
          <div className="bg-slate-900 text-white p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <ElderClerkCharacter pose={activeClerkPose} className="w-12 h-12 shrink-0" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-black tracking-tight">Elder CLERK</h4>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" /> Somente Leitura
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Corrente BAPTIZE • 10 Zonas & 102 Áreas na memória
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setElderClerkCorner(elderClerkCorner === 'right' ? 'left' : 'right')}
                  title="Mover bolha de canto (Esquerda / Direita)"
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300"
                >
                  {elderClerkCorner === 'right' ? '← Esq' : 'Dir →'}
                </button>
                <button
                  onClick={() => setElderClerkOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Seletor das 5 Poses do Elder CLERK */}
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              <button
                onClick={() => setElderClerkPoseOverride(null)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold whitespace-nowrap ${
                  elderClerkPoseOverride === null
                    ? 'bg-sky-400 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Auto
              </button>
              {ELDER_CLERK_POSES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setElderClerkPoseOverride(p.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap ${
                    elderClerkPoseOverride === p.id
                      ? 'bg-sky-400 text-slate-950 font-extrabold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de Mensagens com Poses Reativas */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50">
            {aiMessages.map((m, idx) => {
              const msgPose =
                idx === 0 ? 'wave' : m.text.includes('Somente Leitura') ? 'confident' : 'pointing';
              return (
                <div
                  key={idx}
                  className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <ElderClerkCharacter pose={msgPose} className="w-8 h-8 shrink-0 mb-0.5" />
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-slate-900 text-white rounded-br-xs font-medium'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-2xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}

            {aiLoading && (
              <div className="flex items-center gap-2">
                <ElderClerkCharacter pose="thinking" className="w-8 h-8 shrink-0" />
                <div className="bg-white border border-slate-200 rounded-2xl px-3.5 py-2 text-xs text-slate-500 font-bold">
                  Elder CLERK está analisando as 102 áreas...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Sugestões Rápidas */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto">
            {[
              'Áreas 90+ dias sem batizar e c/ 0 datas',
              'Comparar as 10 zonas nesta semana',
              'Como estão Paranaguá, Guarapuava e União?',
            ].map((sug, i) => (
              <button
                key={i}
                onClick={() => askReadOnlyAI(sug)}
                className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-900 text-[11px] font-bold text-slate-700 whitespace-nowrap transition"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Campo de Pergunta */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askReadOnlyAI();
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder="Pergunte qualquer número ao Elder CLERK..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-100 text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400"
            />
            <button
              type="submit"
              disabled={!aiInput.trim() || aiLoading}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Botão Flutuante (Bubble) do Elder CLERK */}
      <button
        onClick={() => setElderClerkOpen(!elderClerkOpen)}
        className={`fixed bottom-4 ${
          elderClerkCorner === 'right' ? 'right-4' : 'left-4'
        } z-50 group flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white pl-1.5 pr-3.5 py-1.5 rounded-full shadow-2xl border-2 border-sky-400/80 transition-all hover:scale-105`}
      >
        <ElderClerkCharacter pose={activeClerkPose} className="w-12 h-12" />
        <div className="text-left">
          <p className="text-xs font-black leading-none tracking-tight flex items-center gap-1">
            <span>Elder CLERK</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
          </p>
          <p className="text-[10px] text-sky-300 font-bold mt-0.5">
            {elderClerkOpen ? 'Fechar chat' : 'Perguntar IA'}
          </p>
        </div>
      </button>
    </div>
  );
}
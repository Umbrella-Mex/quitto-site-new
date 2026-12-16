import { useEffect, useId, useRef, useState } from 'react'
import Landing from './Landing'

const asset = (name: string) => `${import.meta.env.BASE_URL}campanha/${name}`
const posterFonts = [
  { family: 'Fraunces', file: 'fraunces.woff2', style: 'normal', weight: '600 750' },
  { family: 'Fraunces', file: 'fraunces-italic.woff2', style: 'italic', weight: '500 700' },
  { family: 'IBM Plex Sans', file: 'ibm-plex-sans.woff2', style: 'normal', weight: '400 700' },
] as const
const posterPalettes = {
  dark: { accent: '#9aebfc', top: '#102744', mid: '#1d426c', transition: '#31547a', base: '#527295', ink: '#f5fbfc', copy: '#e0edf7', shadow: .56 },
  light: { accent: '#075b77', bg: '#f3f8fc', glow: '#cee7f8', ink: '#112943', copy: '#294863', ornament: '#5186ad', shadow: .28 },
} as const
const editions = [
  { id: 'light', label: 'Fundo claro', filename: 'claro', swatch: posterPalettes.light.bg },
  { id: 'dark', label: 'Fundo escuro', filename: 'escuro', swatch: posterPalettes.dark.top },
] as const
type Edition = (typeof editions)[number]

const analysisPost = { id: 'analises', name: 'Análises', label: 'ANÁLISE FINANCEIRA', title: ['Saiba onde', 'ajustar seus gastos.'], lines: ['Descubra quais categorias', 'pesam mais no orçamento.'], feature: 'Análise por categoria', icon: 'chart' } as const

const posts = [
  { id: 'inicio', name: 'Visão geral', label: 'FINANÇAS PESSOAIS', title: ['Suas finanças', 'em um só lugar.'], lines: ['Acompanhe o saldo do mês', 'e veja o que vem pela frente.'], feature: 'Resumo do mês', icon: 'grid' },
  { id: 'contas', name: 'Contas', label: 'CONTAS A PAGAR', title: ['Vencimentos', 'sempre à vista.'], lines: ['Veja o que já pagou e o que', 'ainda precisa pagar.'], feature: 'Filtros por status', icon: 'check' },
  { id: 'gastos', name: 'Gastos', label: 'REGISTRO DE GASTOS', title: ['Registre os gastos', 'do dia.'], lines: ['Da farmácia ao transporte,', 'acompanhe suas despesas.'], feature: 'Histórico de despesas', icon: 'wallet' },
  { id: 'graficos', name: 'Ver o mês', label: 'PANORAMA DO MÊS', title: ['Para onde vai', 'seu dinheiro?'], lines: ['Compare o que entrou com', 'o que você gastou no mês.'], feature: 'Renda e gastos lado a lado', icon: 'chart' },
  { id: 'faturas', name: 'Faturas', label: 'FATURAS DO CARTÃO', title: ['Entenda melhor', 'sua fatura.'], lines: ['Veja quanto cada categoria', 'representa no total do cartão.'], feature: 'Fatura por categoria', icon: 'wallet' },
  { id: 'voz', name: 'Assistente de voz', label: 'ASSISTENTE DE VOZ', title: ['Registre gastos', 'por voz.'], lines: ['Diga o valor e onde gastou.', 'O app anota para você.'], feature: 'Comandos em português', icon: 'mic' },
  { id: 'metas', name: 'Metas', label: 'METAS FINANCEIRAS', title: ['Veja sua meta', 'ganhar forma.'], lines: ['Confira quanto já guardou', 'e quanto falta para chegar lá.'], feature: 'Progresso das metas', icon: 'check' },
  analysisPost,
  { id: 'orcamento', name: 'Orçamento', label: 'ORÇAMENTO', title: ['Planeje melhor', 'seu mês.'], lines: ['Compare o que entra e sai', 'antes de definir seus limites.'], feature: 'Limites por categoria', icon: 'wallet' },
  { id: 'importacao', name: 'Importação de documentos', label: 'IMPORTAÇÃO', title: ['Importe contas', 'e documentos.'], lines: ['Traga contas, faturas, boletos', 'e comprovantes para o app.'], feature: 'Documentos em um só lugar', icon: 'file', illustration: 'import' },
  { id: 'privacidade', name: 'Privacidade dos dados', label: 'PRIVACIDADE', title: ['Seus registros', 'no aparelho.'], lines: ['Contas e comprovantes ficam', 'armazenados no aparelho.'], feature: 'Sem sincronização automática', icon: 'shield', illustration: 'privacy' },
] as const

type Post = (typeof posts)[number]
const lightTitleLines: Record<Post['id'], readonly string[]> = {
  inicio: ['Suas finanças', 'em um só', 'lugar.'],
  contas: ['Vencimentos', 'sempre', 'à vista.'],
  gastos: ['Registre', 'os gastos', 'do dia.'],
  graficos: ['Para onde', 'vai seu', 'dinheiro?'],
  faturas: ['Entenda', 'melhor', 'sua fatura.'],
  voz: ['Registre', 'gastos', 'por voz.'],
  metas: ['Veja sua', 'meta ganhar', 'forma.'],
  analises: ['Saiba onde', 'ajustar seus', 'gastos.'],
  orcamento: ['Planeje', 'melhor', 'seu mês.'],
  importacao: ['Importe', 'contas e', 'documentos.'],
  privacidade: ['Seus registros', 'no seu', 'aparelho.'],
}
const width = 1080
const height = 1350
const screenWidth = 420
const screenHeight = screenWidth * 2712 / 1220
const phoneWidth = screenWidth + 24
const phoneHeight = screenHeight + 24
const phonePose = 'matrix(.87 .025 -.27 .70 631 555)'
const indexLabel = (index: number) => String(index + 1).padStart(2, '0')
const control = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg px-4 text-sm font-extrabold transition-colors'

const glyphs: Record<string, React.ReactNode> = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></>,
  expand: <><path d="M14 4h6v6m-10 10H4v-6M20 4l-6 6M4 20l6-6"/></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  wallet: <path d="M20 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v10H6a2 2 0 0 1-2-2V6m17 9h-5a2 2 0 0 1 0-4h5"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  chart: <path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/></>,
  file: <path d="M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9l-6-6Zm0 0v6h6m-7 3v5m-2-2 2 2 2-2"/>,
  shield: <path d="M12 22s7-3 7-10V6l-7-4-7 4v6c0 7 7 10 7 10Zm-3-10 2 2 4-4"/>,
  left: <path d="m15 18-6-6 6-6"/>,
  right: <path d="m9 18 6-6-6-6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
}

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{glyphs[name]}</svg>
}

function Brand({ small = false }: { small?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <span className="inline-flex items-center gap-2.5">
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white text-sm font-extrabold text-[#006243] ${small ? 'size-7' : 'size-9'}`}>
      {failed ? 'Q' : <img src={asset('marca.webp')} alt="" width="36" height="36" onError={() => setFailed(true)}/>}
    </span>
    <span className={`font-extrabold tracking-[-0.045em] ${small ? 'text-base' : 'text-xl'}`}>Quitto<span className="text-mint">Pay</span></span>
  </span>
}

function PhoneScreen({ post, screenW, screenH }: { post: Post; screenW: number; screenH: number }) {
  if (!('illustration' in post)) return <>
    <rect x="12" y="12" width={screenW} height={screenH} fill="#192f3e"/>
    <text x={12 + screenW / 2} y={12 + screenH / 2} textAnchor="middle" fill="#f5fbfc" fontSize="24" fontWeight="700">{post.name}</text>
    <image href={`${asset(`${post.id}.webp`)}?colecao=2`} x="12" y="12" width={screenW} height={screenH} preserveAspectRatio="xMidYMid meet"/>
  </>

  const importing = post.illustration === 'import'
  return <svg x="12" y="12" width={screenW} height={screenH} viewBox="0 0 410 912" fontFamily="'IBM Plex Sans', Arial, sans-serif">
    <rect width="410" height="912" fill="#102439"/>
    <path d="M45 94h320M45 816h320" stroke="#36556b" strokeWidth="2"/>
    <rect x="168" y="27" width="74" height="8" rx="4" fill="#537086"/>
    <text x="205" y="151" textAnchor="middle" fill="#cbe9fa" fontSize="24" fontWeight="600">{importing ? 'Documentos' : 'Privacidade'}</text>
    {importing ? <>
      <rect x="132" y="204" width="146" height="146" rx="30" fill="#173c55" stroke="#426979" strokeWidth="2"/>
      <svg x="160" y="232" width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#9ceaff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{glyphs.file}</svg>
      {['Contas', 'Faturas', 'Boletos', 'Comprovantes'].map((label, index) => <g key={label} transform={`translate(38 ${402 + index * 88})`}>
        <rect width="334" height="66" rx="14" fill="#1b354b" stroke="#3e6076" strokeWidth="2"/>
        <path d="M23 20h15l7 7v19H23Zm15 0v8h7" fill="none" stroke="#9ceaff" strokeWidth="2" strokeLinejoin="round"/>
        <text x="62" y="43" fill="#f5fbff" fontSize="26" fontWeight="500">{label}</text>
      </g>)}
    </> : <>
      <rect x="46" y="244" width="318" height="318" rx="39" fill="#173c55" stroke="#426979" strokeWidth="2"/>
      <path d="M79 333v-43h43m166 0h43v43m0 140v43h-43m-166 0H79v-43" fill="none" stroke="#6291ab" strokeWidth="3" strokeLinecap="round"/>
      <svg x="111" y="311" width="188" height="188" viewBox="0 0 24 24" fill="none" stroke="#9ceaff" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{glyphs.shield}</svg>
      <text x="205" y="639" textAnchor="middle" fill="#f5fbff" fontSize="30" fontWeight="600">Registros no aparelho</text>
      <text x="205" y="684" textAnchor="middle" fill="#cbe9fa" fontSize="24">Armazenamento local</text>
    </>}
    <rect x="156" y="857" width="98" height="6" rx="3" fill="#6c889d"/>
  </svg>
}

function LightPoster({ post }: { post: Post }) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (suffix: string) => `${key}-${suffix}`
  const url = (suffix: string) => `url(#${id(suffix)})`
  const { accent, bg, glow, ink, copy, ornament, shadow } = posterPalettes.light
  const title = lightTitleLines[post.id]
  const screenW = 410
  const screenH = screenW * 2712 / 1220
  const frameW = screenW + 24
  const frameH = screenH + 24
  return <svg data-poster={post.id} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden="true" fontFamily="'IBM Plex Sans', Arial, sans-serif">
    <defs>
      <radialGradient id={id('bg')} cx="78%" cy="76%" r="80%">
        <stop stopColor={glow}/><stop offset="1" stopColor={bg}/>
      </radialGradient>
      <linearGradient id={id('fade')} x1="0" x2="0" y1="0" y2="1">
        <stop stopColor={bg} stopOpacity="0"/><stop offset=".83" stopColor={bg}/>
      </linearGradient>
      <linearGradient id={id('edge')} x2="1" y2="1"><stop stopColor={accent} stopOpacity=".7"/><stop offset=".48" stopColor="#2b4855"/><stop offset="1" stopColor="#0d1c25"/></linearGradient>
      <pattern id={id('grid')} width="75" height="75" patternUnits="userSpaceOnUse"><path d="M75 0H0v75" stroke={ornament} strokeOpacity=".13" fill="none" strokeWidth="2"/></pattern>
      <clipPath id={id('screen')}><rect x="12" y="12" width={screenW} height={screenH} rx="32"/></clipPath>
      <filter id={id('shadow')} x="-30%" y="-20%" width="160%" height="145%"><feDropShadow dx="0" dy="20" stdDeviation="22" floodColor="#02080e" floodOpacity={shadow}/></filter>
    </defs>
    <rect width={width} height={height} fill={url('bg')}/>
    <rect y="560" width={width} height="730" fill={url('grid')}/>
    <path d="M0 1020l245-180 230 65 256-238 349-105" stroke={ornament} strokeOpacity=".52" strokeWidth="3" fill="none"/>
    <rect y="1080" width={width} height="270" fill={url('fade')}/>
    <circle cx="76" cy="309" r="7" fill={accent}/>
    <text x="96" y="317" fontSize="23" fontWeight="600" letterSpacing="3.6" fill={accent}>{post.label}</text>
    {title.map((line, lineIndex) => {
      const emphasis = lineIndex === title.length - 1
      return <text key={line} x="64" y={419 + lineIndex * 85} fontFamily="Fraunces, Georgia, serif" fontSize={emphasis ? 78 : 72} fontStyle={emphasis ? 'italic' : 'normal'} fontWeight={emphasis ? 560 : 640} letterSpacing={emphasis ? -2 : -2.7} fill={emphasis ? accent : ink}>{line}</text>
    })}
    <text x="68" y="668" fontSize="32" fontWeight="400" fill={copy}>{post.lines[0]}<tspan x="68" dy="43">{post.lines[1]}</tspan></text>
    <g transform={`translate(555 218) rotate(-3 ${frameW / 2} ${frameH / 2})`}>
      <rect width={frameW} height={frameH} rx="43" fill="#07121e" stroke={url('edge')} strokeWidth="3" filter={url('shadow')}/>
      <g clipPath={url('screen')}>
        <PhoneScreen post={post} screenW={screenW} screenH={screenH}/>
      </g>
    </g>
    <g transform="translate(68 807)">
      <path d="M0 0h365" stroke={accent} strokeOpacity=".4" strokeWidth="2"/>
      <rect x="0" y="23" width="48" height="48" rx="12" fill={bg} stroke={accent} strokeWidth="2"/>
      <svg x="12" y="35" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{glyphs[post.icon]}</svg>
      <text x="64" y="55" fill={accent} fontSize="26" fontWeight="600">{post.feature}</text>
    </g>
  </svg>
}

function Poster({ post, edition }: { post: Post; edition: Edition['id'] }) {
  return edition === 'light' ? <LightPoster post={post}/> : <DarkPoster post={post}/>
}

function DarkPoster({ post }: { post: Post }) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (suffix: string) => `${key}-${suffix}`
  const url = (suffix: string) => `url(#${id(suffix)})`
  const { accent, top, mid, transition, base, ink, copy, shadow } = posterPalettes.dark
  return <svg data-poster={post.id} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden="true" fontFamily="'IBM Plex Sans', Arial, sans-serif">
    <defs>
      <linearGradient id={id('bg')} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop stopColor={top}/><stop offset=".43" stopColor={mid}/><stop offset=".72" stopColor={transition}/><stop offset="1" stopColor={base}/>
      </linearGradient>
      <linearGradient id={id('edge')} x1="0%" y1="0%" x2="100%" y2="100%"><stop stopColor="#b9d1e0"/><stop offset=".48" stopColor="#526d83"/><stop offset="1" stopColor="#283b50"/></linearGradient>
      <linearGradient id={id('rail')} x1="0%" y1="0%" x2="0%" y2="100%"><stop stopColor="#557488"/><stop offset=".20" stopColor="#a5bbcb"/><stop offset=".51" stopColor="#516e87"/><stop offset="1" stopColor="#1e2d40"/></linearGradient>
      <clipPath id={id('screen')}><rect x="12" y="12" width={screenWidth} height={screenHeight} rx="29"/></clipPath>
      <filter id={id('shadow')} x="-35%" y="-20%" width="170%" height="145%"><feDropShadow dx="0" dy="22" stdDeviation="25" floodColor="#061424" floodOpacity={shadow}/></filter>
    </defs>
    <rect width={width} height={height} fill={url('bg')}/>
    <path d="M103 113h36" stroke={accent} strokeWidth="4" strokeLinecap="round"/>
    <text x="154" y="121" fontSize="23" fontWeight="600" letterSpacing="3.1" fill={accent}>{post.label}</text>
    {post.title.map((line, lineIndex) => {
      const emphasis = lineIndex === post.title.length - 1
      return <text key={line} x="98" y={240 + lineIndex * 96} fontFamily="Fraunces, Georgia, serif" fontSize={emphasis ? 96 : 90} fontStyle={emphasis ? 'italic' : 'normal'} fontWeight={emphasis ? 560 : 640} letterSpacing={emphasis ? -3.4 : -4.2} fill={emphasis ? accent : ink}>{line}</text>
    })}
    <text x="103" y="420" fontSize="34" fontWeight="400" fill={copy}>{post.lines[0]}<tspan x="103" dy="46">{post.lines[1]}</tspan></text>
    <g transform="translate(103 517)">
      <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{glyphs[post.icon]}</svg>
      <text x="42" y="23" fill={ink} fontSize="28" fontWeight="500">{post.feature}</text>
    </g>
    <g transform={phonePose}>
      <rect x="24" y="10" width={phoneWidth} height={phoneHeight} rx="41" fill={url('rail')} stroke="#324c64" strokeWidth="3" filter={url('shadow')}/>
      <path d={`M${phoneWidth + 11} 211v61m0 25v47`} stroke="#233951" strokeWidth="9" strokeLinecap="round"/>
      <path d={`M${phoneWidth + 10} 213v55m0 32v40`} stroke="#adc4d4" strokeWidth="3" strokeLinecap="round"/>
      <rect width={phoneWidth} height={phoneHeight} rx="41" fill="#091522" stroke={url('edge')} strokeWidth="3"/>
      <g clipPath={url('screen')}>
        <PhoneScreen post={post} screenW={screenWidth} screenH={screenHeight}/>
      </g>
    </g>
  </svg>
}

function Orbit() {
  return <svg viewBox="0 0 410 245" aria-hidden="true" className="pointer-events-none absolute right-[-10px] top-1/2 hidden w-[35%] max-w-[426px] -translate-y-1/2 overflow-visible lg:block">
    <defs>
      <pattern id="orbit-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke="#22443e" strokeWidth="1" fill="none"/></pattern>
      <radialGradient id="orbit-mask"><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="orbit-grid-mask"><rect width="410" height="245" fill="url(#orbit-mask)"/></mask>
      <linearGradient id="orbit-line"><stop stopColor="#1a5646"/><stop offset="1" stopColor="#55efaf"/></linearGradient>
    </defs>
    <g mask="url(#orbit-grid-mask)"><rect width="410" height="245" fill="url(#orbit-grid)"/></g>
    {[43, 69, 95].map(r => <circle key={r} cx="247" cy="119" r={r} fill="none" stroke="#235348" strokeDasharray={r === 95 ? '3 6' : undefined}/>)}
    <path d="M24 200l77-27 47 10 73-64 56 16 75-85 37 0" fill="none" stroke="url(#orbit-line)" strokeWidth="2"/>
    <path d="M24 200l77-27 47 10 73-64 56 16 75-85 37 0" fill="none" stroke="#4beca6" opacity=".16" strokeWidth="9"/>
    <circle cx="221" cy="119" r="5" fill="#50e9aa"/>
    <circle cx="352" cy="50" r="6" fill="#50e9aa"/>
    <circle cx="352" cy="50" r="12" fill="none" stroke="#50e9aa" strokeOpacity=".45"/>
    <path d="M144 63h12m-6-6v12m177 130h12m-6-6v12" stroke="#559685"/>
  </svg>
}

async function dataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

const embeddedFiles = new Map<string, Promise<string>>()
function embed(path: string) {
  let promise = embeddedFiles.get(path)
  if (!promise) {
    promise = fetch(path).then(async res => {
      if (!res.ok) throw new Error('Arquivo não encontrado')
      return dataUrl(await res.blob())
    }).catch(error => { embeddedFiles.delete(path); throw error })
    embeddedFiles.set(path, promise)
  }
  return promise
}

const exportWidth = width * 2
const exportHeight = height * 2

async function makePng(post: Post) {
  const original = document.querySelector<SVGSVGElement>(`[data-gallery] [data-poster="${post.id}"]`)
  if (!original) throw new Error('Arte não encontrada')
  const svg = original.cloneNode(true) as SVGSVGElement
  svg.removeAttribute('class')
  svg.setAttribute('width', String(exportWidth))
  svg.setAttribute('height', String(exportHeight))
  const [fontRules] = await Promise.all([
    Promise.all(posterFonts.map(async ({ family, file, style, weight }) => {
      const data = await embed(asset(file))
      return `@font-face{font-family:'${family}';src:url(${data}) format('woff2');font-style:${style};font-weight:${weight};}`
    })),
    ...Array.from(svg.querySelectorAll('image')).map(async image => {
      const source = image.getAttribute('href')
      if (!source) throw new Error('Captura não encontrada')
      image.setAttribute('href', await embed(source))
    }),
  ])
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
  style.textContent = fontRules.join('\n')
  svg.prepend(style)
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = exportWidth
    canvas.height = exportHeight
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Exportação indisponível')
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, 0, 0, exportWidth, exportHeight)
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Não foi possível gerar o PNG')), 'image/png'))
  } finally { URL.revokeObjectURL(url) }
}

function save(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
}

const crcTable = Array.from({ length: 256 }, (_, i) => {
  let crc = i
  for (let bit = 0; bit < 8; bit++) crc = (crc & 1) ? (0xedb88320 ^ (crc >>> 1)) : crc >>> 1
  return crc
})

async function zip(files: { filename: string; blob: Blob }[]) {
  const body: BlobPart[] = [], directory: BlobPart[] = []
  let offset = 0, directorySize = 0
  for (const { filename, blob } of files) {
    const name = new TextEncoder().encode(filename)
    const bytes = new Uint8Array(await blob.arrayBuffer())
    const crc = (bytes.reduce((sum, byte) => (sum >>> 8) ^ crcTable[(sum ^ byte) & 255], -1) ^ -1) >>> 0
    const local = new Uint8Array(30 + name.length)
    const central = new Uint8Array(46 + name.length)
    const l = new DataView(local.buffer), c = new DataView(central.buffer)
    l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(12, 33, true)
    l.setUint32(14, crc, true); l.setUint32(18, bytes.length, true); l.setUint32(22, bytes.length, true); l.setUint16(26, name.length, true)
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(14, 33, true)
    c.setUint32(16, crc, true); c.setUint32(20, bytes.length, true); c.setUint32(24, bytes.length, true); c.setUint16(28, name.length, true); c.setUint32(42, offset, true)
    local.set(name, 30); central.set(name, 46)
    body.push(local, blob); directory.push(central)
    offset += local.length + bytes.length; directorySize += central.length
  }
  const end = new DataView(new ArrayBuffer(22))
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true)
  end.setUint32(12, directorySize, true); end.setUint32(16, offset, true)
  return new Blob([...body, ...directory, end.buffer], { type: 'application/zip' })
}

export default function App() {
  return new URLSearchParams(window.location.search).get('view') === 'estudio' ? <SocialStudio/> : <Landing/>
}

function SocialStudio() {
  const [edition, setEdition] = useState<Edition>(editions[0])
  const [active, setActive] = useState<number | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const post = active === null ? null : posts[active]
  const showing = active !== null

  useEffect(() => {
    if (showing && !dialog.current?.open) dialog.current?.showModal()
    if (!showing && dialog.current?.open) dialog.current.close()
  }, [showing])

  function closePreview() {
    setActive(null)
    trigger.current?.focus()
  }

  const changePost = (direction: number) => setActive(i => i === null ? i : (i + direction + posts.length) % posts.length)

  async function download(item?: Post) {
    if (busy) return
    setBusy(item?.id ?? 'all')
    setMessage('')
    try {
      const filename = (p: Post) => `quittopay-${indexLabel(posts.indexOf(p))}-${p.id}-${edition.filename}-alta.png`
      if (item) save(await makePng(item), filename(item))
      else {
        const files: { filename: string; blob: Blob }[] = []
        for (const p of posts) files.push({ filename: filename(p), blob: await makePng(p) })
        save(await zip(files), `quittopay-instagram-fundo-${edition.filename}-alta.zip`)
      }
      setMessage(item ? 'Download do post iniciado.' : 'Download da coleção iniciado.')
    } catch { setMessage('Não foi possível preparar o download. Tente novamente.') }
    finally { setBusy(null) }
  }

  return <div className="flex min-h-screen flex-col">
    <header className="border-b border-[#22313b] bg-[#0c151d]">
      <div className="mx-auto flex min-h-[76px] max-w-[1512px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8 xl:px-14">
        <div className="flex items-center gap-4"><a href={import.meta.env.BASE_URL} aria-label="Voltar ao site do QuittoPay" className="inline-flex min-h-11 items-center rounded-md"><Brand/></a><span className="hidden h-5 w-px bg-[#34444e] sm:block"/><span className="hidden text-sm font-semibold text-[#a9b8c3] sm:block">Estúdio Social</span></div>
        <button disabled={busy !== null} onClick={() => void download()} className={`${control} bg-mint text-[#07251c] hover:bg-[#88f5c8] disabled:cursor-wait disabled:bg-[#368b71]`}><Icon name="download"/>{busy === 'all' ? 'Preparando…' : `Baixar pacote ${edition.filename}`}</button>
      </div>
    </header>

    <main className="mx-auto w-full max-w-[1512px] flex-1 px-5 sm:px-8 xl:px-14">
      <section className="relative isolate py-11 sm:py-14 lg:pt-[60px] lg:pb-[58px]" aria-labelledby="hero-heading">
        <Orbit/>
        <div className="relative">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#245b4a] bg-[#10281f] px-3.5 py-2 text-xs font-extrabold tracking-[0.16em] text-[#78efba]"><Icon name="instagram" size={15}/> NOVA COLEÇÃO</p>
          <h1 id="hero-heading" className="mt-5 max-w-[950px] text-[clamp(2.55rem,6vw,5rem)] leading-[1.03] font-extrabold tracking-[-0.072em]">Posts para <span className="text-mint">Instagram<span className="text-[#a6f7d4]">.</span></span></h1>
          <p className="mt-5 max-w-[560px] text-base leading-7 font-medium text-[#afbfcb] sm:text-lg">Uma série para apresentar os recursos do QuittoPay com as telas reais do app.</p>
        </div>
      </section>

      <section data-gallery aria-labelledby="collection-heading" className="border-t border-[#263640] pt-6 pb-11">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
          <div><h2 id="collection-heading" className="text-[26px] leading-tight font-extrabold tracking-[-0.04em]">Posts da campanha</h2><p className="mt-1.5 text-sm font-medium text-[#a9b8c3]">{posts.length} artes por pacote · PNG {exportWidth} × {exportHeight} px</p></div>
          <div role="group" aria-label="Fundo dos posts" className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-[#2a3d49] bg-[#101b24] p-1">
            {editions.map(option => <button key={option.id} type="button" aria-pressed={edition.id === option.id} disabled={busy !== null} onClick={() => setEdition(option)} className={`${control} ${edition.id === option.id ? 'bg-[#273d4b] text-white ring-1 ring-inset ring-[#63859a]' : 'text-[#c5d1da] hover:bg-[#1b2d38]'}`}><span aria-hidden="true" className="size-3.5 rounded-full border border-[#7995ab]" style={{ backgroundColor: option.swatch }}/>{option.label}</button>)}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 lg:grid-cols-3 xl:gap-6">
          {posts.map((item, index) => <article key={item.id} className="min-w-0 rounded-xl border border-[#263946] bg-[#111d27] transition-colors hover:border-[#4c786f]">
            <button type="button" aria-label={`Prévia: ${item.name}. ${item.title.join(' ')}`} aria-haspopup="dialog" className="group relative block w-full overflow-hidden rounded-t-[11px] text-left focus-visible:z-10 focus-visible:outline-mint" onClick={e => { trigger.current = e.currentTarget; setActive(index) }}>
              <Poster post={item} edition={edition.id}/>
              <span className="pointer-events-none absolute top-3 right-3 grid size-11 place-items-center rounded-lg border border-[#48635f] bg-[#0b1a20] text-mint transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"><Icon name="expand"/></span>
            </button>
            <div className="flex min-h-[74px] items-center justify-between gap-1 border-t border-[#263946] py-2 pr-2 pl-3.5">
              <div className="min-w-0"><p className="text-xs font-extrabold tracking-[0.13em] text-[#83d9bd]">POST {indexLabel(index)}</p><h3 className="mt-0.5 text-sm leading-5 font-extrabold">{item.name}</h3></div>
              <button disabled={busy !== null} onClick={() => void download(item)} aria-label={`Baixar PNG: ${item.name}`} title={`Baixar PNG: ${item.name}`} className="grid size-11 shrink-0 place-items-center rounded-lg text-[#b7cad4] transition-colors hover:bg-[#22383e] hover:text-mint disabled:cursor-wait"><Icon name="download" size={18}/></button>
            </div>
          </article>)}
        </div>
      </section>
    </main>

    <footer className="border-t border-[#22313b] bg-[#0c151d]">
      <div className="mx-auto flex min-h-[70px] max-w-[1512px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8 xl:px-14"><Brand small/><p className="text-sm font-semibold text-[#a9b8c3]">Coleção Instagram <span aria-hidden="true" className="mx-1.5 text-[#78ad9f]">/</span> PNG</p></div>
    </footer>

    {message && !showing && <p role="status" className="fixed right-4 bottom-4 z-20 max-w-[calc(100%-2rem)] rounded-lg border border-[#356c5a] bg-[#112a23] p-4 text-sm font-bold text-[#cff8e9] shadow-lg">{message}<button onClick={() => setMessage('')} aria-label="Dispensar aviso" className="ml-2 inline-grid size-11 place-items-center rounded-md"><Icon name="close" size={16}/></button></p>}

    <dialog ref={dialog} aria-labelledby="preview-title" className="fixed m-auto max-h-[92dvh] w-[min(94%,620px)] overflow-auto rounded-2xl border border-[#365156] bg-[#111d27] p-0 text-[#f4f8f8] backdrop:bg-[#05090ddc]" onClose={closePreview} onClick={e => { if (e.target === e.currentTarget) closePreview() }} onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); changePost(e.key === 'ArrowLeft' ? -1 : 1) } }}>
      {post && active !== null && <div>
        <header className="flex items-center justify-between gap-4 p-4"><div><p className="text-xs font-extrabold tracking-[0.13em] text-[#83d9bd]">POST {indexLabel(active)} DE {indexLabel(posts.length - 1)}</p><h2 id="preview-title" className="mt-0.5 text-xl font-extrabold">{post.name}</h2></div><button type="button" onClick={closePreview} aria-label="Fechar prévia" className="grid size-11 place-items-center rounded-lg border border-[#36505d] hover:bg-[#243b47]"><Icon name="close"/></button></header>
        <div className="mx-auto w-full max-w-[min(100%,56dvh)] px-3"><Poster post={post} edition={edition.id}/></div>
        <p className="px-4 pt-3 text-sm font-semibold text-[#b9cad4]">{post.title.join(' ')} {post.lines.join(' ')}</p>
        {message && <p role="status" className="px-4 pt-2 text-sm font-bold text-mint">{message}</p>}
        <div className="flex flex-wrap items-center justify-between gap-2 p-4">
          <div className="flex gap-2"><button aria-label="Post anterior" className="grid size-11 place-items-center rounded-lg border border-[#36505d] hover:bg-[#243b47]" onClick={() => changePost(-1)}><Icon name="left"/></button><button aria-label="Próximo post" className="grid size-11 place-items-center rounded-lg border border-[#36505d] hover:bg-[#243b47]" onClick={() => changePost(1)}><Icon name="right"/></button></div>
          <button disabled={busy !== null} className={`${control} bg-mint text-[#07251c] hover:bg-[#88f5c8] disabled:bg-[#368b71]`} onClick={() => void download(post)}><Icon name="download"/>{busy === post.id ? 'Preparando…' : 'Baixar PNG em alta'}</button>
        </div>
      </div>}
    </dialog>
  </div>
}

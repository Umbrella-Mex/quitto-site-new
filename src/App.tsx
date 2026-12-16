import { useEffect, useId, useRef, useState } from 'react'

const asset = (name: string) => `${import.meta.env.BASE_URL}campanha/${name}`
const posterFonts = [
  { family: 'Fraunces', file: 'fraunces.woff2', style: 'normal', weight: '600 750' },
  { family: 'Fraunces', file: 'fraunces-italic.woff2', style: 'italic', weight: '500 700' },
  { family: 'IBM Plex Sans', file: 'ibm-plex-sans.woff2', style: 'normal', weight: '400 700' },
] as const
const posterPalettes = {
  dark: { accent: '#83eaff', bg: '#10233f', glow: '#244a7c', ink: '#f5fbfc', copy: '#d9e9f6', ornament: '#92c4e9', panel: '#172f55', shadow: .55 },
  light: { accent: '#075672', bg: '#f5faff', glow: '#dcecf9', ink: '#102a45', copy: '#294961', ornament: '#41759f', panel: '#d6e7f8', shadow: .22 },
} as const
const editions = [
  { id: 'light', label: 'Fundo claro', filename: 'claro', swatch: posterPalettes.light.bg },
  { id: 'dark', label: 'Fundo escuro', filename: 'escuro', swatch: posterPalettes.dark.bg },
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
] as const

type Post = (typeof posts)[number]
const width = 1080
const height = 1350
const screenWidth = 402
const screenHeight = screenWidth * 2712 / 1220
const phoneWidth = screenWidth + 24
const phoneHeight = screenHeight + 24
const phoneX = 580
const phoneY = 352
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
  left: <path d="m15 18-6-6 6-6"/>,
  right: <path d="m9 18 6-6-6-6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
}

const featureArt: Record<Post['icon'], React.ReactNode> = {
  grid: <><rect x="24" y="29" width="126" height="90" rx="14" fill="currentColor" fillOpacity=".16"/><rect x="174" y="29" width="126" height="90" rx="14"/><rect x="24" y="143" width="126" height="90" rx="14"/><rect x="174" y="143" width="126" height="90" rx="14"/><path d="M48 64h42M48 84h71m80-17h75m-75 20h39M52 202l23-19 17 10 31-24m75 39v-25m25 25v-39m25 39v-29m25 29v-46"/></>,
  check: <><path d="M56 216l75-75 47 29 71-93" strokeDasharray="4 13" opacity=".6"/><rect x="37" y="157" width="63" height="63" rx="15"/><rect x="128" y="103" width="63" height="63" rx="15"/><rect x="220" y="38" width="75" height="75" rx="18" fill="currentColor" fillOpacity=".16"/><path d="m241 75 12 12 23-23"/></>,
  wallet: <><rect x="29" y="62" width="235" height="147" rx="19"/><rect x="58" y="40" width="236" height="126" rx="18" fill="currentColor" fillOpacity=".16"/><path d="M58 86h236M80 140h65m-91 44h61m122-44h34"/><path d="M199 209h30m-130-13h13" opacity=".55"/></>,
  chart: <><path d="M30 34v188h270"/><path d="M42 72h258m-258 55h258m-258 52h258" strokeDasharray="4 12" opacity=".42"/><rect x="60" y="155" width="34" height="67" rx="5"/><rect x="122" y="118" width="34" height="104" rx="5"/><rect x="184" y="131" width="34" height="91" rx="5"/><rect x="246" y="69" width="34" height="153" rx="5" fill="currentColor" fillOpacity=".20"/></>,
  mic: <><rect x="133" y="40" width="59" height="119" rx="29.5" fill="currentColor" fillOpacity=".16"/><path d="M112 121v14a50 50 0 0 0 100 0v-14m-50 65v39m-32 0h64M35 109v32m25-49v65m25-51v38m155-38v38m25-52v65m25-48v32"/></>,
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

function Poster({ post, edition }: { post: Post; edition: Edition['id'] }) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (suffix: string) => `${key}-${suffix}`
  const url = (suffix: string) => `url(#${id(suffix)})`
  const { accent, bg, glow, ink, copy, ornament, panel, shadow } = posterPalettes[edition]
  return <svg data-poster={post.id} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden="true" fontFamily="'IBM Plex Sans', Arial, sans-serif">
    <defs>
      <linearGradient id={id('bg')} x1="0%" y1="15%" x2="100%" y2="85%">
        <stop stopColor={bg}/><stop offset="1" stopColor={glow}/>
      </linearGradient>
      <linearGradient id={id('edge')} x2="1" y2="1"><stop stopColor="#87aec8"/><stop offset=".52" stopColor="#39566d"/><stop offset="1" stopColor="#112236"/></linearGradient>
      <linearGradient id={id('accent-field')} x1="0%" y1="100%" x2="100%" y2="0%"><stop stopColor={panel}/><stop offset="1" stopColor={glow}/></linearGradient>
      <pattern id={id('texture')} width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 10v8m-4-4h8" stroke={ornament} strokeWidth="1.4" strokeOpacity=".32"/></pattern>
      <clipPath id={id('screen')}><rect x="12" y="12" width={screenWidth} height={screenHeight} rx="29"/></clipPath>
      <filter id={id('shadow')} x="-35%" y="-20%" width="170%" height="145%"><feDropShadow dx="0" dy="22" stdDeviation="25" floodColor="#061424" floodOpacity={shadow}/></filter>
    </defs>
    <rect width={width} height={height} fill={url('bg')}/>
    <path d="M535 807 1080 509v841H690Z" fill={url('accent-field')}/>
    <path d="M658 1141 1080 905v445H775Z" fill={url('texture')}/>
    <path d="M543 821 1080 529M658 1141l422-236" stroke={ornament} strokeOpacity=".30" strokeWidth="2" fill="none"/>
    <path d="M74 87h36" stroke={accent} strokeWidth="4" strokeLinecap="round"/>
    <text x="126" y="95" fontSize="23" fontWeight="600" letterSpacing="3.1" fill={accent}>{post.label}</text>
    {post.title.map((line, lineIndex) => {
      const emphasis = lineIndex === post.title.length - 1
      return <text key={line} x="68" y={211 + lineIndex * 102} fontFamily="Fraunces, Georgia, serif" fontSize={emphasis ? 99 : 92} fontStyle={emphasis ? 'italic' : 'normal'} fontWeight={emphasis ? 560 : 640} letterSpacing={emphasis ? -3.4 : -4.2} fill={emphasis ? accent : ink}>{line}</text>
    })}
    <text x="74" y="439" fontSize="34" fontWeight="400" fill={copy}>{post.lines[0]}<tspan x="74" dy="46">{post.lines[1]}</tspan></text>
    <g transform="translate(74 600)">
      <rect width="444" height="508" rx="30" fill={panel} stroke={ornament} strokeOpacity=".46" strokeWidth="2"/>
      <rect x="30" y="30" width="384" height="342" rx="18" fill={url('texture')}/>
      <svg x="58" y="66" width="328" height="270" viewBox="0 0 324 262" color={accent} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">{featureArt[post.icon]}</svg>
      <path d="M32 394h380" stroke={ornament} strokeOpacity=".52" strokeWidth="2"/>
      <text x="32" y="454" fill={ink} fontSize="30" fontWeight="600">{post.feature}</text>
    </g>
    <g transform={`translate(${phoneX} ${phoneY})`}>
      <path d="M-2 190v48m0 18v48m${phoneWidth + 4} -88v65" fill="none" stroke="#638098" strokeWidth="5" strokeLinecap="round"/>
      <rect width={phoneWidth} height={phoneHeight} rx="41" fill="#091522" stroke={url('edge')} strokeWidth="3" filter={url('shadow')}/>
      <g clipPath={url('screen')}>
        <rect x="12" y="12" width={screenWidth} height={screenHeight} fill="#192f3e"/>
        <text x={phoneWidth / 2} y={phoneHeight / 2} textAnchor="middle" fill="#f5fbfc" fontSize="24" fontWeight="700">{post.name}</text>
        <image href={`${asset(`${post.id}.webp`)}?colecao=2`} x="12" y="12" width={screenWidth} height={screenHeight} preserveAspectRatio="xMidYMid meet"/>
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
        <div className="flex items-center gap-4"><Brand/><span className="hidden h-5 w-px bg-[#34444e] sm:block"/><span className="hidden text-sm font-semibold text-[#a9b8c3] sm:block">Estúdio Social</span></div>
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

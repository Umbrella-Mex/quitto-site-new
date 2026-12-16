import { useEffect, useId, useRef, useState } from 'react'

const asset = (name: string) => `${import.meta.env.BASE_URL}campanha/${name}`

const posts = [
  { id: 'inicio', name: 'Visão geral', label: 'FINANÇAS PESSOAIS', title: ['Suas contas,', 'no lugar certo.'], description: 'Contas, gastos, metas e listas em um só app.', lines: ['Contas, gastos, metas e listas', 'em um só app.'], accent: '#52f3ad', bg: '#062d2b', glow: '#087a57', chip: 'Contas, gastos e metas', icon: 'grid', angle: -9, x: 316, size: 108 },
  { id: 'orcamento', name: 'Orçamento', label: 'ORÇAMENTO', title: ['Seu mês,', 'sob controle.'], description: 'Saiba o que entra, o que sai e quanto sobra.', lines: ['Saiba o que entra, o que sai', 'e quanto sobra.'], accent: '#5ceafb', bg: '#0b2448', glow: '#146491', chip: 'Saldo do mês', icon: 'wallet', angle: 9, x: 242, size: 111 },
  { id: 'contas', name: 'Contas', label: 'CONTAS', title: ['Vencimentos', 'sempre à vista.'], description: 'Veja o que já foi pago e o que ainda está pendente.', lines: ['Veja o que já foi pago e o que', 'ainda está pendente.'], accent: '#a4f5a0', bg: '#123525', glow: '#417c3e', chip: 'Vencimentos à vista', icon: 'check', angle: -8, x: 320, size: 105 },
  { id: 'graficos', name: 'Gráficos', label: 'GRÁFICOS', title: ['Para onde vai', 'seu dinheiro?'], description: 'Compare renda e gastos e entenda seus hábitos.', lines: ['Compare renda e gastos', 'e entenda seus hábitos.'], accent: '#6de5ff', bg: '#132743', glow: '#305c95', chip: 'Renda × gastos', icon: 'chart', angle: 8, x: 218, size: 106 },
  { id: 'voz', name: 'Assistente de voz', label: 'ASSISTENTE DE VOZ', title: ['Você fala.', 'O app registra.'], description: 'Registre gastos e consulte contas com a sua voz.', lines: ['Registre gastos e consulte contas', 'com a sua voz.'], accent: '#66f2ce', bg: '#092f37', glow: '#087c80', chip: 'Comandos em português', icon: 'mic', angle: -7, x: 310, size: 104 },
] as const

type Post = (typeof posts)[number]
const width = 1080
const height = 1350
const indexLabel = (index: number) => String(index + 1).padStart(2, '0')
const control = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg px-4 text-sm font-extrabold transition-colors'

const glyphs: Record<string, React.ReactNode> = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></>,
  expand: <><path d="M14 4h6v6m-10 10H4v-6M20 4l-6 6M4 20l6-6"/></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  wallet: <><path d="M20 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v10H6a2 2 0 0 1-2-2V6m17 9h-5a2 2 0 0 1 0-4h5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  chart: <><path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/></>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/></>,
  left: <path d="m15 18-6-6 6-6"/>,
  right: <path d="m9 18 6-6-6-6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  play: <path d="m5 3 15 9-15 9V3Zm0 0 10 13m-10 5L15 8"/>,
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

function Poster({ post, index }: { post: Post; index: number }) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (suffix: string) => `${key}-${suffix}`
  const url = (suffix: string) => `url(#${id(suffix)})`
  const { accent, bg, glow } = post
  const chipX = index % 2 === 0 ? 68 : 496
  const chipY = index % 2 === 0 ? 961 : 1035
  return <svg data-poster={post.id} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden="true" fontFamily="Manrope, Arial, sans-serif">
    <defs>
      <radialGradient id={id('bg')} cx="78%" cy="76%" r="80%">
        <stop stopColor={glow}/><stop offset="1" stopColor={bg}/>
      </radialGradient>
      <linearGradient id={id('fade')} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor={bg} stopOpacity="0"/><stop offset=".83" stopColor={bg}/>
      </linearGradient>
      <linearGradient id={id('edge')} x2="1" y2="1"><stop stopColor={accent} stopOpacity=".7"/><stop offset=".48" stopColor="#2b4855"/><stop offset="1" stopColor="#0d1c25"/></linearGradient>
      <pattern id={id('grid')} width="75" height="75" patternUnits="userSpaceOnUse"><path d="M75 0H0v75" stroke={accent} strokeOpacity=".13" fill="none" strokeWidth="2"/></pattern>
      <clipPath id={id('canvas')}><rect width={width} height={height}/></clipPath>
      <clipPath id={id('screen')}><rect x="17" y="17" width="579" height="1034" rx="56"/></clipPath>
      <clipPath id={id('logo')}><rect x="68" y="61" width="54" height="54" rx="13"/></clipPath>
    </defs>
    <g clipPath={url('canvas')}>
      <rect width={width} height={height} fill={url('bg')}/>
      <rect y="560" width={width} height="730" fill={url('grid')}/>
      {[330, 390, 450, 510].map((radius) => <circle key={radius} cx={index % 2 ? 260 : 806} cy="920" r={radius} fill="none" stroke={accent} strokeWidth="2" strokeOpacity=".21"/>)}
      <path d={index % 2 ? 'M0 928l270-128 237 73 234-184 339-80' : 'M0 1020l245-180 230 65 256-238 349-105'} stroke={accent} strokeOpacity=".52" strokeWidth="3" fill="none"/>
      <text x="70" y="100" fontSize="34" fontWeight="800" fill={accent}>Q</text>
      <image href={asset('marca.webp')} x="68" y="61" width="54" height="54" clipPath={url('logo')} preserveAspectRatio="xMidYMid slice"/>
      <text x="141" y="100" fontSize="38" fontWeight="800" letterSpacing="-1.6" fill="#ffffff">Quitto<tspan fill={accent}>Pay</tspan></text>
      <text x="1012" y="98" textAnchor="end" fontSize="29" fontWeight="800" letterSpacing="3" fill={accent}>{indexLabel(index)} / 05</text>
      <path d="M70 159h940" stroke={accent} strokeOpacity=".35" strokeWidth="2"/>
      <circle cx="79" cy="221" r="8" fill={accent}/>
      <text x="103" y="230" fontSize="28" fontWeight="800" letterSpacing="5" fill={accent}>{post.label}</text>
      <text x="64" y="350" fontSize={post.size} fontWeight="800" letterSpacing="-6" fill="white">{post.title[0]}</text>
      <text x="64" y="462" fontSize={post.size} fontWeight="800" letterSpacing="-6" fill={accent}>{post.title[1]}</text>
      <text x="70" y="535" fontSize="35" fontWeight="600" fill="#e6f5f4">{post.lines[0]}<tspan x="70" dy="45">{post.lines[1]}</tspan></text>
      <g transform={`translate(${post.x} 641) rotate(${post.angle} 306 370)`}>
        <rect x="18" y="29" width="620" height="1080" rx="78" fill="#03101c" opacity=".42"/>
        <rect width="613" height="1071" rx="73" fill="#07121e" stroke={url('edge')} strokeWidth="4"/>
        <rect x="17" y="17" width="579" height="1034" rx="56" fill="#172c3b"/>
        <g clipPath={url('screen')}>
          <text x="48" y="110" fill={accent} fontSize="36" fontWeight="800">QuittoPay</text>
          <text x="48" y="192" fill="white" fontSize="31">{post.name}</text>
          <rect x="48" y="235" width="515" height="156" rx="24" fill="#26485b"/>
          <rect x="48" y="417" width="515" height="128" rx="24" fill="#26485b"/>
          <image href={asset(`${post.id}.webp`)} x="17" y="17" width="579" height="1034" preserveAspectRatio="none"/>
        </g>
      </g>
      <rect y="1080" width={width} height="270" fill={url('fade')}/>
      <g transform={`translate(${chipX} ${chipY})`}>
        <rect x="0" y="8" width="515" height="106" rx="26" fill="#020c13" opacity=".35"/>
        <rect width="515" height="106" rx="26" fill={bg} stroke={accent} strokeWidth="2"/>
        <rect x="19" y="20" width="66" height="66" rx="18" fill={accent}/>
        <svg x="36" y="37" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={bg} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{glyphs[post.icon]}</svg>
        <text x="105" y="65" fill="#ffffff" fontSize="31" fontWeight="800">{post.chip}</text>
      </g>
      <path d="M70 1209h940" stroke={accent} strokeOpacity=".4" strokeWidth="2"/>
      <g color={accent}><svg x="69" y="1242" width="39" height="39" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{glyphs.play}</svg></g>
      <text x="125" y="1272" fontSize="31" fontWeight="800" fill="white">Baixe na Play Store</text>
      <text x="1012" y="1272" textAnchor="end" fontSize="27" fontWeight="700" fill={accent}>Grátis para Android</text>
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

async function makePng(post: Post) {
  const original = document.querySelector<SVGSVGElement>(`[data-gallery] [data-poster="${post.id}"]`)
  if (!original) throw new Error('Arte não encontrada')
  const svg = original.cloneNode(true) as SVGSVGElement
  svg.removeAttribute('class')
  svg.setAttribute('width', String(width))
  svg.setAttribute('height', String(height))
  const [font] = await Promise.all([
    embed(asset('manrope.woff2')).catch(() => ''),
    ...Array.from(svg.querySelectorAll('image')).map(async image => {
      try { image.setAttribute('href', await embed(image.getAttribute('href')!)) }
      catch { image.remove() }
    }),
  ])
  if (font) {
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
    style.textContent = `@font-face{font-family:Manrope;src:url(${font}) format('woff2');font-weight:400 800;}`
    svg.prepend(style)
  }
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Exportação indisponível')
    context.drawImage(image, 0, 0)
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
      const filename = (p: Post) => `quittopay-${indexLabel(posts.indexOf(p))}-${p.id}.png`
      if (item) save(await makePng(item), filename(item))
      else {
        const files = await Promise.all(posts.map(async p => ({ filename: filename(p), blob: await makePng(p) })))
        save(await zip(files), 'quittopay-colecao-instagram.zip')
      }
      setMessage(item ? 'Download do post iniciado.' : 'Download da coleção iniciado.')
    } catch { setMessage('Não foi possível preparar o download. Tente novamente.') }
    finally { setBusy(null) }
  }

  return <div className="flex min-h-screen flex-col">
    <header className="border-b border-[#22313b] bg-[#0c151d]">
      <div className="mx-auto flex min-h-[76px] max-w-[1512px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8 xl:px-14">
        <div className="flex items-center gap-4"><Brand/><span className="hidden h-5 w-px bg-[#34444e] sm:block"/><span className="hidden text-sm font-semibold text-[#a9b8c3] sm:block">Estúdio Social</span></div>
        <button disabled={busy !== null} onClick={() => void download()} className={`${control} bg-mint text-[#07251c] hover:bg-[#88f5c8] disabled:cursor-wait disabled:bg-[#368b71]`}><Icon name="download"/>{busy === 'all' ? 'Preparando…' : 'Baixar coleção'}</button>
      </div>
    </header>

    <main className="mx-auto w-full max-w-[1512px] flex-1 px-5 sm:px-8 xl:px-14">
      <section className="relative isolate py-11 sm:py-14 lg:pt-[60px] lg:pb-[58px]" aria-labelledby="hero-heading">
        <Orbit/>
        <div className="relative">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#245b4a] bg-[#10281f] px-3.5 py-2 text-xs font-extrabold tracking-[0.16em] text-[#78efba]"><Icon name="instagram" size={15}/> CAMPANHA DIGITAL</p>
          <h1 id="hero-heading" className="mt-5 max-w-[950px] text-[clamp(2.55rem,6vw,5rem)] leading-[1.03] font-extrabold tracking-[-0.072em]">Posts para <span className="text-mint">Instagram<span className="text-[#a6f7d4]">.</span></span></h1>
          <p className="mt-5 max-w-[560px] text-base leading-7 font-medium text-[#afbfcb] sm:text-lg">Cinco artes para apresentar o QuittoPay e mostrar como organizar as finanças no dia a dia.</p>
        </div>
      </section>

      <section data-gallery aria-labelledby="collection-heading" className="border-t border-[#263640] pt-6 pb-11">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
          <div><h2 id="collection-heading" className="text-[26px] leading-tight font-extrabold tracking-[-0.04em]">Posts da campanha</h2><p className="mt-1.5 text-sm font-medium text-[#a9b8c3]">5 artes prontas para o feed</p></div>
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#2a3d49] bg-[#101b24] px-3 py-2 text-sm font-bold text-[#c5d1da]"><span aria-hidden="true" className="h-3.5 w-3 rounded-[2px] border border-[#88b9af]"/> 1080 × 1350 <span className="text-[#8fa5b4]">·</span> 4:5</span>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {posts.map((item, index) => <article key={item.id} className="min-w-0 rounded-xl border border-[#263946] bg-[#111d27] transition-colors hover:border-[#4c786f]">
            <button type="button" aria-label={`Prévia: ${item.name}. ${item.title.join(' ')}`} aria-haspopup="dialog" className="group relative block w-full overflow-hidden rounded-t-[11px] text-left focus-visible:z-10 focus-visible:outline-mint" onClick={e => { trigger.current = e.currentTarget; setActive(index) }}>
              <Poster post={item} index={index}/>
              <span className="pointer-events-none absolute right-3 bottom-3 grid size-11 translate-y-1 place-items-center rounded-lg border border-[#48635f] bg-[#0b1a20] text-mint opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><Icon name="expand"/></span>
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

    <dialog ref={dialog} aria-labelledby="preview-title" className="fixed m-auto max-h-[92dvh] w-[min(94%,495px)] overflow-auto rounded-2xl border border-[#365156] bg-[#111d27] p-0 text-[#f4f8f8] backdrop:bg-[#05090ddc]" onClose={closePreview} onClick={e => { if (e.target === e.currentTarget) closePreview() }} onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); changePost(e.key === 'ArrowLeft' ? -1 : 1) } }}>
      {post && active !== null && <div>
        <header className="flex items-center justify-between gap-4 p-4"><div><p className="text-xs font-extrabold tracking-[0.13em] text-[#83d9bd]">POST {indexLabel(active)} DE 05</p><h2 id="preview-title" className="mt-0.5 text-xl font-extrabold">{post.name}</h2></div><button type="button" onClick={closePreview} aria-label="Fechar prévia" className="grid size-11 place-items-center rounded-lg border border-[#36505d] hover:bg-[#243b47]"><Icon name="close"/></button></header>
        <div className="mx-auto w-full max-w-[min(100%,44dvh)] px-3"><Poster post={post} index={active}/></div>
        <p className="px-4 pt-3 text-sm font-semibold text-[#b9cad4]">{post.title.join(' ')} {post.description}</p>
        {message && <p role="status" className="px-4 pt-2 text-sm font-bold text-mint">{message}</p>}
        <div className="flex flex-wrap items-center justify-between gap-2 p-4">
          <div className="flex gap-2"><button aria-label="Post anterior" className="grid size-11 place-items-center rounded-lg border border-[#36505d] hover:bg-[#243b47]" onClick={() => changePost(-1)}><Icon name="left"/></button><button aria-label="Próximo post" className="grid size-11 place-items-center rounded-lg border border-[#36505d] hover:bg-[#243b47]" onClick={() => changePost(1)}><Icon name="right"/></button></div>
          <button disabled={busy !== null} className={`${control} bg-mint text-[#07251c] hover:bg-[#88f5c8] disabled:bg-[#368b71]`} onClick={() => void download(post)}><Icon name="download"/>{busy === post.id ? 'Preparando…' : 'Baixar PNG'}</button>
        </div>
      </div>}
    </dialog>
  </div>
}

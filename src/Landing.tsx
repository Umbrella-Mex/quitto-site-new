import { useId, useState, type ReactNode } from 'react'

const base = import.meta.env.BASE_URL
const play = 'https://play.google.com/store/apps/details?id=com.quitto.pay'
const policy = 'https://quittopay.com.br/privacy-policy.html'
const terms = 'https://quittopay.com.br/terms.html'
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const glyph = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  play: <path d="M5 4.8v14.4a.8.8 0 0 0 1.2.7l12.5-7.2a.8.8 0 0 0 0-1.4L6.2 4.1a.8.8 0 0 0-1.2.7Z" fill="currentColor" stroke="none"/>,
  wallet: <path d="M20 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v10H6a2 2 0 0 1-2-2V6m17 9h-5a2 2 0 0 1 0-4h5"/>,
  file: <path d="M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9l-6-6Zm0 0v6h6m-7 3v5m-2-2 2 2 2-2"/>,
  chart: <path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/>,
  shield: <path d="M12 22s7-3 7-10V6l-7-4-7 4v6c0 7 7 10 7 10Zm-3-10 2 2 4-4"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 8h3"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
} as const

function Icon({ name, size = 20 }: { name: keyof typeof glyph; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{glyph[name]}</svg>
}

function Logo() {
  return <a href={base} aria-label="QuittoPay, início" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg">
    <img src={`${base}campanha/marca.webp`} width="39" height="39" alt="" className="size-[39px] rounded-[11px] border border-[#dceaf0] bg-white"/>
    <span className="font-sans text-[23px] leading-none font-extrabold tracking-[-.065em]">Quitto<span className="text-campaign-accent">Pay</span></span>
  </a>
}

function PlayLink({ label = 'Baixar no Google Play', compact = false }: { label?: string; compact?: boolean }) {
  return <a href={play} className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-campaign-ink text-center text-sm font-bold text-white hover:bg-campaign-accent ${compact ? 'px-4 py-2.5 sm:px-5' : 'min-h-[54px] px-[22px] py-3'}`}>
    <Icon name="play" size={18}/>{label}
  </a>
}

type ScreenName = 'inicio' | 'contas' | 'graficos'
function Screen({ name, alt, eager = false }: { name: ScreenName; alt: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className="grid min-h-64 place-items-center bg-[#193345] px-5 text-center text-sm font-semibold text-white">Prévia da tela indisponível.</div>
  return <img src={`${base}site/${name}.webp`} width="720" height="1600" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" alt={alt} onError={() => setFailed(true)} className="block h-auto w-full"/>
}

const features = [
  { name: 'Contas e vencimentos', icon: 'calendar', title: 'Veja o que já pagou e o que ainda vence.', copy: 'Acompanhe contas pagas, pendentes e vencidas sem precisar conferir uma planilha.', screen: 'contas', alt: 'Tela de contas com filtros por status, valores e vencimentos.' },
  { name: 'Importação de documentos', icon: 'file', title: 'Traga seus documentos para o app.', copy: 'Importe contas, faturas, boletos e comprovantes para manter seus registros em um só lugar.' },
  { name: 'Gráficos e análises', icon: 'chart', title: 'Entenda para onde vai seu dinheiro.', copy: 'Compare a renda e os gastos do mês e veja quais categorias mais pesam no orçamento.', screen: 'graficos', alt: 'Tela de gráficos comparando renda, gastos e despesas por categoria.' },
] as const

function ImportIllustration() {
  return <div aria-hidden="true" className="mx-auto w-[83%] max-w-[250px] rounded-t-[22px] border border-[#547287] bg-[#1b354a] p-3 text-white shadow-xl sm:p-4">
    <div className="mb-2 flex items-center gap-2 text-sm font-extrabold"><Icon name="file" size={19}/> Documentos</div>
    {['Contas', 'Faturas', 'Boletos', 'Comprovantes'].map(name => <div key={name} className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#547287] bg-[#213e55] px-2.5 py-2 text-sm font-semibold"><span className="text-[#97eaf3]"><Icon name="file" size={14}/></span>{name}</div>)}
  </div>
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[.14em] text-campaign-accent uppercase"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-campaign-accent"/>{children}</p>
}

function CampaignBackdrop() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  return <svg className="pointer-events-none absolute inset-0 size-full" width="100%" height="100%" viewBox="0 0 900 510" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <pattern id={`grid-${id}`} width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0v42" fill="none" stroke="#5186ad" strokeOpacity=".22"/></pattern>
      <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="white" stopOpacity="0"/><stop offset=".45" stopColor="white" stopOpacity=".9"/><stop offset="1" stopColor="white" stopOpacity=".45"/></linearGradient>
      <mask id={`mask-${id}`}><rect width="900" height="510" fill={`url(#fade-${id})`}/></mask>
    </defs>
    <g mask={`url(#mask-${id})`}>
      <rect width="900" height="510" fill={`url(#grid-${id})`}/>
      <path d="M0 434 183 338l155 40 207-150 169 37 186-118" stroke="#5186ad" strokeOpacity=".53" strokeWidth="2" fill="none"/>
    </g>
  </svg>
}

export default function Landing() {
  return <div id="inicio" className="min-h-screen bg-campaign-mist font-campaign text-campaign-ink">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded-lg focus:bg-white focus:p-3">Ir para o conteúdo</a>
    <header className="relative z-10 border-b border-[#dce9eb] bg-[#f9fcfd]">
      <div className={`${wrap} flex min-h-[76px] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3`}>
        <Logo/>
        <nav aria-label="Navegação principal" className="order-last flex w-full items-center gap-4 text-sm font-bold text-[#344f5e] sm:order-none sm:w-auto sm:gap-7">
          <a href="#recursos" className="inline-flex min-h-11 items-center rounded-md hover:text-campaign-accent">Recursos</a>
          <a href="#privacidade" className="inline-flex min-h-11 items-center rounded-md hover:text-campaign-accent">Privacidade</a>
        </nav>
        <PlayLink compact label="Google Play"/>
      </div>
    </header>

    <main id="conteudo">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_82%_77%,#cee7f8,#f3f8fc_72%)]">
        <div className="pointer-events-none absolute inset-x-0 right-0 bottom-0 h-[54%] md:inset-x-auto md:w-[62%]"><CampaignBackdrop/></div>
        <div className={`${wrap} relative grid items-center gap-10 pt-12 pb-10 md:grid-cols-[1fr_.83fr] md:pt-13 md:pb-12 lg:min-h-[660px] lg:gap-16`}>
          <div>
            <SectionLabel>Finanças pessoais para Android</SectionLabel>
            <h1 id="hero-title" className="mt-6 max-w-[620px] font-editorial text-[clamp(2.65rem,5.6vw,5.05rem)] leading-[1.04] font-[650] tracking-[-.055em]">Organize suas contas e saiba <em className="block font-[560] text-campaign-accent">o que vence.</em></h1>
            <p className="mt-6 max-w-[465px] text-base leading-7 font-medium text-campaign-copy sm:text-lg sm:leading-8">Acompanhe gastos e metas e importe contas, faturas, boletos e comprovantes pelo celular.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <PlayLink/>
              <a href="#recursos" className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-[#94b7ca] bg-white/75 px-5 text-sm font-bold text-campaign-accent hover:bg-[#e3f3fa]">Ver o app por dentro <Icon name="arrow" size={17}/></a>
            </div>
            <p className="mt-5 text-sm leading-6 font-semibold text-[#496370]">Grátis para Android. Não é banco e não movimenta dinheiro.</p>
          </div>
          <figure className="relative flex min-w-0 flex-col items-center px-4 pt-3 pb-1 md:pt-1">
            <div className="relative w-[min(69%,238px)] rotate-[-3deg] rounded-[1.85rem] border border-[#55738f] bg-[#0e2235] p-[5px] shadow-[0_26px_49px_-15px_#335777] sm:w-[min(65%,257px)]">
              <div className="overflow-hidden rounded-[1.45rem]"><Screen name="inicio" alt="Visão geral do QuittoPay, com resumo das contas e saldo do mês usando dados demonstrativos." eager/></div>
            </div>
            <figcaption className="relative mt-6 rounded-full border border-[#b8d3e5] bg-campaign-mist px-3 py-1.5 text-center text-xs font-semibold text-campaign-copy">Tela do app · Dados demonstrativos</figcaption>
          </figure>
        </div>
      </section>

      <section id="recursos" aria-labelledby="features-title" className="scroll-mt-6 border-t border-[#deebed] bg-white">
        <div className={`${wrap} pt-14 pb-16 sm:pt-20 sm:pb-22`}>
          <SectionLabel>Por dentro do app</SectionLabel>
          <h2 id="features-title" className="mt-3 max-w-[680px] font-editorial text-[clamp(1.95rem,4vw,3.35rem)] leading-[1.09] font-[640] tracking-[-.045em] text-balance">Contas, documentos e gastos <em className="font-[560] text-campaign-accent">num só lugar.</em></h2>
          <p className="mt-4 max-w-[630px] text-base leading-7 text-[#405e6b]">Veja como o QuittoPay ajuda a organizar o mês, do primeiro boleto ao resumo do orçamento.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-6">
            {features.map(item => <article key={item.name} className="flex min-w-0 flex-col overflow-hidden rounded-[1.45rem] border border-[#c9deeb] bg-[linear-gradient(150deg,#f7fbfe,#e9f5fc)]">
              <div className="flex-1 p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center gap-2.5 text-sm font-bold text-campaign-accent"><span className="grid size-9 place-items-center rounded-lg border border-[#a9cede] bg-[#e6f5fa]"><Icon name={item.icon} size={18}/></span>{item.name}</div>
                <h3 className="font-editorial text-[23px] leading-[1.18] font-[650] tracking-[-.035em] lg:text-[26px]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 font-medium text-[#405e6b]">{item.copy}</p>
              </div>
              <figure className="relative flex h-[258px] items-start justify-center overflow-hidden border-t border-[#c9deeb] bg-[#dceef9] pt-5">
                <CampaignBackdrop/>
                {'screen' in item ? <div className="relative block w-[72%] max-w-[215px] rotate-[-3deg] rounded-t-[22px] border border-[#55738f] bg-[#0e2235] p-1 shadow-xl">
                  <div className="overflow-hidden rounded-t-[18px]"><Screen name={item.screen} alt={item.alt}/></div>
                </div> : <div className="relative w-full"><ImportIllustration/></div>}
                {'screen' in item ? <a href={`${base}site/${item.screen}.webp`} target="_blank" rel="noopener" aria-label={`Ampliar ${item.name.toLowerCase()} em nova aba`} className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-[#bfd9df] bg-white text-[#105a62] shadow-sm hover:bg-[#e6f7f3]"><Icon name="plus" size={19}/></a> : <figcaption className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#325e5c]">Ilustração do recurso</figcaption>}
              </figure>
            </article>)}
          </div>
        </div>
      </section>

      <section id="privacidade" aria-labelledby="privacy-title" className="scroll-mt-6 border-y border-[#d4e5ef] bg-[linear-gradient(125deg,#f3f8fc,#dceef9)]">
        <div className={`${wrap} grid items-center gap-8 py-14 md:grid-cols-[1.2fr_.8fr] lg:gap-20 lg:py-18`}>
          <div>
            <SectionLabel>Privacidade</SectionLabel>
            <h2 id="privacy-title" className="mt-3 font-editorial text-[clamp(1.95rem,4vw,3.35rem)] leading-[1.08] font-[640] tracking-[-.045em] text-balance">Seus registros financeiros <em className="font-[560] text-campaign-accent">ficam no aparelho.</em></h2>
            <p className="mt-5 max-w-[570px] text-base leading-7 font-medium text-[#405e6b]">Contas e comprovantes não são sincronizados automaticamente com a nuvem do QuittoPay. Você decide se quer exportar ou compartilhar um backup.</p>
            <a href={policy} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold text-campaign-accent underline decoration-[#6996ad] underline-offset-4 hover:text-campaign-ink">Como seus dados são tratados <Icon name="arrow" size={17}/></a>
          </div>
          <div className="rounded-[1.65rem] border border-[#bfd9e9] bg-white p-6 sm:p-8">
            <div className="grid size-14 place-items-center rounded-[1.15rem] border border-[#a9cede] bg-[#e6f5fa] text-campaign-accent"><Icon name="shield" size={29}/></div>
            <h3 className="mt-5 font-editorial text-xl font-[650] tracking-tight">Armazenamento local</h3>
            <p className="mt-2 text-sm leading-6 font-medium text-[#405e6b]">Essa regra vale para os registros financeiros e anexos. A política explica separadamente o uso de dados técnicos e notificações.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="download-title" className={`${wrap} py-14 sm:py-20`}>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[1.75rem] bg-[linear-gradient(120deg,#132743,#24486d)] px-6 py-9 text-white sm:px-10 sm:py-11">
          <div><h2 id="download-title" className="font-editorial text-[clamp(1.75rem,3.5vw,2.7rem)] leading-[1.12] font-[650] tracking-[-.04em]">Comece pelo <em className="font-[560] text-[#a5edfb]">próximo vencimento.</em></h2><p className="mt-2 text-sm leading-6 font-semibold text-[#d7eaf3]">Baixe grátis e organize suas contas no Android.</p></div>
          <div className="flex flex-wrap items-start gap-3">
            <a href={play} className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#a5edfb] px-5 text-sm font-bold text-campaign-ink hover:bg-[#cbf5fd]"><Icon name="play" size={18}/> Baixar no Google Play</a>
            <details className="relative hidden sm:block">
              <summary className="grid min-h-[54px] cursor-pointer list-none place-items-center rounded-full border border-[#89a9ba] px-4 text-sm font-bold hover:bg-[#28485a] [&::-webkit-details-marker]:hidden">Mostrar QR code</summary>
              <div className="absolute right-0 bottom-[calc(100%+0.75rem)] z-10 w-[188px] rounded-xl border border-[#c7dce5] bg-white p-2 text-center text-sm font-semibold text-[#1a4656] shadow-xl">
                <a href={play} className="block rounded-lg"><img src={`${base}site/google-play-qr.svg`} alt="QR code para baixar o QuittoPay no Google Play" width="168" height="168" loading="lazy" className="mx-auto"/><span className="block px-1 pb-2">Abrir no Google Play</span></a>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-[#ddebed] bg-[#f7fbfc]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5`}>
        <Logo/>
        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-5 text-sm font-bold text-[#405e6b]">
          <a href={policy} className="inline-flex min-h-11 items-center hover:text-campaign-accent">Política de Privacidade</a>
          <a href={terms} className="inline-flex min-h-11 items-center hover:text-campaign-accent">Termos de Uso</a>
          <a href={`${base}?view=estudio`} className="inline-flex min-h-11 items-center hover:text-campaign-accent">Estúdio Social</a>
        </nav>
      </div>
    </footer>
  </div>
}

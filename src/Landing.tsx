import { useState, type ReactNode } from 'react'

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
  check: <path d="m5 12 4 4L19 6"/>,
  device: <><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/></>,
  external: <path d="M13 5h6v6m0-6-8 8m6 0v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5"/>,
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

function PlayLink({ label = 'Baixar no Google Play', onDark = false }: { label?: string; onDark?: boolean }) {
  return <a href={play} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl text-center text-sm font-bold transition-colors ${onDark ? 'min-h-13 bg-[#8bf2dd] px-5 text-[#092c37] hover:bg-[#b9ffee]' : 'bg-[#133553] px-4 text-white hover:bg-campaign-accent'}`}>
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
  return <div className="mx-auto w-full max-w-[340px] rounded-[24px] border border-white bg-white p-4 shadow-[0_24px_55px_-25px_#355b77] sm:p-6">
    <div className="mb-4 flex items-center gap-3 border-b border-[#dce7ee] pb-4">
      <span className="grid size-10 place-items-center rounded-xl bg-[#e2f3f7] text-campaign-accent"><Icon name="file"/></span>
      <span className="text-lg font-semibold">Tipos de documento</span>
    </div>
    <ul className="grid gap-2">{['Contas', 'Faturas', 'Boletos', 'Comprovantes'].map(name => <li key={name} className="flex items-center justify-between gap-2 rounded-lg bg-[#f1f6fa] px-3 py-2.5 text-sm font-semibold text-campaign-copy"><span className="flex items-center gap-2"><Icon name="file" size={16}/>{name}</span><span className="text-[#126852]"><Icon name="check" size={16}/></span></li>)}</ul>
  </div>
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[.14em] text-campaign-accent uppercase"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-campaign-accent"/>{children}</p>
}

function Phone({ name, alt, eager, className = '' }: { name: ScreenName; alt: string; eager?: boolean; className?: string }) {
  return <div className={`relative rounded-[1.65rem] border border-[#6d879c] bg-[#111f2d] p-[5px] shadow-[0_30px_58px_-18px_#071a2f] ${className}`}>
    <span aria-hidden="true" className="absolute top-[24%] -right-[3px] h-9 w-[2px] rounded-r bg-[#8da5b5]"/>
    <div className="overflow-hidden rounded-[1.32rem]"><Screen name={name} alt={alt} eager={eager}/></div>
  </div>
}

function FeatureShowcase() {
  const [active, setActive] = useState(0)
  const item = features[active]
  return <div className="mt-9 grid gap-5 lg:grid-cols-[.84fr_1.16fr] lg:gap-8">
    <div className="grid content-start gap-2" role="group" aria-label="Escolher recurso para visualizar">
      {features.map((feature, index) => <button key={feature.name} type="button" aria-pressed={active === index} aria-controls="recurso-preview" onClick={() => setActive(index)} className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left sm:p-5 ${active === index ? 'border-[#9fc7d7] bg-[#eaf5f9]' : 'border-[#dbe5ec] bg-white hover:bg-[#f3f8fb]'}`}>
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${active === index ? 'bg-[#133553] text-[#a6f4e8]' : 'bg-[#edf4f8] text-campaign-accent'}`}><Icon name={feature.icon}/></span>
        <span className="min-w-0 flex-1"><span className="block text-base font-bold leading-5">{feature.name}</span><span className="mt-1.5 block text-sm leading-6 text-campaign-copy">{feature.copy}</span></span>
        <span className="mt-2.5 shrink-0 text-campaign-accent"><Icon name="arrow" size={17}/></span>
      </button>)}
    </div>
    <figure id="recurso-preview" aria-live="polite" className="relative isolate flex min-h-[470px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[1.65rem] border border-[#d1e1ec] bg-[linear-gradient(135deg,#f4f9fc,#dbeef8)] px-5 pt-6 pb-4 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#aac6d5_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:linear-gradient(transparent,#000_45%,transparent)]"/>
      <figcaption className="mb-5 text-center text-base font-semibold text-campaign-ink sm:text-lg">{item.title}</figcaption>
      {'screen' in item
        ? <><Phone key={item.screen} name={item.screen} alt={item.alt} className="w-[171px]"/><a href={`${base}site/${item.screen}.webp`} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-campaign-accent hover:underline">Ampliar a captura <Icon name="external" size={15}/></a></>
        : <><ImportIllustration/><p className="mt-4 text-sm text-campaign-copy">Ilustração do recurso</p></>}
    </figure>
  </div>
}

export default function Landing() {
  return <div id="inicio" className="min-h-screen bg-white font-campaign text-campaign-ink">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded-lg focus:bg-white focus:p-3">Ir para o conteúdo</a>
    <header className="relative z-10 border-b border-[#dce8ef] bg-white">
      <div className={`${wrap} flex min-h-[72px] flex-wrap items-center justify-between gap-x-3 gap-y-0 py-2 sm:py-3`}>
        <Logo/>
        <nav aria-label="Navegação principal" className="order-last flex w-full items-center gap-4 text-sm font-bold text-[#344f5e] sm:order-none sm:w-auto sm:gap-7">
          <a href="#recursos" className="inline-flex min-h-11 items-center rounded-md hover:text-campaign-accent">Recursos</a>
          <a href="#privacidade" className="inline-flex min-h-11 items-center rounded-md hover:text-campaign-accent">Privacidade</a>
        </nav>
        <PlayLink label="Google Play"/>
      </div>
    </header>

    <main id="conteudo">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_77%_75%,#225778,#142f4a_49%,#0c2137_86%)] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full bg-[linear-gradient(#8ab9d333_1px,transparent_1px),linear-gradient(90deg,#8ab9d333_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_80%_70%,#000,transparent_68%)] md:w-[70%]"/>
        <div className={`${wrap} grid items-center gap-8 pt-13 pb-9 md:grid-cols-[1.08fr_.92fr] md:gap-5 md:py-10 lg:min-h-[640px] lg:gap-12`}>
          <div className="relative z-10 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#49728a] bg-[#16334b] px-3 py-1.5 text-sm font-semibold text-[#b1f5ea]"><Icon name="device" size={16}/> Finanças pessoais para Android</div>
            <h1 id="hero-title" className="mt-6 max-w-[645px] text-[clamp(2.7rem,5.35vw,5.15rem)] leading-[1.01] font-semibold tracking-[-.065em]">Suas contas<br className="hidden sm:block"/> <em className="font-editorial font-[560] tracking-[-.055em] text-[#98f0de]">em ordem.</em></h1>
            <p className="mt-5 max-w-[455px] text-base leading-7 text-[#d7e7f0] sm:text-lg sm:leading-8">Saiba o que vence, acompanhe seus gastos e organize boletos, faturas e comprovantes em um só app.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              <PlayLink onDark/>
              <a href="#recursos" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-semibold text-white hover:text-[#a6f4e8]">Ver o app por dentro <Icon name="arrow" size={17}/></a>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#c4d9e7]">Grátis para Android. Não é banco e não movimenta dinheiro.</p>
          </div>
          <figure className="relative mx-auto w-full max-w-[480px] pt-3 pb-2 md:pt-7">
            <div className="relative mx-auto flex min-w-0 items-center justify-center pr-[13%]">
              <Phone name="contas" alt="" className="pointer-events-none absolute top-[9%] right-[10%] w-[42%] max-w-[197px] rotate-[8deg] opacity-80"/>
              <Phone name="inicio" alt="Visão geral do QuittoPay com resumo das contas e saldo do mês, usando dados demonstrativos." eager className="z-10 w-[58%] max-w-[240px] rotate-[-4deg]"/>
            </div>
            <figcaption className="mt-5 text-center text-sm text-[#c9e1ed]">Telas do app com dados demonstrativos</figcaption>
          </figure>
        </div>
      </section>

      <div className="border-b border-[#dce8ef] bg-[#f5f9fc]">
        <ul className={`${wrap} grid gap-y-3 py-5 sm:grid-cols-3 sm:gap-4 sm:py-6`}>
          {([{icon:'calendar', text:'Vencimentos à vista'}, {icon:'file', text:'Importação de documentos'}, {icon:'shield', text:'Registros no aparelho'}] as const).map(item => <li key={item.icon} className="flex items-center gap-2.5 text-sm font-semibold text-campaign-copy sm:justify-center"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#e1eff5] text-campaign-accent"><Icon name={item.icon} size={17}/></span>{item.text}</li>)}
        </ul>
      </div>

      <section id="recursos" aria-labelledby="features-title" className="scroll-mt-6 border-t border-[#deebed] bg-white">
        <div className={`${wrap} pt-14 pb-16 sm:pt-20 sm:pb-22`}>
          <SectionLabel>Por dentro do app</SectionLabel>
          <h2 id="features-title" className="mt-3 max-w-[735px] text-[clamp(2rem,4.1vw,3.45rem)] leading-[1.08] font-semibold tracking-[-.055em] text-balance">Do próximo boleto ao resumo do mês.</h2>
          <FeatureShowcase/>
        </div>
      </section>

      <section id="privacidade" aria-labelledby="privacy-title" className="scroll-mt-6 border-y border-[#d4e5ef] bg-[linear-gradient(125deg,#f3f8fc,#dceef9)]">
        <div className={`${wrap} grid items-center gap-8 py-14 md:grid-cols-[1.2fr_.8fr] lg:gap-20 lg:py-18`}>
          <div>
            <SectionLabel>Privacidade</SectionLabel>
            <h2 id="privacy-title" className="mt-3 text-[clamp(1.95rem,4vw,3.35rem)] leading-[1.08] font-semibold tracking-[-.05em] text-balance">Seus registros financeiros <em className="font-editorial font-[560] text-campaign-accent">ficam no aparelho.</em></h2>
            <p className="mt-5 max-w-[570px] text-base leading-7 font-medium text-[#405e6b]">Contas e comprovantes não são sincronizados automaticamente com a nuvem do QuittoPay. Você decide se quer exportar ou compartilhar um backup.</p>
            <a href={policy} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold text-campaign-accent underline decoration-[#6996ad] underline-offset-4 hover:text-campaign-ink">Como seus dados são tratados <Icon name="arrow" size={17}/></a>
          </div>
          <div className="rounded-[1.65rem] border border-[#bfd9e9] bg-white p-6 sm:p-8">
            <div className="grid size-14 place-items-center rounded-[1.15rem] border border-[#a9cede] bg-[#e6f5fa] text-campaign-accent"><Icon name="shield" size={29}/></div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight">Armazenamento local</h3>
            <p className="mt-2 text-sm leading-6 font-medium text-[#405e6b]">Essa regra vale para os registros financeiros e anexos. A política explica separadamente o uso de dados técnicos e notificações.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="download-title" className={`${wrap} py-14 sm:py-20`}>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[1.75rem] bg-[linear-gradient(120deg,#132743,#24486d)] px-6 py-9 text-white sm:px-10 sm:py-11">
          <div><h2 id="download-title" className="text-[clamp(1.75rem,3.5vw,2.7rem)] leading-[1.12] font-semibold tracking-[-.04em]">Organize o próximo vencimento.</h2><p className="mt-2 text-base leading-6 text-[#d7eaf3]">Baixe o QuittoPay grátis para Android.</p></div>
          <div className="flex flex-wrap items-start gap-3">
            <PlayLink onDark/>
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

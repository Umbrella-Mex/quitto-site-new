import { useState } from 'react'

const base = import.meta.env.BASE_URL
const play = 'https://play.google.com/store/apps/details?id=com.quitto.pay'
const policy = 'https://quittopay.com.br/privacy-policy.html'
const terms = 'https://quittopay.com.br/terms.html'
const wrap = 'mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-12'
const glyph = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  file: <path d="M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9l-6-6Zm0 0v6h6m-7 3v5m-2-2 2 2 2-2"/>,
  chart: <path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/>,
  shield: <path d="M12 22s7-3 7-10V6l-7-4-7 4v6c0 7 7 10 7 10Zm-3-10 2 2 4-4"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 8h3"/></>,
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

function PlayLink() {
  return <a href={play} className="inline-flex min-h-[56px] items-center gap-3 rounded-xl bg-[#102740] px-4 py-2.5 text-white transition-colors hover:bg-[#1d425c]">
    <svg aria-hidden="true" width="27" height="28" viewBox="0 0 24 24">
      <path fill="#4fc3f7" d="M3.4 2.2C3.1 2.5 3 2.9 3 3.4v17.2c0 .5.1.9.4 1.2L13.6 12 3.4 2.2Z"/>
      <path fill="#32d781" d="M3.4 2.2c.4-.4 1.1-.5 1.8-.1l11.9 6.7-3.5 3.2L3.4 2.2Z"/>
      <path fill="#ffce43" d="m17.1 8.8 3.2 1.8c1.4.8 1.4 2 0 2.8l-3.2 1.8-3.5-3.2 3.5-3.2Z"/>
      <path fill="#ff5963" d="M3.4 21.8c.4.4 1.1.5 1.8.1l11.9-6.7-3.5-3.2-10.2 9.8Z"/>
    </svg>
    <span className="grid text-left leading-tight"><span className="text-sm">Disponível no</span><span className="text-lg font-semibold">Google Play</span></span>
  </a>
}

function DownloadQr() {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return <figure className="hidden items-center gap-3 border-l border-[#dce6ed] pl-5 sm:flex">
    <a href={play} aria-label="Abrir QuittoPay no Google Play" className="grid shrink-0 place-items-center rounded-lg border border-[#dce6ed] bg-white p-1"><img src={`${base}site/google-play-qr.svg`} alt="" width="88" height="88" onError={() => setFailed(true)} className="size-[88px]"/></a>
    <figcaption className="max-w-[100px] text-sm leading-5 text-campaign-copy">Escaneie com a câmera do celular</figcaption>
  </figure>
}

function Phone() {
  const [failed, setFailed] = useState(false)
  return <div className="relative aspect-[720/1600] w-full max-w-[205px] rounded-[1.7rem] border border-[#748da1] bg-[#142432] p-[5px] shadow-[0_22px_38px_-17px_#274865] sm:max-w-[220px]">
    <div className="overflow-hidden rounded-[1.35rem]">
      {failed ? <p className="grid aspect-[720/1600] place-items-center px-4 text-center text-sm text-white">Prévia da tela indisponível.</p> : <img src={`${base}site/inicio.webp`} width="720" height="1600" fetchPriority="high" decoding="async" alt="Visão geral do QuittoPay com saldo, contas e vencimentos." onError={() => setFailed(true)} className="block h-auto w-full"/>}
    </div>
  </div>
}

const features = [
  { name: 'Contas e vencimentos', icon: 'calendar', copy: 'Veja as contas que já pagou e as que ainda vão vencer.', screen: 'contas' },
  { name: 'Importação de documentos', icon: 'file', copy: 'Importe contas, faturas, boletos e comprovantes.' },
  { name: 'Gráficos de gastos', icon: 'chart', copy: 'Compare renda e despesas e veja os gastos por categoria.', screen: 'graficos' },
] as const

export default function Landing() {
  return <div id="inicio" className="min-h-screen bg-white font-campaign text-campaign-ink">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded-lg focus:bg-white focus:p-3">Ir para o conteúdo</a>
    <header className="relative z-10 border-b border-[#dce8ef] bg-white">
      <div className={`${wrap} flex min-h-[72px] flex-wrap items-center justify-between gap-x-3 gap-y-0 py-2 sm:py-3`}>
        <Logo/>
        <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-x-4 text-sm font-semibold text-campaign-copy sm:gap-x-7">
          <a href="#recursos" className="inline-flex min-h-11 items-center rounded-md hover:text-campaign-accent">Recursos</a>
          <a href="#privacidade" className="inline-flex min-h-11 items-center rounded-md hover:text-campaign-accent">Privacidade</a>
        </nav>
      </div>
    </header>

    <main id="conteudo">
      <section aria-labelledby="hero-title">
        <div className={`${wrap} grid items-center gap-8 pt-11 pb-9 md:grid-cols-[1.1fr_.9fr] md:gap-8 md:py-12 lg:gap-16`}>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-campaign-accent">Controle financeiro para Android</p>
            <h1 id="hero-title" className="mt-4 max-w-[590px] font-sans text-[clamp(2.4rem,5.3vw,4.65rem)] leading-[1.05] font-extrabold tracking-[-.065em]">Suas contas <em className="block font-editorial font-[560] tracking-[-.055em] text-campaign-accent">em ordem.</em></h1>
            <p className="mt-5 max-w-[440px] text-base leading-7 text-campaign-copy sm:text-lg sm:leading-8">Acompanhe vencimentos e gastos. Importe contas, faturas, boletos e comprovantes em um só lugar.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PlayLink/>
              <DownloadQr/>
            </div>
            <p className="mt-4 text-sm leading-6 text-campaign-copy">Grátis para Android. O app não movimenta dinheiro.</p>
          </div>
          <figure className="flex w-full flex-col items-center rounded-[1.6rem] bg-[#ecf5fa] px-5 pt-6 pb-4">
            <Phone/>
            <figcaption className="mt-3 text-center text-sm text-campaign-copy">Visão geral do app · Dados demonstrativos</figcaption>
          </figure>
        </div>
      </section>

      <section id="recursos" aria-labelledby="features-title" className={`${wrap} scroll-mt-6`}>
        <div className="border-t border-[#dce6ed] py-8 sm:py-10">
          <h2 id="features-title" className="text-2xl font-semibold tracking-tight">O que você pode fazer</h2>
          <ul className="mt-5 grid gap-x-9 gap-y-5 md:grid-cols-3">
            {features.map(item => <li key={item.name} className="flex min-w-0 items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#ecf5fa] text-campaign-accent"><Icon name={item.icon} size={18}/></span>
              <div><h3 className="text-base leading-6 font-semibold">{item.name}</h3><p className="mt-1 text-sm leading-6 text-campaign-copy">{item.copy}</p>
                {'screen' in item && <a href={`${base}site/${item.screen}.webp`} target="_blank" rel="noopener" aria-label={`Ver tela de ${item.name.toLowerCase()} em nova aba`} className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-campaign-accent hover:underline">Ver tela <Icon name="external" size={15}/></a>}
              </div>
            </li>)}
          </ul>
        </div>
      </section>

      <section id="privacidade" aria-labelledby="privacy-title" className={`${wrap} scroll-mt-6 pb-9 sm:pb-12`}>
        <div className="flex items-start gap-3 rounded-2xl bg-[#f2f7fa] p-4 sm:gap-4 sm:p-6">
          <span className="mt-1 shrink-0 text-campaign-accent"><Icon name="shield" size={23}/></span>
          <div><h2 id="privacy-title" className="text-lg font-semibold">Seus registros ficam no aparelho</h2>
            <p className="mt-1 max-w-[670px] text-sm leading-6 text-campaign-copy">Contas e comprovantes não são sincronizados automaticamente com a nuvem do QuittoPay.</p>
            <a href={policy} className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-campaign-accent hover:underline">Como seus dados são tratados <Icon name="arrow" size={16}/></a></div>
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

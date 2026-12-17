import { useState } from 'react'

const base = import.meta.env.BASE_URL
const play = 'https://play.google.com/store/apps/details?id=com.quitto.pay'
const policy = `${base}privacy-policy.html`
const terms = `${base}terms.html`
const instagram = 'https://www.instagram.com/quittopay'
const wrap = 'mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-12'
const glyph = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  file: <path d="M13 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9l-6-6Zm0 0v6h6m-7 3v5m-2-2 2 2 2-2"/>,
  chart: <path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/>,
  shield: <path d="M12 22s7-3 7-10V6l-7-4-7 4v6c0 7 7 10 7 10Zm-3-10 2 2 4-4"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 8h3"/></>,
  external: <path d="M13 5h6v6m0-6-8 8m6 0v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5"/>,
  card: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/></>,
  voice: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6"/></>,
  backup: <><path d="M4 8h16v12H4zM3 4h18v4H3zM9 13h6"/></>,
} as const

function Icon({ name, size = 20 }: { name: keyof typeof glyph; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{glyph[name]}</svg>
}

function Logo() {
  const [failed, setFailed] = useState(false)
  return <a href={base} aria-label="QuittoPay, início" className="inline-flex min-h-11 shrink-0 items-center rounded-lg">
    {!failed && <img src={`${base}site/marca-transparente.webp?v=oficial`} width="39" height="39" alt="" className="size-8 object-contain sm:size-[39px]" onError={() => setFailed(true)}/>}
    <span className="-ml-0.5 font-sans text-xl leading-none font-extrabold tracking-[-.065em] sm:text-[23px]">{failed ? 'Quitto' : 'uitto'}<span className="text-[#87eadd]">Pay</span></span>
  </a>
}

function PlayLink() {
  return <a href={play} className="inline-flex min-h-[56px] w-full items-center justify-center gap-3 min-[400px]:w-auto rounded-xl border border-[#55718b] bg-[#0a1725] px-4 py-2.5 text-white transition-colors hover:bg-[#21405a]">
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
  return <figure className="hidden items-center gap-3 border-l border-[#3e5670] pl-5 md:flex">
    <a href={play} aria-label="Abrir QuittoPay no Google Play" className="grid shrink-0 place-items-center rounded-lg border border-[#dce6ed] bg-white p-1"><img src={`${base}site/google-play-qr.svg`} alt="" width="88" height="88" onError={() => setFailed(true)} className="size-[88px]"/></a>
    <figcaption className="max-w-[100px] text-sm leading-5 text-[#c3d1df]">Escaneie com a câmera do celular</figcaption>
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
  { name: 'Contas e lembretes', icon: 'calendar', copy: 'Cadastre contas manualmente ou importe contas e boletos. Configure lembretes para não perder os vencimentos.', screen: 'contas' },
  { name: 'Faturas de cartão', icon: 'card', copy: 'Importe faturas do cartão, categorize as compras e analise os gastos de cada fatura.' },
  { name: 'Controle de gastos', icon: 'chart', copy: 'Registre despesas pessoais e veja nos gráficos para onde vai seu dinheiro.', screen: 'graficos' },
  { name: 'Assistente de voz', icon: 'voice', copy: 'Faça lançamentos por voz e use comandos compatíveis com o app.' },
  { name: 'Comprovantes', icon: 'file', copy: 'Importe comprovantes para organizar seus registros e exporte os arquivos quando precisar.' },
  { name: 'Backup', icon: 'backup', copy: 'Crie uma cópia dos seus registros e restaure o backup quando precisar.' },
] as const

export default function Landing() {
  return <div id="inicio" className="min-h-screen bg-[#101f30] font-campaign text-[#f2f7fc]">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded-lg focus:bg-white focus:p-3 focus:text-[#10243a]">Ir para o conteúdo</a>
    <header className="relative z-10 border-b border-[#2d4359] bg-[#0e1c2c]">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 pt-2 sm:flex sm:min-h-[72px] sm:justify-between sm:gap-6 sm:py-3`}>
        <div><Logo/></div>
        <a href={play} className="col-start-2 row-start-1 inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-[#6d8c9c] sm:ml-auto px-3 text-sm font-semibold text-[#d8e7ef] hover:bg-[#21405a]" aria-label="Baixar QuittoPay no Google Play">Baixar app</a>
        <nav aria-label="Navegação principal" className="col-span-2 col-start-1 row-start-2 flex flex-wrap items-center gap-x-5 border-t border-[#2d4359] text-sm font-semibold text-[#c3d1df] sm:gap-x-6 sm:border-0">
          <a href="#recursos" className="inline-flex min-h-11 items-center rounded-md hover:text-[#87eadd]">Recursos</a>
          <a href="#privacidade" className="inline-flex min-h-11 items-center rounded-md hover:text-[#87eadd]">Privacidade</a>
        </nav>
      </div>
    </header>

    <main id="conteudo">
      <section aria-labelledby="hero-title" className="bg-[radial-gradient(ellipse_at_76%_50%,#25425a,#101f30_68%)]">
        <div className={`${wrap} grid items-center gap-6 pt-8 pb-7 sm:pt-11 md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] md:gap-8 md:py-12 lg:gap-16`}>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#87eadd]">Controle financeiro para Android</p>
            <h1 id="hero-title" className="mt-4 max-w-[590px] font-sans text-[clamp(2rem,6vw,4.65rem)] leading-[1.05] font-extrabold tracking-[-.065em]">Suas contas <em className="block font-editorial font-[560] tracking-[-.055em] text-[#87eadd]">em ordem.</em></h1>
            <p className="mt-5 max-w-[460px] text-base leading-7 text-[#d4dfeb] sm:text-lg sm:leading-8">Organize contas e faturas, acompanhe seus gastos e receba lembretes antes do vencimento. Tudo sem planilha do Excel.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PlayLink/>
              <DownloadQr/>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#c3d1df]">Grátis para Android · Acesso com sua conta Google</p>
          </div>
          <div className="flex min-w-0 flex-col items-center pb-2 md:px-5 md:pt-6 md:pb-4">
            <Phone/>
          </div>
        </div>
      </section>

      <section id="recursos" aria-labelledby="features-title" className={`${wrap} scroll-mt-6`}>
        <div className="border-t border-[#334b61] py-8 sm:py-10">
          <h2 id="features-title" className="text-2xl font-semibold tracking-tight">O que você pode fazer</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(item => <li key={item.name} className="flex min-w-0 items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#213b50] text-[#87eadd]"><Icon name={item.icon} size={18}/></span>
              <div><h3 className="text-base leading-6 font-semibold">{item.name}</h3><p className="mt-1 text-sm leading-6 text-[#c3d1df]">{item.copy}</p>
                {'screen' in item && <a href={`${base}site/${item.screen}.webp`} target="_blank" rel="noopener" aria-label={`Ver tela de ${item.name.toLowerCase()} em nova aba`} className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-[#87eadd] hover:underline">Ver tela <Icon name="external" size={15}/></a>}
              </div>
            </li>)}
          </ul>
        </div>
      </section>

      <section id="privacidade" aria-labelledby="privacy-title" className={`${wrap} scroll-mt-6 pb-9 sm:pb-12`}>
        <div className="flex items-start gap-3 rounded-2xl border border-[#3b536a] bg-[#182d42] p-4 sm:gap-4 sm:p-6">
          <span className="mt-1 shrink-0 text-[#87eadd]"><Icon name="shield" size={23}/></span>
          <div><h2 id="privacy-title" className="text-lg font-semibold">Seus registros ficam no aparelho</h2>
            <p className="mt-1 max-w-[750px] text-sm leading-6 text-[#c3d1df]">O login com Google facilita o acesso. Seus registros financeiros e arquivos ficam no aparelho, sem sincronização automática com a nuvem do QuittoPay. Você decide quando exportar ou compartilhar um arquivo ou backup.</p>
            <p className="mt-2 text-sm leading-6 text-[#c3d1df]">O QuittoPay é um app de controle financeiro pessoal. Não é um banco, não movimenta dinheiro e não se conecta ao Open Finance.</p>
            <a href={policy} className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-[#87eadd] hover:underline">Como seus dados são tratados <Icon name="arrow" size={16}/></a></div>
        </div>
      </section>
    </main>

    <footer className="border-t border-[#2d4359] bg-[#0e1c2c]">
      <div className={`${wrap} flex flex-col items-start gap-2 py-5 md:flex-row md:items-center md:justify-between md:gap-6`}>
        <Logo/>
        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-5 text-sm font-semibold text-[#c3d1df]">
          <a href={instagram} aria-label="Instagram do QuittoPay, @quittopay" className="inline-flex min-h-11 items-center gap-2 rounded-md hover:text-[#87eadd]">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
              <defs><radialGradient id="landing-instagram" cx=".25" cy="1" r="1.15"><stop stopColor="#feda75"/><stop offset=".29" stopColor="#fa7e1e"/><stop offset=".58" stopColor="#d62976"/><stop offset=".82" stopColor="#962fbf"/><stop offset="1" stopColor="#4f5bd5"/></radialGradient></defs>
              <rect width="24" height="24" rx="6" fill="url(#landing-instagram)"/>
              <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="white" strokeWidth="1.65"/>
              <circle cx="12" cy="12" r="3.2" fill="none" stroke="white" strokeWidth="1.65"/>
              <circle cx="16.25" cy="7.8" r="1" fill="white"/>
            </svg>
            @quittopay
          </a>
          <a href={policy} className="inline-flex min-h-11 items-center rounded-md hover:text-[#87eadd]">Política de Privacidade</a>
          <a href={terms} className="inline-flex min-h-11 items-center rounded-md hover:text-[#87eadd]">Termos de Uso</a>
          <a href={`${base}?view=estudio`} className="inline-flex min-h-11 items-center rounded-md hover:text-[#87eadd]">Estúdio Social</a>
        </nav>
      </div>
    </footer>
  </div>
}

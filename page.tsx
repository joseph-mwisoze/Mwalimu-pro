import Link from "next/link";
export default function Home() {
  return <main className="wrap">
    <header><div className="logo">MP</div><div><h1>MWALIMU PRO</h1><p>TEKNOLOJIA KWA MAENDELEO YA ELIMU</p></div></header>
    <section className="hero">
      <span className="tag">Jukwaa la walimu Tanzania</span>
      <h2>Andaa kazi za ufundishaji kwa urahisi.</h2>
      <p>Sehemu moja ya maandalio, maazimio ya kazi, ratiba, nukuu, mitihani na nyaraka za elimu jumuishi.</p>
      <div className="actions"><Link className="primary" href="/ingia">Ingia kwenye akaunti</Link><a className="secondary" href="#huduma">Angalia huduma</a></div>
    </section>
    <section id="huduma"><h2>Huduma za MWALIMU PRO</h2><div className="cards">
      {[
        ["Maandalio ya masomo","Andaa maandalio kwa darasa, somo na mada."],
        ["Maazimio ya kazi","Panga mada na shughuli kwa muhula au mwaka."],
        ["Ratiba kuu","Panga vipindi na tambua migongano ya ratiba."],
        ["Maktaba ya nukuu","Hifadhi na tafuta nukuu za masomo."],
        ["Mitihani na tathmini","Tengeneza maswali na tathmini za wanafunzi."],
        ["Elimu jumuishi","Andaa mikakati inayozingatia mahitaji mbalimbali."]
      ].map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}
    </div></section>
    <footer>© {new Date().getFullYear()} MWALIMU PRO · Toleo la kuanzia</footer>
  </main>;
}
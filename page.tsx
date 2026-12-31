import Link from "next/link";
const modules = [
 ["Maandalio ya masomo","Andaa maandalio ya somo kwa hatua."],
 ["Maazimio ya kazi","Panga mada na umahiri kwa muhula."],
 ["Ratiba kuu","Panga ratiba na tambua migongano."],
 ["Mitihani na mazoezi","Andaa maswali na tathmini."],
 ["Elimu jumuishi","Panga usaidizi kulingana na mahitaji ya wanafunzi."],
 ["Maktaba ya nyaraka","Hifadhi nyaraka na nyenzo za kufundishia."]
];
export default function Home() {
 return <><header className="top"><div className="wrap"><strong>MWALIMU PRO</strong><div>TEKNOLOJIA KWA MAENDELEO YA ELIMU</div></div></header>
 <main className="wrap"><section className="hero"><div className="tag">JUKWAA LA WALIMU TANZANIA</div><h1>Karibu MWALIMU PRO</h1><p className="muted">Jukwaa linalolenga kurahisisha maandalizi ya ufundishaji na ujifunzaji kuanzia elimu ya awali hadi darasa la saba.</p><Link className="btn" href="/kuhusu">Kuhusu mfumo</Link><Link className="btn" href="/ingia">Ingia</Link></section>
 <div className="grid">{modules.map(([title,desc])=><section className="item" key={title}><h3>{title}</h3><p className="muted">{desc}</p></section>)}</div>
 <p className="muted">Toleo la mwanzo: baadhi ya vipengele bado vinaandaliwa. Usihifadhi taarifa nyeti katika toleo hili.</p></main><footer>MWALIMU PRO · Tanzania</footer></>;
}

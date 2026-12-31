import Link from "next/link";

export default function Home() {
  return (
    <main style={{
      fontFamily: "Arial",
      padding: 25,
      maxWidth: 900,
      margin: "auto",
      color: "#17324d"
    }}>
      <h1 style={{color: "#0b65b8", fontSize: 32}}>
        MWALIMU PRO
      </h1>

      <h3>TEKNOLOJIA KWA MAENDELEO YA ELIMU</h3>

      <p>
        Karibu kwenye jukwaa la kidijitali linalowawezesha
        walimu kuboresha ufundishaji na ujifunzaji.
      </p>

      <h2>HUDUMA ZETU</h2>

      <ul>
        <li>Maandalio ya masomo</li>
        <li>Maazimio ya kazi</li>
        <li>Ratiba za shule</li>
        <li>Mitihani na tathmini</li>
        <li>Elimu jumuishi</li>
        <li>Maktaba ya nyaraka</li>
      </ul>

      <p>
        Jukwaa kwa walimu kuanzia elimu ya awali hadi
        darasa la saba.
      </p>

      <Link href="/ingia">
        <button style={{
          background: "#0b65b8",
          color: "white",
          padding: 14,
          border: 0,
          borderRadius: 8
        }}>
          INGIA KWENYE AKAUNTI
        </button>
      </Link>
    </main>
  );
}

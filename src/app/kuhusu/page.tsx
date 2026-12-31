import Link from "next/link";

export default function Kuhusu() {
  return (
    <main style={{maxWidth:850, margin:"30px auto", padding:22, fontFamily:"Arial"}}>
      <h1 style={{color:"#083b78"}}>KUHUSU MWALIMU PRO</h1>

      <h2>TEKNOLOJIA KWA MAENDELEO YA ELIMU</h2>

      <p>
        MWALIMU PRO ni jukwaa la kidijitali linalolenga kurahisisha
        kazi za walimu nchini Tanzania kwa kutumia teknolojia.
      </p>

      <h3>DHAMIRA YETU</h3>
      <p>
        Kusaidia walimu kuandaa, kuhifadhi na kuboresha kazi zao
        za ufundishaji na ujifunzaji.
      </p>

      <h3>HUDUMA ZINAZOLENGWA</h3>
      <ul>
        <li>Maandalio ya masomo.</li>
        <li>Maazimio ya kazi.</li>
        <li>Ratiba za shule.</li>
        <li>Mitihani na tathmini.</li>
        <li>Elimu jumuishi.</li>
        <li>Maktaba ya nyaraka za elimu.</li>
      </ul>

      <p>
        Jukwaa hili linalenga walimu wa elimu ya awali hadi darasa la saba.
      </p>

      <Link href="/">Rudi mwanzo</Link>
    </main>
  );
}

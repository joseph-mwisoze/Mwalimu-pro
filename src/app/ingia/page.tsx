"use client";

import { useState } from "react";
import Link from "next/link";

export default function Ingia() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{maxWidth:420, margin:"40px auto", padding:20, fontFamily:"Arial"}}>
      <h1 style={{color:"#083b78"}}>MWALIMU PRO</h1>
      <h2>Ingia kwenye akaunti</h2>
      <p>Karibu kwenye jukwaa la walimu.</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <label barua pepe</label>
        <input
          type="email"
          placeholder="Barua pepe"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{display:"block", width:"100%", padding:12, margin:"10px 0"}}
        />

        <label>Nenosiri</label>
        <input
          type="password"
          placeholder="Nenosiri"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{display:"block", width:"100%", padding:12, margin:"10px 0"}}
        />

        <button type="submit" style={{background:"#0b65b8", color:"white", padding:12, border:0, borderRadius:8, width:"100%"}}>
          Ingia
        </button>
      </form>

      <p><Link href="/">Rudi mwanzo</Link></p>
    </main>
  );
}

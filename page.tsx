"use client";

import { useState } from "react";
import Link from "next/link";

export default function Ingia() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{ maxWidth: 420, margin: "40px auto", padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ color: "#083b78" }}>MWALIMU PRO</h1>
      <h2>Ingia kwenye akaunti</h2>
      <p>Karibu kwenye jukwaa la walimu.</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <label>Barua pepe</label>
        <input
          type="email"
          placeholder="Barua pepe"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 16px" }}
        />

        <label>Nenosiri</label>
        <input
          type="password"
          placeholder="Nenosiri"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 16px" }}
        />

        <button type="submit" style={{ width: "100%", padding: 12, background: "#083b78", color: "white" }}>
          Ingia
        </button>
      </form>

      <p><Link href="/">Rudi mwanzo</Link></p>
    </main>
  );
}

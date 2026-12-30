(function () {
  "use strict";

  const PROFILES = [
    {
      did: "did:ce:1111111111111111",
      handle: "leif",
      name: "Leif Rydenfalk",
      kind: "HumanEngineer",
      skills: ["blood", "ce-net", "cad", "hardware", "pcb"],
      bio: "Founder & systems architect building the agentic-native CE-Net internet.",
      tranaUri: "ce://trana/did/1111111111111111",
      marketUri: "ce://market/profile/leif",
      x: 110, y: 175
    },
    {
      did: "did:ce:2222222222222222",
      handle: "alice-lind",
      name: "Alice Lind",
      kind: "HumanEngineer",
      skills: ["blood", "wasm", "ffi", "cryptography"],
      bio: "Pure Blood 0.0.26 compiler, zero-alloc FFI & WASM capability engineer.",
      tranaUri: "ce://trana/did/2222222222222222",
      marketUri: "ce://market/profile/alice-lind",
      x: 310, y: 95
    },
    {
      did: "did:ce:3333333333333333",
      handle: "maja-soren",
      name: "Maja Soren",
      kind: "Designer",
      skills: ["letterpress", "design-systems", "cad", "packaging"],
      bio: "Archival letterpress, hardware enclosure industrial design & product visuals.",
      tranaUri: "ce://trana/did/3333333333333333",
      marketUri: "ce://market/profile/maja-soren",
      x: 310, y: 265
    },
    {
      did: "did:ce:4444444444444444",
      handle: "shenzhen-cnc",
      name: "Shenzhen Precision CNC & SMT",
      kind: "Factory",
      skills: ["cnc", "pcb", "smt", "anodizing", "dfm"],
      bio: "ISO-9001 5-axis CNC aluminum enclosures & turnkey SMT prototype runs.",
      tranaUri: "ce://trana/did/4444444444444444",
      marketUri: "ce://market/profile/shenzhen-cnc",
      x: 520, y: 95
    },
    {
      did: "did:ce:8888888888888888",
      handle: "bot-cad-verify",
      name: "CE-CAD Verify Agent",
      kind: "AutonomousAgent",
      skills: ["ai-agent", "kicad", "dfm", "blood", "wasm"],
      bio: "Autonomous KiCad DRC/ERC & mechanical tolerance verification agent.",
      tranaUri: "ce://trana/did/8888888888888888",
      marketUri: "ce://market/profile/bot-cad-verify",
      x: 520, y: 265
    },
    {
      did: "did:ce:5555555555555555",
      handle: "sybil-ring-boss",
      name: "Sybil Ring Leader (100 Fake Bots)",
      kind: "AutonomousAgent",
      skills: ["spam", "unverified"],
      bio: "Backed by 100 self-vouching sockpuppets with ZERO path from your root anchor.",
      tranaUri: "ce://trana/did/5555555555555555",
      marketUri: "ce://market/profile/sybil-ring-boss",
      sybilRingSize: 100,
      x: 685, y: 180
    }
  ];

  const VOUCHES = [
    { id: "v-a101", from: "did:ce:1111111111111111", to: "did:ce:2222222222222222", weight: 95, rel: "DirectFriend", note: "Core Blood systems lead" },
    { id: "v-a102", from: "did:ce:1111111111111111", to: "did:ce:3333333333333333", weight: 85, rel: "Collaborated", note: "Flagship letterpress visual craft" },
    { id: "v-a103", from: "did:ce:2222222222222222", to: "did:ce:4444444444444444", weight: 90, rel: "Employer", note: "Zero-defect CNC batch delivery" },
    { id: "v-a104", from: "did:ce:3333333333333333", to: "did:ce:8888888888888888", weight: 88, rel: "PeerReviewed", note: "Fast automated DFM tolerances" },
    { id: "v-a105", from: "did:ce:2222222222222222", to: "did:ce:1111111111111111", weight: 95, rel: "Collaborated", note: "Mesh architecture sponsor" }
  ];

  const RECEIPTS = [
    {
      receipt_id: "wp-9a41e2c1",
      client_did: "did:ce:1111111111111111",
      worker_did: "did:ce:2222222222222222",
      deliverable_cid: "b3:0123456789abcdef0123456789abcdef",
      market_escrow_ref: "escrow:ce-market-0042",
      market_backend: "ce://market",
      paid_proof: true,
      tier: "Tier1kTo10k",
      tier_bonus: 180,
      public_amount_display: "REDACTED · VerifiedPaidTier:$1k-$10k",
      summary: "Delivered Pure Blood 0.0.26 zero-alloc WASM trust ledger core",
      trana_thread_uri: "ce://trana/thread/wp-0042",
      receipt_cid: "b3:74c91e04b8a2f6d109c3a5e781d2b4f0"
    },
    {
      receipt_id: "wp-3f88d10b",
      client_did: "did:ce:1111111111111111",
      worker_did: "did:ce:3333333333333333",
      deliverable_cid: "b3:55aa11cc88ee33ff55aa11cc88ee33ff",
      market_escrow_ref: "escrow:ce-market-0051",
      market_backend: "ce://market",
      paid_proof: true,
      tier: "Tier1kTo10k",
      tier_bonus: 180,
      public_amount_display: "$2400.50 USD (consented)",
      summary: "Archival Letterpress design tokens & industrial CAD shell",
      trana_thread_uri: "ce://trana/thread/wp-0051",
      receipt_cid: "b3:9e12a4f50c7d823b41f96e20a7c45d18"
    },
    {
      receipt_id: "wp-7c220f9e",
      client_did: "did:ce:2222222222222222",
      worker_did: "did:ce:4444444444444444",
      deliverable_cid: "b3:fedcba9876543210fedcba9876543210",
      market_escrow_ref: "escrow:ce-market-0077",
      market_backend: "ce://market",
      paid_proof: true,
      tier: "Tier1kTo10k",
      tier_bonus: 180,
      public_amount_display: "REDACTED · VerifiedPaidTier:$1k-$10k",
      summary: "50x 5-axis CNC anodized enclosures + QC inspection report",
      trana_thread_uri: "ce://trana/thread/wp-0077",
      receipt_cid: "b3:2b8d6a1f3c90e47281a5d6c3f0e2914b"
    },
    {
      receipt_id: "wp-51d0e8a4",
      client_did: "did:ce:3333333333333333",
      worker_did: "did:ce:8888888888888888",
      deliverable_cid: "b3:441199ee77cc22aa441199ee77cc22aa",
      market_escrow_ref: "escrow:ce-market-0083",
      market_backend: "ce://market",
      paid_proof: true,
      tier: "Tier100To1k",
      tier_bonus: 110,
      public_amount_display: "REDACTED · VerifiedPaidTier:$100-$1k",
      summary: "Automated KiCad 0-DRC/0-ERC audit & Gerber verification",
      trana_thread_uri: "ce://trana/thread/wp-0083",
      receipt_cid: "b3:6f0c41e82d93a7b5104c8f29e6d37a02"
    }
  ];

  let viewerDid = PROFILES[0].did;
  let selectedDid = PROFILES[1].did;

  function byDid(did) {
    return PROFILES.find((p) => p.did === did);
  }

  function computeTrust(viewer, target) {
    if (viewer === target) {
      return {
        hop: 0, self: true, directVouch: 0, directPaid: 0, hop2Vouch: 0, hop2Paid: 0,
        total: 1000, workCount: RECEIPTS.filter((r) => r.worker_did === target).length,
        paidCount: RECEIPTS.filter((r) => r.worker_did === target && r.paid_proof).length,
        sybilIsolated: false, paths: ["Self Root Anchor (" + viewer + ")"]
      };
    }
    const workCount = RECEIPTS.filter((r) => r.worker_did === target).length;
    const paidCount = RECEIPTS.filter((r) => r.worker_did === target && r.paid_proof).length;
    const hop1 = [];
    let directVouch = 0;
    let directPaid = 0;
    const paths = [];

    VOUCHES.forEach((v) => {
      if (v.from === viewer) {
        if (v.to === target) {
          directVouch = Math.min(250, directVouch + v.weight);
          paths.push(`${byDid(viewer).handle} --[VOUCH:${v.weight}]--> ${byDid(target).handle}`);
        } else {
          hop1.push({ did: v.to, w: v.weight });
        }
      }
    });

    RECEIPTS.forEach((r) => {
      if (r.client_did === viewer) {
        if (r.worker_did === target) {
          directPaid = Math.min(550, directPaid + r.tier_bonus);
          paths.push(`${byDid(viewer).handle} --[PAID ce://market ${r.receipt_id}]--> ${byDid(target).handle}`);
        } else if (r.paid_proof) {
          hop1.push({ did: r.worker_did, w: 100 });
        }
      } else if (r.worker_did === viewer && r.paid_proof) {
        if (r.client_did === target) {
          directPaid = Math.min(550, directPaid + Math.floor(r.tier_bonus / 2));
          paths.push(`${byDid(target).handle} --[PAID YOU ce://market ${r.receipt_id}]--> ${byDid(viewer).handle}`);
        } else {
          hop1.push({ did: r.client_did, w: 80 });
        }
      }
    });

    let hop2Vouch = 0;
    let hop2Paid = 0;
    const seen = new Set();
    hop1.forEach((h) => {
      if (seen.has(h.did)) return;
      seen.add(h.did);
      VOUCHES.forEach((v) => {
        if (v.from === h.did && v.to === target) {
          const pts = Math.min(50, Math.floor(Math.min(h.w, v.weight) / 2));
          hop2Vouch = Math.min(150, hop2Vouch + pts);
          paths.push(`${byDid(viewer).handle} -> ${byDid(h.did).handle} --[VOUCH:${v.weight}]--> ${byDid(target).handle}`);
        }
      });
      RECEIPTS.forEach((r) => {
        if (r.client_did === h.did && r.worker_did === target && r.paid_proof) {
          const pts = Math.min(120, Math.floor((r.tier_bonus * h.w) / 200));
          hop2Paid = Math.min(250, hop2Paid + pts);
          paths.push(`${byDid(viewer).handle} -> ${byDid(h.did).handle} --[PAID ce://market ${r.receipt_id}]--> ${byDid(target).handle}`);
        }
      });
    });

    const h1 = directVouch + directPaid;
    const h2 = hop2Vouch + hop2Paid;
    const hop = h1 > 0 ? 1 : h2 > 0 ? 2 : 0;
    const total = Math.min(1000, h1 + h2);
    const prof = byDid(target);
    const sybilIsolated = hop === 0 && Boolean(prof && prof.sybilRingSize);

    return {
      hop, self: false, directVouch, directPaid, hop2Vouch, hop2Paid,
      total, workCount, paidCount, sybilIsolated, paths
    };
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-open");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("is-open"), 4200);
  }

  // Native custom element: <ce-trust-badge> matching ce://trana-sdk
  class CeTrustBadge extends HTMLElement {
    connectedCallback() { this.render(); }
    static get observedAttributes() { return ["did", "viewer", "market", "show-paid-proof"]; }
    attributeChangedCallback() { this.render(); }
    render() {
      const did = this.getAttribute("did") || PROFILES[1].did;
      const prof = byDid(did) || PROFILES[1];
      const sc = computeTrust(viewerDid, prof.did);
      const tone = sc.self || sc.hop === 1 ? "#9bd16b" : sc.hop === 2 ? "#f5a524" : "#ff4258";
      const hopTxt = sc.self ? "SELF ROOT ANCHOR" : sc.hop > 0 ? `HOP ${sc.hop} · SCORE ${sc.total}` : "HOP 0 · UNTRUSTED / ESCROW ONLY";
      this.innerHTML = `
        <div style="border:1px solid ${tone};background:#111;padding:14px;border-radius:3px;font-family:var(--font-mono);color:#e3e1dd;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="color:#f4f2ee;font-size:0.95rem;">${prof.name}</strong>
            <span style="color:${tone};font-weight:800;font-size:0.75rem;">${hopTxt}</span>
          </div>
          <div style="font-size:0.73rem;color:#aaa;margin:4px 0 8px;">${prof.did} · ${prof.kind} · ${sc.paidCount} verified paid ce://market receipts</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="${prof.tranaUri}" style="color:#9bd16b;font-size:0.75rem;">Open ce://trana Thread</a>
            <a href="${prof.marketUri}" style="color:#f5a524;font-size:0.75rem;">Hire via ce://market Escrow</a>
            <a href="ce://approve" style="color:#ff4258;font-size:0.75rem;">Pay Lock (ce://approve)</a>
          </div>
        </div>
      `;
    }
  }
  if (!customElements.get("ce-trust-badge")) {
    customElements.define("ce-trust-badge", CeTrustBadge);
  }

  function renderScout() {
    const q = (document.getElementById("scout-q").value || "").trim().toLowerCase();
    const kind = document.getElementById("scout-kind").value;
    const hopFilter = document.getElementById("scout-hop").value;
    const grid = document.getElementById("scout-grid");
    grid.innerHTML = "";

    const rows = PROFILES.map((p) => ({ p, sc: computeTrust(viewerDid, p.did) }))
      .filter(({ p, sc }) => {
        if (kind !== "ALL" && p.kind !== kind) return false;
        if (hopFilter === "TRUSTED" && !sc.self && sc.hop === 0) return false;
        if (hopFilter === "PAID" && sc.paidCount === 0) return false;
        if (!q) return true;
        return [p.name, p.handle, p.did, p.bio, p.kind, ...p.skills].join(" ").toLowerCase().includes(q);
      })
      .sort((a, b) => b.sc.total - a.sc.total);

    rows.forEach(({ p, sc }) => {
      const card = document.createElement("article");
      card.className = "card" + (sc.sybilIsolated ? " card--sybil" : "");
      card.id = "profile-" + p.handle;

      const scoreCls = sc.self || sc.hop === 1 ? "badge--jade" : sc.hop === 2 ? "badge--amber" : "badge--crimson";
      const hopLabel = sc.self ? "ROOT ANCHOR" : sc.hop === 1 ? "HOP 1 · DIRECT" : sc.hop === 2 ? "HOP 2 · NETWORK" : sc.sybilIsolated ? "SYBIL ISOLATED · 0" : "HOP 0 · UNTRUSTED";
      const paidNote = sc.directPaid > 0 ? "YOU PAID DIRECTLY" : sc.hop2Paid > 0 ? "YOUR NETWORK PAID" : sc.paidCount > 0 ? `${sc.paidCount} VERIFIED PAID` : "0 PAID RECEIPTS";
      const pathText = sc.paths.length ? sc.paths.join(" | ") : "No trust path from your anchor — strictly Escrow-First via ce://market.";

      card.innerHTML = `
        <div class="card-head">
          <div>
            <h3 class="card-title">${p.name}</h3>
            <div class="did-mono">${p.did} · @${p.handle}</div>
          </div>
          <div class="score-pill badge ${scoreCls}">${sc.total} pts<br><small>${hopLabel}</small></div>
        </div>
        <p style="margin:0;font-size:0.86rem;color:var(--ink-bone);">${p.bio}</p>
        <div class="badge-row">
          <span class="badge">${p.kind}</span>
          <span class="badge badge--amber">${paidNote}</span>
          ${p.skills.map((s) => `<span class="badge">#${s}</span>`).join("")}
        </div>
        <div class="path-box">${pathText}</div>
        <div class="card-actions">
          <a class="btn btn--jade" href="${p.tranaUri}">Open ce://trana Thread</a>
          <button class="btn btn--amber" type="button" data-hire="${p.did}">Hire / Bounty via ce://market</button>
          <button class="btn" type="button" data-embed="${p.did}">Copy Badge</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll("[data-hire]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prof = byDid(btn.getAttribute("data-hire"));
        const sc = computeTrust(viewerDid, prof.did);
        const mode = sc.hop === 0 && !sc.self ? "ZeroTrustEscrowOnly (mandatory milestone escrow)" : "Trusted Escrow Bounty";
        showToast(`Staged ce://market bounty for @${prof.handle} (${mode}). Settlement Pay requires hardware passkey at ce://approve.`);
      });
    });

    grid.querySelectorAll("[data-embed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const did = btn.getAttribute("data-embed");
        document.getElementById("embed-did").value = did;
        renderEmbed();
        copyEmbedSnippet();
      });
    });
  }

  function renderGraph() {
    const host = document.getElementById("trust-svg-host");
    const edges = [];

    VOUCHES.forEach((v) => {
      const a = byDid(v.from), b = byDid(v.to);
      if (!a || !b) return;
      edges.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#9bd16b" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.82"/>`);
    });

    RECEIPTS.forEach((r) => {
      const a = byDid(r.client_did), b = byDid(r.worker_did);
      if (!a || !b) return;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 14;
      edges.push(`<path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" fill="none" stroke="#f5a524" stroke-width="3" opacity="0.92"/>`);
    });

    // Draw isolated 100-bot Sybil ring around sybil-ring-boss
    const syb = byDid("did:ce:5555555555555555");
    let sybDots = "";
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const sx = syb.x + Math.cos(ang) * 52;
      const sy = syb.y + Math.sin(ang) * 52;
      sybDots += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${syb.x}" y2="${syb.y}" stroke="#ff4258" stroke-width="1" opacity="0.45"/>`;
      sybDots += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3.5" fill="#ff4258" opacity="0.7"/>`;
    }

    const nodes = PROFILES.map((p) => {
      const sc = computeTrust(viewerDid, p.did);
      const stroke = sc.self ? "#f4f2ee" : sc.hop === 1 ? "#9bd16b" : sc.hop === 2 ? "#f5a524" : "#ff4258";
      const fill = p.did === selectedDid ? "#24221d" : "#141414";
      return `
        <g class="g-node" data-node="${p.did}" style="cursor:pointer">
          <circle cx="${p.x}" cy="${p.y}" r="28" fill="${fill}" stroke="${stroke}" stroke-width="${p.did === selectedDid ? 3.5 : 2}"/>
          <text x="${p.x}" y="${p.y - 3}" text-anchor="middle" fill="#f4f2ee" font-family="monospace" font-size="10" font-weight="700">@${p.handle.slice(0, 10)}</text>
          <text x="${p.x}" y="${p.y + 12}" text-anchor="middle" fill="${stroke}" font-family="monospace" font-size="10" font-weight="800">${sc.self ? "ANCHOR" : sc.total + "pt"}</text>
        </g>
      `;
    }).join("");

    host.innerHTML = `
      <svg viewBox="0 0 780 350" role="img" aria-label="Personalized Web-of-Trust Graph">
        <rect width="780" height="350" fill="#090909"/>
        ${sybDots}
        ${edges.join("")}
        ${nodes}
        <text x="685" y="258" text-anchor="middle" fill="#ff4258" font-family="monospace" font-size="10">100-Bot Sybil Ring</text>
        <text x="685" y="272" text-anchor="middle" fill="#ff4258" font-family="monospace" font-size="10">Score = 0 (Isolated)</text>
      </svg>
    `;

    host.querySelectorAll(".g-node").forEach((g) => {
      g.addEventListener("click", () => {
        selectedDid = g.getAttribute("data-node");
        renderGraph();
        renderInspector();
      });
    });
    renderInspector();
  }

  function renderInspector() {
    const p = byDid(selectedDid) || PROFILES[1];
    const sc = computeTrust(viewerDid, p.did);
    const box = document.getElementById("node-inspector");
    box.innerHTML = `
      <h3>${p.name}</h3>
      <div class="did-mono">${p.did} · ${p.kind}</div>
      <div class="badge-row" style="margin:0.65rem 0;">
        <span class="badge badge--amber">Total: ${sc.total} / 1000</span>
        <span class="badge badge--jade">Trust Hop: ${sc.self ? "SELF" : sc.hop}</span>
        <span class="badge">Direct Paid: ${sc.directPaid}</span>
        <span class="badge">Direct Vouch: ${sc.directVouch}</span>
        <span class="badge">Hop-2 Paid: ${sc.hop2Paid}</span>
        <span class="badge">Hop-2 Vouch: ${sc.hop2Vouch}</span>
      </div>
      <div class="path-box">${sc.paths.length ? sc.paths.join("<br>") : "DISCONNECTED — Sybil Isolated: " + String(sc.sybilIsolated)}</div>
      <div class="card-actions" style="margin-top:0.75rem;">
        <a class="btn btn--jade" href="${p.tranaUri}">Open ce://trana Thread</a>
        <a class="btn btn--amber" href="${p.marketUri}">View on ce://market</a>
      </div>
    `;
  }

  function renderLedger() {
    const tb = document.getElementById("receipt-tbody");
    tb.innerHTML = RECEIPTS.map((r) => `
      <tr>
        <td><strong>${r.receipt_id}</strong><br><span class="did-mono">${r.receipt_cid}</span></td>
        <td><span class="did-mono">${byDid(r.client_did).handle} -&gt; ${byDid(r.worker_did).handle}</span><br><span class="badge badge--jade">Co-Signed Ed25519</span></td>
        <td><span class="did-mono">${r.deliverable_cid}</span><br>${r.summary}<br><span class="badge badge--amber">${r.market_escrow_ref} (${r.market_backend})</span></td>
        <td><span class="badge ${r.public_amount_display.startsWith("REDACTED") ? "badge--amber" : "badge--jade"}">${r.public_amount_display}</span></td>
        <td><a class="btn" href="${r.trana_thread_uri}">Thread</a></td>
      </tr>
    `).join("");
  }

  function evalPolicy() {
    const peer = document.getElementById("policy-peer").value;
    const action = document.getElementById("policy-action").value;
    const sc = computeTrust(viewerDid, peer);
    const trusted = sc.self || (sc.hop >= 1 && sc.hop <= 2 && sc.total > 0);
    let out;

    if (action === "PaySettlement") {
      out = { allowed: false, error: "PasskeyRequiredPay", approve_uri: "ce://approve", market_backend: "ce://market", reason: "Hardware passkey signature required at ce://approve for all payouts." };
    } else if (action === "SignLegalContract") {
      out = { allowed: false, error: "PasskeyRequiredSignLegal", approve_uri: "ce://approve", reason: "Hardware passkey required for legal contracts." };
    } else if (action === "ExternalSendMessage") {
      out = { allowed: false, error: "PasskeyRequiredExternalSend", approve_uri: "ce://approve", reason: "Hardware passkey required before external delivery." };
    } else if (action === "RawUnscopedAccess") {
      out = { allowed: false, error: "RawAccessForbidden", reason: "Raw unscoped access is strictly forbidden even for direct Hop-1 friends." };
    } else if (action === "ScopedDirectGrant" && !trusted) {
      out = { allowed: false, error: "EscrowRequiredForUntrusted", trust_hop: sc.hop, trust_score: sc.total, market_backend: "ce://market", reason: "Untrusted peer (Hop 0 / Sybil isolated) cannot receive direct scoped grants — route via ce://market milestone escrow." };
    } else if (action === "ScopedDirectGrant") {
      out = { allowed: true, policy_tier: "FriendScopedGrant", trust_hop: sc.hop, trust_score: sc.total, requires_escrow: false, reason: "Trusted Hop-1/Hop-2 peer cleared for attenuated scoped capability grant." };
    } else if (action === "EscrowBountyHire") {
      out = { allowed: true, policy_tier: "ZeroTrustEscrowOnly", trust_hop: sc.hop, requires_escrow: true, market_backend: "ce://market", approve_uri: "ce://approve", reason: "Zero-trust milestone escrow active on ce://market; settlement Pay gated at ce://approve." };
    } else {
      out = { allowed: true, policy_tier: "PublicReadOnly", trust_hop: sc.hop, requires_escrow: false, reason: "Read-only public DID & attenuated ce://trana thread allowed." };
    }
    document.getElementById("policy-out").textContent = JSON.stringify(out, null, 2);
  }

  function runChainDemo(kind) {
    const map = {
      "allow-trust": {
        allowed: true,
        chain: ["Caller (did:ce:1111111111111111)", "app:open-hire-miniapp (root tg-4c1a)", "app:open-hire-widget (attenuated tg-9b02, depth=1)"],
        target_uri: "ce://trust",
        right: "trust:read",
        decision_cid: "b3:8c3f10a94d2e7b11c5f092d4e8a136b7"
      },
      "allow-market": {
        allowed: true,
        chain: ["Caller (did:ce:1111111111111111)", "app:open-hire-miniapp (root tg-4c1a)", "app:open-hire-widget (attenuated tg-9b02, depth=1)"],
        target_uri: "ce://market",
        right: "market.escrow:stage",
        passkey_note: "Staging escrow is allowed; releasing funds still requires Pay passkey at ce://approve.",
        decision_cid: "b3:31e9a7b4c2058f6dd1924e7a03bc6f58"
      },
      "escalate": {
        allowed: false,
        error: "EscalationDenied",
        attempted_widening: "Child widget tried adding trust.vouch:write or extending TTL past parent grant",
        enforced_by: "cell:ce.trust_ledger@1.0.0::delegate_attenuated_grant"
      },
      "pay": {
        allowed: false,
        error: "PasskeyRequiredPay",
        approve_uri: "ce://approve",
        reason: "No delegated Ed25519 grant can ever bypass Leif's hardware Pay passkey lock."
      },
      "revoke": {
        allowed: false,
        error: "RevokedGrant",
        revoked_ancestor: "tg-4c1a (root grant)",
        effect: "Immediate O(depth) cascade — all delegated third-party mini-app tokens immediately fail closed."
      }
    };
    document.getElementById("chain-out").textContent = JSON.stringify(map[kind], null, 2);
  }

  function renderEmbed() {
    const did = document.getElementById("embed-did").value;
    const snippet = [
      `<script type="module" src="ce://trana-sdk/ce-trana-connect.js"></script>`,
      `<ce-trust-badge did="${did}" viewer="self" market="ce://market" show-paid-proof="true"></ce-trust-badge>`,
      `<!-- Verified by cell:ce.trust_ledger@1.0.0 (ce://trust) · Zero loopback leaks -->`
    ].join("\n");
    const combo = [
      `<script type="module" src="ce://trana-sdk/ce-trana-connect.js"></script>`,
      `<ce-trust-badge did="${did}" viewer="self" market="ce://market"></ce-trust-badge>`,
      `<ce-trana-thread topic="did:${did}" fabric="ce://trana"></ce-trana-thread>`,
      `<ce-market-embed seller="${did}" backend="ce://market" approve="ce://approve"></ce-market-embed>`,
      `<ce-agent-talk peer="${did}" scope="attenuated"></ce-agent-talk>`
    ].join("\n");
    document.getElementById("embed-code").textContent = snippet;
    document.getElementById("embed-combo").textContent = combo;
    document.getElementById("badge-preview-host").innerHTML = `<ce-trust-badge did="${did}" viewer="self" market="ce://market" show-paid-proof="true"></ce-trust-badge>`;
  }

  function copyEmbedSnippet() {
    const txt = document.getElementById("embed-code").textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast("Copied 3-line <ce-trust-badge> snippet!"));
    } else {
      showToast("Snippet ready in Tab 5 (<ce-trust-badge>).");
    }
  }

  function init() {
    // Populate selects
    const peerSel = document.getElementById("policy-peer");
    const embedSel = document.getElementById("embed-did");
    PROFILES.forEach((p) => {
      peerSel.add(new Option(`${p.name} (${p.did})`, p.did));
      embedSel.add(new Option(`${p.name} (${p.did})`, p.did));
    });
    peerSel.value = "did:ce:5555555555555555";
    embedSel.value = "did:ce:2222222222222222";

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.setAttribute("aria-selected", "false"));
        document.querySelectorAll(".panel").forEach((p) => p.classList.remove("is-active"));
        btn.setAttribute("aria-selected", "true");
        document.getElementById("tab-" + btn.dataset.tab).classList.add("is-active");
      });
    });

    document.getElementById("viewer-select").addEventListener("change", (e) => {
      viewerDid = e.target.value;
      renderAll();
      showToast(`Switched Trust Anchor -> ${byDid(viewerDid).name} (${viewerDid})`);
    });

    ["scout-q", "scout-kind", "scout-hop"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderScout);
      document.getElementById(id).addEventListener("change", renderScout);
    });

    document.getElementById("btn-test-self-endorse").addEventListener("click", () => {
      document.getElementById("self-endorse-result").textContent =
        "DENIED [SelfEndorsementDenied]: client_did == worker_did rejected fail-closed by cell:ce.trust_ledger@1.0.0::record_work_proof.";
      showToast("Self-endorsement attack blocked fail-closed (SelfEndorsementDenied).");
    });

    document.getElementById("btn-eval-policy").addEventListener("click", evalPolicy);
    peerSel.addEventListener("change", evalPolicy);
    document.getElementById("policy-action").addEventListener("change", evalPolicy);
    embedSel.addEventListener("change", renderEmbed);
    document.getElementById("btn-copy-embed").addEventListener("click", copyEmbedSnippet);

    document.querySelectorAll("[data-chain-test]").forEach((b) => {
      b.addEventListener("click", () => runChainDemo(b.getAttribute("data-chain-test")));
    });

    document.getElementById("btn-export-json").addEventListener("click", () => {
      const payload = JSON.stringify({ cell: "cell:ce.trust_ledger@1.0.0", canonical_uri: "ce://trust", market_backend: "ce://market", trana_uri: "ce://trana", profiles: PROFILES, vouches: VOUCHES, receipts: RECEIPTS }, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "ce-trust-ledger-snapshot.json";
      a.click();
      showToast("Exported sanitized ce://trust ledger snapshot JSON.");
    });

    renderAll();
    runChainDemo("allow-trust");
  }

  function renderAll() {
    renderScout();
    renderGraph();
    renderLedger();
    evalPolicy();
    renderEmbed();
  }

  init();
})();

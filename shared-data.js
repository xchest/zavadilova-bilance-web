// Sdilena data a vypocty pro vsechny 3 navrhy (BD Zavadilova 22 — 10. 12. 2026, prosinec k 9. 12. 2026)
window.ZAV = (function () {
  const DATA = {
    contract: 3026061.51,
    doneVVInvoiced: 559059.53,
    doneVVItems: 559059.54,
    odpad: 247597.17,
    dmatBB: 195993.70,
    dmatMarket: 148361.44,
    dupSkrab: 31795.83,
    dupOtluc: 28323.00,
    remBourSO06: 3799.80,
    soupis5Mat: 19466.89,
    workMatCapped: 933683.98,
    workMatRaw: 975580.85,
    hzsRate: 380,
    decHodBase: 290,
    decHod15: 334,
    zaloha: 300000.00,
    invoices: [
      { cislo: "Z920260001 / DD 20260003", typ: "Záloha (nezúčtována)", duzp: "01. 09. 2026", splat: "03. 09. 2026", castka: 300000.00, status: "advance", note: "Uhrazeno 1. 9. (KB č. 9)" },
      { cislo: "FA 20260001", typ: "150 h (odpojení objektu)", duzp: "14. 08. 2026", splat: "13. 09. 2026", castka: 57000.00, status: "paid", note: "Uhrazeno 10. 9. (KB č. 9)" },
      { cislo: "FA 20260002", typ: "Soupis 2 · 38 pol. + 60 h", duzp: "31. 08. 2026", splat: "30. 09. 2026", castka: 251319.39, status: "paid", note: "Uhrazeno 24. 9. (KB č. 9)" },
      { cislo: "FA 20260004", typ: "Soupis 3 · 20 pol. + 150 h", duzp: "30. 09. 2026", splat: "30. 10. 2026", castka: 210865.32, status: "paid", note: "Uhrazeno 27. 10. (KB č. 10)" },
      { cislo: "FA 20260005", typ: "Soupis 4 · 8 pol. + 285 h", duzp: "01. 11. 2026", splat: "01. 12. 2026", castka: 225948.10, status: "unverified_due", note: "Odesláno 23. 11. · chybí KB" },
      { cislo: "FA 20260006", typ: "Soupis 5 · 6 pol. + 462 h", duzp: "30. 11. 2026", splat: "31. 12. 2026", castka: 234586.72, status: "unverified_open", note: "Odesláno 1. 12. · spl. 31. 12." }
    ],
    months: [
      { obdobi: "08/2026", doklady: "FA 1 + FA 2", vv_pc: 38, vv_kc: 228519.39, hzs_hod: 210, hzs_kc: 79800.00 },
      { obdobi: "09/2026", doklady: "FA 4 (S3)", vv_pc: 20, vv_kc: 153865.32, hzs_hod: 150, hzs_kc: 57000.00 },
      { obdobi: "10/2026", doklady: "FA 5 (S4)", vv_pc: 8, vv_kc: 117648.10, hzs_hod: 285, hzs_kc: 108300.00 },
      { obdobi: "11/2026", doklady: "FA 6 (S5)", vv_pc: 6, vv_kc: 59026.72, hzs_hod: 462, hzs_kc: 175560.00 }
    ],
    hzsBuckets: [
      { id: "kont", skupina: "Kontejnery, ruční přesun hmot, úklid", typ: "K ověření proti rozpočtu", hod: 524 },
      { id: "bour", skupina: "Doplňkové bourání (115 h) + drážky/TZB (57 h)", typ: "Práce mimo rozpočet", hod: 172 },
      { id: "odpoj", skupina: "Odpojení objektu (150 h) + přípravné hodiny S2 (10 h)", typ: "Práce mimo rozpočet", hod: 160 },
      { id: "spodni", skupina: "Spodní stavba mimo rozpočet: XPS (59 h) + drenáž (71 h)", typ: "Práce mimo rozpočet", hod: 130 },
      { id: "skrab", skupina: "Škrábání vápna/nátěrů a omítky (11/2026)", typ: "Náhrada plochy rozpočtu", hod: 121 }
    ],
    dmatItems: [
      { pc: 27, so: "SO 01", popis: "ELASTEK 50 SPECIAL MINERAL (185,1 m²)", bb: 55524.42, trh: 39977.58 },
      { pc: 79, so: "SO 02", popis: "Kročejový EPS 60 mm (162,2 m²)", bb: 29200.50, trh: 15388.66 },
      { pc: 126, so: "SO 03", popis: "Kročejový EPS 60 mm (159,6 m²)", bb: 28728.00, trh: 15139.66 },
      { pc: 165, so: "SO 04", popis: "Kročejový EPS 60 mm (47,2 m²)", bb: 8501.22, trh: 4480.14 },
      { pc: 29, so: "SO 01", popis: "ELASTEK 50 SPECIAL MINERAL (31,2 m²)", bb: 9347.98, trh: 6730.54 },
      { pc: 216, so: "SO 10", popis: "Dlažba keramická slinutá R9 (2,97 m²)", bb: 2771.16, trh: 1028.45 },
      { pc: 218, so: "SO 10", popis: "Sokl keramický mrazuvzdorný (2,13 m)", bb: 1190.52, trh: 690.62 },
      { pc: 167, so: "SO 04", popis: "EPS 100 grafit 120 mm (24,8 m²)", bb: 5451.60, trh: 5828.26 },
      { pc: 189, so: "SO 05", popis: "EPS 100 grafit 120 mm (84,5 m²)", bb: 18595.50, trh: 19880.28 },
      { pc: 31, so: "SO 01", popis: "EPS 100 grafit 120 mm (166,7 m²)", bb: 36682.80, trh: 39217.25 }
    ],
    overruns: [
      { pc: 4, so: "SO 01", popis: "Základové desky ze ŽB C 25/30 (23,82 m³)", bb: 76224.00, mat: 100123.07 },
      { pc: 48, so: "SO 01", popis: "Ztužující UA/UW profil dveří do 2,8 m (6 ks)", bb: 7200.00, mat: 12317.73 },
      { pc: 140, so: "SO 03", popis: "Ztužující UA/UW profil dveří do 3,25 m (6 ks)", bb: 7200.00, mat: 12317.73 },
      { pc: 55, so: "SO 01", popis: "Penetrační epoxidový nátěr podlah (24,66 m²)", bb: 1233.00, mat: 3484.65 },
      { pc: 61, so: "SO 02", popis: "Zdivo výplňové z cihel na SMS 5 MPa (0,70 m³)", bb: 2790.00, mat: 4701.20 },
      { pc: 93, so: "SO 02", popis: "Ztužující UA/UW profil dveří do 3,25 m (2 ks)", bb: 2400.00, mat: 4105.91 },
      { pc: 191, so: "SO 06", popis: "Zdivo z broušených cihel (0,83 m²)", bb: 1332.80, mat: 2650.96 },
      { pc: 108, so: "SO 03", popis: "Zdivo výplňové z cihel na SMS 5 MPa (0,21 m³)", bb: 840.00, mat: 1415.42 }
    ],
    trades: [
      { obor: "SDK příčky, podhledy a Fermacell", count: 30, bb: 614584.37, mat_cap: 362383.77, mat_raw: 374325.14 },
      { obor: "Beton, lité potěry a podklady", count: 12, bb: 320757.40, mat_cap: 271824.72, mat_raw: 295723.79 },
      { obor: "Obklady, dlažby a hydroizolace koupelen", count: 23, bb: 298211.31, mat_cap: 61978.42, mat_raw: 61978.42 },
      { obor: "Malby, epoxid a nátěry", count: 9, bb: 284824.15, mat_cap: 58047.82, mat_raw: 60299.47 },
      { obor: "Omítky, štuky a perlinky", count: 16, bb: 199175.37, mat_cap: 43234.16, mat_raw: 43234.16 },
      { obor: "Podkladní desky Cetris 26 mm (prověřit!)", count: 2, bb: 114510.00, mat_cap: 113343.60, mat_raw: 113343.60 },
      { obor: "Hydroizolace a pokládka tepelných izolací", count: 10, bb: 89854.96, mat_cap: 3644.46, mat_raw: 3644.46 },
      { obor: "Zdivo, zazdívky a překlady", count: 12, bb: 29766.91, mat_cap: 19227.03, mat_raw: 23031.81 },
      { obor: "Pomocné konstrukce (lešení)", count: 1, bb: 7808.00, mat_cap: 0.00, mat_raw: 0.00 }
    ],
    sos: [
      { so: "SO 01", name: "1. NP", total: 1110208.71, done: 214016.35, odpad: 131692.60, dmat: 101555.20, dup_skrab: 0.00, dup_otluc: 12450.00, rem_bour: 0.00, mat_cap: 320697.84, mat_raw: 351966.29 },
      { so: "SO 02", name: "2. NP", total: 675486.83, done: 139676.35, odpad: 49923.45, dmat: 29200.50, dup_skrab: 0.00, dup_otluc: 7002.00, rem_bour: 0.00, mat_cap: 195956.36, mat_raw: 199573.47 },
      { so: "SO 03", name: "3. NP", total: 706683.43, done: 118144.31, odpad: 49160.60, dmat: 28728.00, dup_skrab: 19046.02, dup_otluc: 7086.00, rem_bour: 0.00, mat_cap: 212651.93, mat_raw: 218345.08 },
      { so: "SO 04", name: "4. NP", total: 272251.63, done: 36391.92, odpad: 13626.93, dmat: 13952.82, dup_skrab: 6154.44, dup_otluc: 1020.00, rem_bour: 0.00, mat_cap: 107902.97, mat_raw: 107902.97 },
      { so: "SO 05", name: "Podkroví", total: 113585.50, done: 0.00, odpad: 0.00, dmat: 18595.50, dup_skrab: 0.00, dup_otluc: 0.00, rem_bour: 0.00, mat_cap: 87648.03, mat_raw: 87648.03 },
      { so: "SO 06", name: "Schodiště", total: 90322.04, done: 0.00, odpad: 3193.59, dmat: 0.00, dup_skrab: 6595.37, dup_otluc: 765.00, rem_bour: 3799.80, mat_cap: 8526.15, mat_raw: 9844.31 },
      { so: "SO 10", name: "Spodní stavba", total: 57523.37, done: 50830.61, odpad: 0.00, dmat: 3961.68, dup_skrab: 0.00, dup_otluc: 0.00, rem_bour: 0.00, mat_cap: 300.70, mat_raw: 300.70 }
    ],
    negotiation: [
      { n: 1, title: "Odečet materiálu ze 115 stavebních položek", impact: "934–976 tis.", text: "Rozpočet nemá rozpad práce/materiál. Model 4. 11. neobsahuje dopravu/prořez; u 8 položek je materiál dražší než smlouva (+41 897 Kč, hl. ŽB deska +23 899 Kč) a u desek Cetris (114,5 tis.) zbývá na práci jen 1 166 Kč." },
      { n: 2, title: "Kontejnery, ruční nakládka a přesun (524 h)", impact: "+199 120 Kč", text: "Odvoz a skládkovné (247 597 Kč) platí Unlimit přímo. Ověřit oproti rozpočtu, zda ruční vynášení nebylo v bouracích/odpadových položkách." },
      { n: 3, title: "Škrábání a otlučení stropů (hodiny vs. plocha)", impact: "−60 119 Kč", text: "Proti 121 h v listopadu (45 980 Kč) odečítáme 3 pol. škrábání (−31 796 Kč) a 5 pol. otlučení stropů (−28 323 Kč) → výsledkem je úspora −14 139 Kč. Dále 2 drobné bourací položky schodiště (3 800 Kč) k rozhodnutí." },
      { n: 4, title: "Prosinec 1.–9. 12. 2026 (nevyfakturováno)", impact: "110,2–126,9 tis.", text: "Deník hlásí 290 h (8 prac. dnů: překlady, vyzdívky Ytong/Porotherm, bourání oken, kontejnery, zakrytí chodeb; při klíči +15 % 334 h = 126 920 Kč). Hodiny přímo nahrazují až 12 dosud nefakturovaných položek zdiva/překladů (29 767 Kč v BB, čistá práce 10 540 Kč) – po potvrzení rozsahu je neúčtovat podruhé výměrou." },
      { n: 5, title: "Materiál v soupisu č. 5 & reálné faktury Unlimitu", impact: "až 19 467 Kč", text: "V již vyfakturovaném soupisu č. 5 (59 tis.) odhaduje model 4. 11. materiál až 19 467 Kč (ověřit dle dodacích listů). U odpadů a nákupů Unlimitu doplnit skutečné faktury místo odhadu." }
    ]
  };

  const r2 = v => Math.round(v * 100) / 100;
  const fmtKc = (v, sign = false) => (v < 0 ? "−" : (sign && v > 0 ? "+" : "")) + Math.abs(Math.round(v)).toLocaleString("cs-CZ") + "\u00a0Kč";
  const fmtKc2 = (v, sign = false) => (v < 0 ? "−" : (sign && v > 0 ? "+" : "")) + Math.abs(v).toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0Kč";
  const fmtTis = (v, sign = false) => (v < 0 ? "−" : (sign && v > 0 ? "+" : "")) + Math.abs(Math.round(v / 1000)).toLocaleString("cs-CZ") + "\u00a0tis.";
  const fmtMil = v => (v / 1e6).toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0mil.\u00a0Kč";

  const hzsBilledHod = DATA.hzsBuckets.reduce((a, b) => a + b.hod, 0);
  const hzsBilledKc = r2(hzsBilledHod * DATA.hzsRate);
  const billedWork = r2(DATA.doneVVInvoiced + hzsBilledKc);
  const verifiedPaidInv = r2(DATA.invoices.filter(i => i.status === "paid").reduce((a, i) => a + i.castka, 0));
  const verifiedPaidTotal = r2(verifiedPaidInv + DATA.zaloha);

  function compute(opts = {}) {
    const incOtluc = opts.incOtluc !== false;
    const useCap = opts.useCap !== false;
    const incRemBour = !!opts.incRemBour;
    const incDec = !!opts.incDec;
    const dec15 = !!opts.dec15;
    const futHod = parseInt(opts.futHod || 0, 10) || 0;
    const futKc = r2(futHod * DATA.hzsRate);

    const matSPDed = useCap ? DATA.workMatCapped : DATA.workMatRaw;
    const shiftFromAzim = r2(DATA.odpad + DATA.dmatBB + matSPDed);
    const dupTotal = r2(DATA.dupSkrab + (incOtluc ? DATA.dupOtluc : 0) + (incRemBour ? DATA.remBourSO06 : 0));
    const decHod = incDec ? (dec15 ? DATA.decHod15 : DATA.decHodBase) : 0;
    const decKc = r2(decHod * DATA.hzsRate);

    const hzsTotalHod = hzsBilledHod + decHod + futHod;
    const hzsTotalKc = r2(hzsBilledKc + decKc + futKc);

    const azimRemLabor = r2(DATA.contract - DATA.doneVVItems - shiftFromAzim - dupTotal + futKc);
    const azimTotal = r2(billedWork + decKc + azimRemLabor);
    const azimDelta = r2(azimTotal - DATA.contract);

    const unlimitMat = r2(DATA.dmatMarket + DATA.workMatRaw);
    const unlimitDirect = r2(unlimitMat + DATA.odpad);
    const projectTotal = r2(azimTotal + unlimitDirect);
    const projectDelta = r2(projectTotal - DATA.contract);
    const projectDeltaPct = (projectDelta / DATA.contract) * 100;

    const bucketKc = id => r2(DATA.hzsBuckets.find(b => b.id === id).hod * DATA.hzsRate);
    const hzsKont = bucketKc("kont");
    const hzsSkrab = bucketKc("skrab");
    const hzsMimoVV = r2(bucketKc("bour") + bucketKc("odpoj") + bucketKc("spodni") + decKc + futKc);
    const hzsMimoVVHod = DATA.hzsBuckets.filter(b => ["bour","odpoj","spodni"].includes(b.id)).reduce((a,b) => a+b.hod, 0) + decHod + futHod;
    const matPriceDiff = r2(unlimitMat - (DATA.dmatBB + matSPDed));
    const swapSkrab = r2(hzsSkrab - dupTotal);

    const settleNow = r2((billedWork + decKc) - verifiedPaidTotal);
    const cashLeftFull = r2(azimRemLabor + settleNow);

    return {
      incOtluc, useCap, incRemBour, incDec, dec15, futHod, futKc,
      hzsBilledHod, hzsBilledKc, billedWork, verifiedPaidInv, verifiedPaidTotal,
      matSPDed, shiftFromAzim, dupTotal, decHod, decKc, hzsTotalHod, hzsTotalKc,
      azimRemLabor, azimTotal, azimDelta, unlimitMat, unlimitDirect, projectTotal, projectDelta, projectDeltaPct,
      hzsKont, hzsSkrab, hzsMimoVV, hzsMimoVVHod, matPriceDiff, swapSkrab, settleNow, cashLeftFull
    };
  }

  // Sdilena HTML data pro vysouvaci panely (Drawer)
  function drawerHtml(section, st) {
    if (section === "azim") {
      return {
        title: "Přepočet zakázky AZIM (odečty vs. hodiny)",
        body: `
          <table class="dr-tbl">
            <thead><tr><th>Krok přepočtu</th><th class="num">Bez DPH</th></tr></thead>
            <tbody>
              <tr><td><b>Podepsaná smlouva (218 položek)</b></td><td class="num"><b>${fmtKc2(DATA.contract)}</b></td></tr>
              <tr><td>(→) Přesun na Unlimit: odpady (11 pol.)</td><td class="num amb">${fmtKc2(-DATA.odpad)}</td></tr>
              <tr><td>(→) Přesun na Unlimit: samostatný materiál (10 pol.)</td><td class="num amb">${fmtKc2(-DATA.dmatBB)}</td></tr>
              <tr><td>(→) Přesun na Unlimit: materiál ze 115 pol.</td><td class="num amb">${fmtKc2(-st.matSPDed)}</td></tr>
              <tr><td>(−) Odečet duplicitních ploch (proti hodinám)</td><td class="num neg">${fmtKc2(-st.dupTotal)}</td></tr>
              <tr><td>(+) Hodinové práce AZIM (${st.hzsTotalHod} h × 380 Kč/h)</td><td class="num blu">${fmtKc2(st.hzsTotalKc, true)}</td></tr>
              <tr class="tot"><td>NOVÝ CELKOVÝ OBJEM AZIM</td><td class="num blu">${fmtKc2(st.azimTotal)}</td></tr>
              <tr><td>• dosud provedeno (08–11${st.incDec?" + 12":""}/2026)</td><td class="num">${fmtKc2(st.billedWork + st.decKc)}</td></tr>
              <tr class="hi"><td>• zbývající čistá práce AZIM k dokončení</td><td class="num pos">${fmtKc2(st.azimRemLabor)}</td></tr>
            </tbody>
          </table>
          <p class="dr-note">Přesun materiálu a odpadů (−${fmtTis(st.shiftFromAzim)}) snižuje fakturaci AZIMu, ale Jiří Jerman stejný materiál a odpady zaplatí jinde (orientačně ${fmtKc(st.unlimitDirect)}).</p>`
      };
    }
    if (section === "material") {
      const dBB = r2(DATA.dmatItems.reduce((a, d) => a + d.bb, 0));
      const dTrh = r2(DATA.dmatItems.reduce((a, d) => a + d.trh, 0));
      const oBB = r2(DATA.overruns.reduce((a, o) => a + o.bb, 0));
      const oMat = r2(DATA.overruns.reduce((a, o) => a + o.mat, 0));
      return {
        title: "Materiál napřímo: úspora −47,6 tis. vs. doplatek +41,9 tis.",
        body: `
          <h4 class="dr-h4">10 samostatných dodávek (Unlimit ušetří ${fmtKc(r2(dTrh - dBB))})</h4>
          <table class="dr-tbl">
            <thead><tr><th>Položka</th><th class="num">Smlouva</th><th class="num">Trh</th><th class="num">Rozdíl</th></tr></thead>
            <tbody>
              ${DATA.dmatItems.map(d => { const df = r2(d.trh - d.bb); return `<tr><td>${d.so} · ${d.popis}</td><td class="num">${fmtKc(d.bb)}</td><td class="num">${fmtKc(d.trh)}</td><td class="num ${df<0?"pos":"neg"}"><b>${fmtKc(df, true)}</b></td></tr>`; }).join("")}
              <tr class="tot"><td>Celkem 10 dodávek</td><td class="num">${fmtKc(dBB)}</td><td class="num">${fmtKc(dTrh)}</td><td class="num pos">${fmtKc(r2(dTrh-dBB), true)}</td></tr>
            </tbody>
          </table>
          <h4 class="dr-h4">8 podhodnocených položek (materiál dražší než smlouva o ${fmtKc(r2(oMat - oBB), true)})</h4>
          <table class="dr-tbl">
            <thead><tr><th>Položka</th><th class="num">Smlouva</th><th class="num">Odhad mat.</th><th class="num">Přesah</th></tr></thead>
            <tbody>
              ${DATA.overruns.map(o => { const df = r2(o.mat - o.bb); return `<tr><td>${o.so} · ${o.popis}</td><td class="num">${fmtKc(o.bb)}</td><td class="num">${fmtKc(o.mat)}</td><td class="num neg"><b>${fmtKc(df, true)}</b></td></tr>`; }).join("")}
              <tr class="tot"><td>Celkem 8 položek</td><td class="num">${fmtKc(oBB)}</td><td class="num">${fmtKc(oMat)}</td><td class="num neg">${fmtKc(r2(oMat-oBB), true)}</td></tr>
            </tbody>
          </table>`
      };
    }
    if (section === "hodiny") {
      return {
        title: "Hodinové práce (1 107 h vyfakturováno + 290 h prosinec)",
        body: `
          <h4 class="dr-h4">Rozdělení 1 107 vyfakturovaných hodin (08–11/2026)</h4>
          <table class="dr-tbl">
            <thead><tr><th>Skupina prací</th><th class="num">Hodiny</th><th class="num">Částka</th></tr></thead>
            <tbody>
              ${DATA.hzsBuckets.map(b => `<tr><td><b>${b.skupina}</b><div class="dr-sub">${b.typ}</div></td><td class="num">${b.hod} h</td><td class="num">${fmtKc(b.hod * DATA.hzsRate)}</td></tr>`).join("")}
              <tr class="tot"><td>Celkem vyfakturováno</td><td class="num">${st.hzsBilledHod} h</td><td class="num">${fmtKc(st.hzsBilledKc)}</td></tr>
            </tbody>
          </table>
          <h4 class="dr-h4">Vývoj po měsících (08–11/2026)</h4>
          <table class="dr-tbl">
            <thead><tr><th>Měsíc</th><th class="num">Položky</th><th class="num">Hodiny</th><th class="num">Podíl hod.</th><th class="num">Celkem</th></tr></thead>
            <tbody>
              ${DATA.months.map(m => { const c = r2(m.vv_kc + m.hzs_kc); return `<tr><td><b>${m.obdobi}</b></td><td class="num">${fmtKc(m.vv_kc)}</td><td class="num">${m.hzs_hod} h</td><td class="num">${(m.hzs_kc/c*100).toFixed(0)} %</td><td class="num"><b>${fmtKc(c)}</b></td></tr>`; }).join("")}
            </tbody>
          </table>
          <p class="dr-note"><b>Prosinec 1.–9. 12. 2026 (mimo faktury):</b> 290 hlášených hodin = <b>110 200 Kč</b> (při klíči +15 % 334 h = 126 920 Kč). Část hodin nahrazuje až 12 dosud nefakturovaných položek zdiva/překladů (29 767 Kč v BB) — čeká na potvrzení rozsahu a stavebního deníku.</p>`
      };
    }
    if (section === "profese") {
      let sTot=0, sDone=0, sMat=0, sRem=0;
      const soRows = DATA.sos.map(s => {
        const mat = st.useCap ? s.mat_cap : s.mat_raw;
        const dup = r2(s.dup_skrab + (st.incOtluc ? s.dup_otluc : 0) + (st.incRemBour ? s.rem_bour : 0));
        const rem = r2(s.total - s.done - s.odpad - s.dmat - mat - dup);
        sTot=r2(sTot+s.total); sDone=r2(sDone+s.done); sMat=r2(sMat+s.dmat+mat); sRem=r2(sRem+rem);
        return `<tr><td><b>${s.so} · ${s.name}</b></td><td class="num">${fmtKc(s.total)}</td><td class="num amb">${fmtKc(-(s.dmat+mat))}</td><td class="num pos"><b>${fmtKc(rem)}</b></td></tr>`;
      }).join("");
      return {
        title: "Kde leží zbývající práce: profese a 7 objektů",
        body: `
          <h4 class="dr-h4">Zbývajících 115 položek podle profesí</h4>
          <table class="dr-tbl">
            <thead><tr><th>Profese</th><th class="num">Práce AZIM</th><th class="num">Materiál</th></tr></thead>
            <tbody>
              ${DATA.trades.map(t => { const mat = st.useCap ? t.mat_cap : t.mat_raw; const lab = r2(t.bb - mat); return `<tr><td>${t.obor} (${t.count})</td><td class="num ${lab<0?"neg":"pos"}"><b>${fmtKc(lab)}</b></td><td class="num amb">${fmtKc(mat)}</td></tr>`; }).join("")}
            </tbody>
          </table>
          <p class="dr-note">Pozor: u <b>Cetris 26 mm</b> nechává model 4. 11. na montáž jen 1 166 Kč (prověřit). U <b>Hydroizolací</b> jsou pásy ELASTEK/EPS v samostatných dodávkách.</p>
          <h4 class="dr-h4">7 stavebních objektů (SO 01–06, SO 10)</h4>
          <table class="dr-tbl">
            <thead><tr><th>Objekt</th><th class="num">Rozpočet</th><th class="num">Materiál</th><th class="num">Zbýv. práce</th></tr></thead>
            <tbody>${soRows}<tr class="tot"><td>Celkem</td><td class="num">${fmtKc(sTot)}</td><td class="num amb">${fmtKc(-sMat)}</td><td class="num pos">${fmtKc(sRem)}</td></tr></tbody>
          </table>`
      };
    }
    if (section === "dohoda") {
      return {
        title: "5 bodů k dohodě u jednacího stolu s Jiřím Jermanem",
        body: DATA.negotiation.map(x => `
          <div class="dr-card">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px">
              <b>${x.n}. ${x.title}</b>
              <span class="dr-pill">${x.impact}</span>
            </div>
            <div class="dr-sub" style="font-size:12.5px;line-height:1.45">${x.text}</div>
          </div>`).join("")
      };
    }
    if (section === "faktury") {
      return {
        title: "Doplňkový přehled: faktury k 10. 12. a záloha 300 tis.",
        body: `
          <table class="dr-tbl">
            <thead><tr><th>Doklad</th><th>Obsah</th><th class="num">Bez DPH</th><th>Stav (KB do 31. 10.)</th></tr></thead>
            <tbody>
              ${DATA.invoices.map(i => `<tr><td><b>${i.cislo}</b></td><td>${i.typ}</td><td class="num"><b>${fmtKc2(i.castka)}</b></td><td class="dr-sub">${i.note}</td></tr>`).join("")}
              <tr class="tot"><td colspan="2">Vyfakturované práce (bez zálohy)</td><td class="num">${fmtKc2(st.billedWork)}</td><td>559 tis. pol. + 421 tis. hod.</td></tr>
              <tr class="hi"><td colspan="2">Doloženě přijato (KB do 31. 10.)</td><td class="num">${fmtKc2(st.verifiedPaidTotal)}</td><td>519 tis. FA + 300 tis. záloha</td></tr>
            </tbody>
          </table>
          <p class="dr-note">Podmíněný zůstatek z vystavených faktur po zápočtu zálohy (pokud FA 5 a FA 6 dosud nebyly uhrazeny): <b>${fmtKc2(st.settleNow, true)}</b>. Pro ověření úhrad po 31. 10. chybí výpis KB za listopad/prosinec.</p>`
      };
    }
    return { title: "Detail", body: "" };
  }

  return { DATA, r2, fmtKc, fmtKc2, fmtTis, fmtMil, compute, drawerHtml };
})();

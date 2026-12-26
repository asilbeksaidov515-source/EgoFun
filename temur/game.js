// Amir Temur: 1370 — Buyuk Imperiya (Asosiy o'yin mantiqi)
(() => {
  const DATA = window.TEMUR_DATA;
  const AUDIO = window.TEMUR_AUDIO;
  const SAVE = window.TEMUR_SAVE;

  const canvas = document.getElementById("worldCanvas");
  const ctx = canvas.getContext("2d");

  let state = null;
  let introIdx = 0;
  let activeTab = "city";
  let selectedCityId = "samarqand";
  let orderSourceId = null;

  function makeInitialState() {
    return {
      year: DATA.startYear,
      month: 1,
      ruler: "Amir Temur",
      eraIndex: 0,
      dynastyContinued: false,
      ended: false,
      gold: 600,
      food: 500,
      wood: 300,
      army: {
        horse_archer: 1200,
        heavy_lancer: 600,
        foot_archer: 900,
        spearman: 1000,
        war_elephant: 0,
        trebuchet: 4
      },
      buildings: {
        farm: 1,
        market: 1,
        stable: 1,
        barracks: 1,
        workshop: 0,
        tower: 1
      },
      cities: JSON.parse(JSON.stringify(DATA.cities)),
      scouted: { samarqand: true, kesh: true, buxoro: true, nasaf: true, termiz: true, balx: true },
      plannedOrders: [], // { from, to, delayMin }
      battlesWon: 0,
      diplomacyWon: 0,
      logs: [
        { text: "1370-yil: Amir Temur Samarqandni poytaxt qildi. Buyuk Imperiya yo‘li boshlandi!", type: "good" }
      ]
    };
  }

  function addLog(text, type = "") {
    state.logs.unshift({ text: `[${state.year}] ${text}`, type });
    if (state.logs.length > 40) state.logs.pop();
    renderLogs();
  }

  function totalArmyPower(armyObj) {
    let p = 0;
    DATA.units.forEach(u => {
      p += (armyObj[u.id] || 0) * (u.attack * 1.15 + u.defense * 0.65);
    });
    return Math.round(p);
  }

  function totalArmyCount(armyObj) {
    return Object.values(armyObj).reduce((a, b) => a + b, 0);
  }

  function getFaction(id) {
    return DATA.factions[id] || { name: id, color: "#777", accent: "#ddd" };
  }

  function getCity(id) {
    return state.cities.find(c => c.id === id);
  }

  function persist() {
    SAVE.save(state);
  }

  // --- INTRO ---
  function showIntro() {
    const ov = document.getElementById("introOverlay");
    ov.classList.remove("hidden");
    const slide = DATA.introSlides[introIdx];
    document.getElementById("introYear").textContent = slide.year;
    document.getElementById("introTitle").textContent = slide.title;
    document.getElementById("introText").textContent = slide.text;

    const hasSaved = SAVE.hasSave();
    document.getElementById("continueSaveBtn").classList.toggle("hidden", !hasSaved);
    const isLast = introIdx >= DATA.introSlides.length - 1;
    document.getElementById("introNextBtn").textContent = isLast ? "1370-yilni boshlash" : "Keyingi →";
  }

  document.getElementById("introNextBtn").addEventListener("click", () => {
    AUDIO.click();
    if (introIdx < DATA.introSlides.length - 1) {
      introIdx++;
      showIntro();
    } else {
      state = makeInitialState();
      persist();
      document.getElementById("introOverlay").classList.add("hidden");
      AUDIO.victory();
      AUDIO.speak("1370-yil. Samarqand — Buyuk Imperiya poytaxti!");
      refreshAll();
    }
  });

  document.getElementById("continueSaveBtn").addEventListener("click", () => {
    AUDIO.click();
    const loaded = SAVE.load();
    if (loaded) {
      state = loaded;
      document.getElementById("introOverlay").classList.add("hidden");
      addLog("Saqlangan imperiyangiz yuklandi.", "good");
      refreshAll();
    }
  });

  // --- YUQORI PANEL ---
  function renderTopbar() {
    const eraText = state.ruler === "Amir Temur" ? `${state.year}-yil` : `${state.year}-yil · ${state.ruler}`;
    document.getElementById("hudYear").textContent = eraText;
    document.getElementById("hudGold").textContent = state.gold;
    document.getElementById("hudFood").textContent = state.food;
    document.getElementById("hudWood").textContent = state.wood;
    document.getElementById("hudArmy").textContent = totalArmyCount(state.army);
    document.getElementById("soundBtn").textContent = AUDIO.isEnabled() ? "Ovoz: Yoqilgan" : "Ovoz: O‘chiq";
  }

  // --- XARITA CHIZISH ---
  function drawMap() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Globus fon halqasi
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.55);
    grad.addColorStop(0, "#2b463d");
    grad.addColorStop(0.55, "#1f322f");
    grad.addColorStop(1, "#0b141a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Koordinata to'ri (globus hissi)
    ctx.strokeStyle = "rgba(230, 184, 77, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 100; x < w; x += 100) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 100; y < h; y += 100) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Daryolar (Amudaryo & Sirdaryo stilizatsiyasi)
    ctx.strokeStyle = "rgba(55, 168, 204, 0.45)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(405, 360); ctx.quadraticCurveTo(465, 430, 535, 505);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(430, 320); ctx.quadraticCurveTo(540, 355, 645, 400);
    ctx.stroke();

    // Taktik reja chiziqlari (T+00:15, T+00:30 ...)
    state.plannedOrders.forEach(ord => {
      const a = getCity(ord.from);
      const b = getCity(ord.to);
      if (!a || !b) return;
      ctx.save();
      ctx.strokeStyle = "#e6b84d";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      ctx.fillStyle = "rgba(11,16,21,0.88)";
      ctx.fillRect(mx - 26, my - 10, 52, 20);
      ctx.strokeStyle = "#e6b84d";
      ctx.strokeRect(mx - 26, my - 10, 52, 20);
      ctx.fillStyle = "#e6b84d";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`T+${ord.delayMin}d`, mx, my);
      ctx.restore();
    });

    // Shaharlar
    state.cities.forEach(city => {
      const fac = getFaction(city.owner);
      const isSel = city.id === selectedCityId;

      if (isSel) {
        ctx.beginPath();
        ctx.arc(city.x, city.y, 18, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(230, 184, 77, 0.25)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#e6b84d";
        ctx.stroke();
      }

      // Shahar doirasi
      ctx.beginPath();
      ctx.arc(city.x, city.y, city.isCapital ? 11 : 8, 0, Math.PI * 2);
      ctx.fillStyle = fac.color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = city.owner === "temur" ? "#e6b84d" : "#dce6ee";
      ctx.stroke();

      // Amir Temur bayrog'i belgisi (3 oltin halqa)
      if (city.owner === "temur") {
        ctx.fillStyle = "#e6b84d";
        ctx.beginPath(); ctx.arc(city.x, city.y - 3, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(city.x - 3, city.y + 2, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(city.x + 3, city.y + 2, 2, 0, Math.PI * 2); ctx.fill();
      }

      // Shahar nomi
      ctx.font = isSel ? "bold 13px sans-serif" : "600 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillText(city.name, city.x + 1, city.y - 16 + 1);
      ctx.fillStyle = city.owner === "temur" ? "#f8df95" : "#eef3f7";
      ctx.fillText(city.name, city.x, city.y - 16);
    });
  }

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    let hit = null;
    let bestD = 26;
    state.cities.forEach(c => {
      const d = Math.hypot(c.x - x, c.y - y);
      if (d < bestD) { bestD = d; hit = c; }
    });
    if (hit) {
      AUDIO.click();
      selectedCityId = hit.id;
      activeTab = "city";
      refreshAll();
    }
  });

  // --- TABLAR ---
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      AUDIO.click();
      activeTab = btn.dataset.tab;
      refreshTabs();
    });
  });

  function refreshTabs() {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === activeTab));
    const body = document.getElementById("tabBody");
    if (activeTab === "city") renderCityTab(body);
    else if (activeTab === "base") renderBaseTab(body);
    else if (activeTab === "army") renderArmyTab(body);
    else if (activeTab === "plan") renderPlanTab(body);
  }

  function renderCityTab(el) {
    const c = getCity(selectedCityId);
    if (!c) return;
    const fac = getFaction(c.owner);
    const isMine = c.owner === "temur";
    const isScouted = !!state.scouted[c.id] || isMine;

    el.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
        <h3 style="margin:0;color:var(--gold);">${c.name}</h3>
        <span class="city-badge" style="border-color:${fac.color};">${fac.name}</span>
      </div>
      <div class="stat-grid">
        <div class="stat-box"><div class="lbl">Relyef</div><div class="val">${c.terrain}</div></div>
        <div class="stat-box"><div class="lbl">Daromad (Oltin / Oziq)</div><div class="val">+${c.incomeGold} / +${c.incomeFood}</div></div>
        <div class="stat-box"><div class="lbl">Garnizon (Askar)</div><div class="val">${isScouted ? c.garrison : "??? (Sohibxabar yuboring)"}</div></div>
        <div class="stat-box"><div class="lbl">Otliq / Kamonchi</div><div class="val">${isScouted ? `${c.cavalry} / ${c.archers}` : "???"}</div></div>
        <div class="stat-box"><div class="lbl">Qal’a devori</div><div class="val">${isScouted ? c.wall + "%" : "???"}</div></div>
        <div class="stat-box"><div class="lbl">Oziq zaxirasi (Qamal)</div><div class="val">${isScouted ? c.foodDays + " kun" : "???"}</div></div>
        <div class="stat-box"><div class="lbl">G‘urur / Qarshilik</div><div class="val">${isScouted ? c.gurur + "%" : "???"}</div></div>
        <div class="stat-box"><div class="lbl">Manjaniqlar</div><div class="val">${isScouted ? c.siege : "???"}</div></div>
      </div>
      ${isMine ? `
        <p style="font-size:12px;color:#84e6a9;">Bu shahar Temuriylar bayrog‘i ostida. Qo‘shin va baza bo‘limidan rivojlantiring.</p>
      ` : `
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
          <button class="btn" id="btnSpy">Sohibxabar yuborish (60 oltin)</button>
          <button class="btn btn-primary" id="btnEnvoy">Elchi yuborish — Tinchlik taklifi (40 oltin)</button>
          <button class="btn btn-danger" id="btnAttack">Hujum boshlash (Jang!)</button>
        </div>
      `}
    `;

    if (!isMine) {
      el.querySelector("#btnSpy").onclick = () => sendSpy(c);
      el.querySelector("#btnEnvoy").onclick = () => sendEnvoy(c);
      el.querySelector("#btnAttack").onclick = () => attackCity(c);
    }
  }

  function sendSpy(city) {
    if (state.gold < 60) { addLog("Sohibxabar yuborish uchun 60 oltin yetarli emas.", "bad"); return; }
    state.gold -= 60;
    AUDIO.order();
    AUDIO.speak(DATA.voiceLines.spySent);
    // 18% xavf: qo'lga tushishi mumkin
    if (Math.random() < 0.18) {
      city.wall = Math.min(100, city.wall + 8);
      city.garrison += 200;
      addLog(`Sohibxabar ${city.name}da qo‘lga tushdi! Dushman mudofaani kuchaytirdi.`, "bad");
    } else {
      state.scouted[city.id] = true;
      addLog(`Sohibxabar ${city.name}dan aniq ma’lumot olib keldi: ${city.garrison} askar, ${city.foodDays} kunlik oziq.`, "good");
    }
    persist();
    refreshAll();
  }

  function sendEnvoy(city) {
    if (state.gold < 40) { addLog("Elchi yuborish uchun 40 oltin kerak.", "bad"); return; }
    state.gold -= 40;
    AUDIO.order();
    AUDIO.speak(DATA.voiceLines.envoySent);

    const myPow = totalArmyPower(state.army);
    const enemyPow = city.garrison * 18 + city.wall * 20;
    const ratio = myPow / Math.max(1, enemyPow);
    // G'urur qancha yuqori bo'lsa, shahar kuchsiz bo'lsa ham taslim bo'lmaydi!
    const surrenderChance = Math.max(0.05, Math.min(0.85, (ratio - 0.85) * 0.45 - (city.gurur / 150) + (state.ruler === "Shohruh Mirzo" ? 0.15 : 0)));

    if (Math.random() < surrenderChance) {
      city.owner = "temur";
      state.diplomacyWon++;
      AUDIO.victory();
      addLog(`Elchi muvaffaqiyatli! ${city.name} urushsiz Temuriylarga qo‘shildi!`, "good");
    } else {
      city.gurur = Math.min(100, city.gurur + 5);
      addLog(`${city.name} elchini rad etdi: «Nomimiz va g‘ururimiz uchun jang qilamiz!»`, "bad");
    }
    persist();
    refreshAll();
  }

  function attackCity(city) {
    AUDIO.hooves();
    setTimeout(() => AUDIO.arrow(), 220);
    setTimeout(() => AUDIO.sword(), 420);
    if (state.army.trebuchet > 0) setTimeout(() => AUDIO.siege(), 600);

    const myPow = totalArmyPower(state.army);
    const moraleBonus = 1 + (city.gurur / 250); // G'ururli shahar qattiqroq urushadi
    const siegeReduction = Math.min(0.45, state.army.trebuchet * 0.04);
    const effectiveWall = city.wall * (1 - siegeReduction);
    const enemyPow = (city.garrison * 19 + effectiveWall * 25) * moraleBonus;

    // Yo'qotishlar
    const lossFactor = Math.min(0.45, Math.max(0.06, (enemyPow / Math.max(1, myPow)) * 0.18));
    DATA.units.forEach(u => {
      if (state.army[u.id] > 0) {
        const lost = Math.floor(state.army[u.id] * lossFactor * (u.id === "trebuchet" ? 0.3 : 1));
        state.army[u.id] = Math.max(0, state.army[u.id] - lost);
      }
    });

    if (myPow >= enemyPow * 0.92) {
      city.owner = "temur";
      city.garrison = Math.max(400, Math.floor(city.garrison * 0.4));
      state.gold += Math.round(city.incomeGold * 1.8);
      state.battlesWon++;
      AUDIO.victory();
      AUDIO.speak(DATA.voiceLines.cityCaptured);
      addLog(`${city.name} jang bilan egallandi! Imperiya bayrog‘i ko‘tarildi!`, "good");
    } else {
      city.garrison = Math.max(200, Math.floor(city.garrison * 0.78));
      AUDIO.defeat();
      AUDIO.speak(DATA.voiceLines.defeat);
      addLog(`${city.name} ostonasida qo‘shin chekinishga majbur bo‘ldi. Qo‘shinni kuchaytiring!`, "bad");
    }
    persist();
    refreshAll();
  }

  function renderBaseTab(el) {
    el.innerHTML = `<p style="font-size:12px;color:var(--muted);margin-top:0;">«Generals» uslubidagi bazangiz: binolar qurib, resurs va qo‘shin oling.</p>` +
      DATA.buildings.map(b => {
        const lvl = state.buildings[b.id] || 0;
        return `
          <div class="list-card">
            <div class="list-row">
              <h4>${b.name}</h4>
              <span class="city-badge">Daraja ${lvl}</span>
            </div>
            <p>${b.desc}</p>
            <div class="list-row">
              <span style="font-size:11px;color:var(--gold);">${b.costGold} oltin · ${b.costWood} yog‘och</span>
              <button class="btn btn-sm btn-primary" data-build="${b.id}">Qurish / Kuchaytirish</button>
            </div>
          </div>
        `;
      }).join("");

    el.querySelectorAll("[data-build]").forEach(btn => {
      btn.onclick = () => {
        const b = DATA.buildings.find(x => x.id === btn.dataset.build);
        if (state.gold < b.costGold || state.wood < b.costWood) {
          addLog(`${b.name} uchun resurs yetarli emas.`, "bad"); return;
        }
        state.gold -= b.costGold;
        state.wood -= b.costWood;
        state.buildings[b.id] = (state.buildings[b.id] || 0) + 1;
        AUDIO.build();
        AUDIO.speak(DATA.voiceLines.build);
        addLog(`${b.name} daraja ${state.buildings[b.id]} ga ko‘tarildi!`, "good");
        persist();
        refreshAll();
      };
    });
  }

  function renderArmyTab(el) {
    el.innerHTML = `<p style="font-size:12px;color:var(--muted);margin-top:0;">Jami kuch: <b style="color:var(--gold);">${totalArmyPower(state.army)}</b></p>` +
      DATA.units.map(u => {
        const count = state.army[u.id] || 0;
        const batch = u.id === "trebuchet" ? 2 : (u.id === "war_elephant" ? 5 : 100);
        const cg = u.gold * (batch === 100 ? 1 : batch);
        const cf = u.food * (batch === 100 ? 1 : batch);
        return `
          <div class="list-card">
            <div class="list-row">
              <h4>${u.name}</h4>
              <span class="city-badge">${count} ta</span>
            </div>
            <p>${u.desc}</p>
            <div class="list-row">
              <span style="font-size:11px;color:var(--gold);">+${batch} ta (${cg} oltin, ${cf} oziq)</span>
              <button class="btn btn-sm btn-gold" data-unit="${u.id}">Yollash</button>
            </div>
          </div>
        `;
      }).join("");

    el.querySelectorAll("[data-unit]").forEach(btn => {
      btn.onclick = () => {
        const u = DATA.units.find(x => x.id === btn.dataset.unit);
        const batch = u.id === "trebuchet" ? 2 : (u.id === "war_elephant" ? 5 : 100);
        const cg = u.gold * (batch === 100 ? 1 : batch);
        const cf = u.food * (batch === 100 ? 1 : batch);
        if (state.gold < cg || state.food < cf) {
          addLog(`${u.name} yollash uchun resurs yetarli emas.`, "bad"); return;
        }
        state.gold -= cg;
        state.food -= cf;
        state.army[u.id] = (state.army[u.id] || 0) + batch;
        AUDIO.order();
        AUDIO.speak(DATA.voiceLines.select);
        addLog(`+${batch} ta ${u.name} qo‘shinga qo‘shildi.`, "good");
        persist();
        refreshAll();
      };
    });
  }

  function renderPlanTab(el) {
    const myCities = state.cities.filter(c => c.owner === "temur");
    const enemyCities = state.cities.filter(c => c.owner !== "temur");
    el.innerHTML = `
      <p style="font-size:12px;color:var(--muted);margin-top:0;">Chizmada qaysi shahardan qaysi yo‘nalishga va qachon kirishni belgilang.</p>
      <div class="list-card">
        <label style="font-size:11px;color:var(--muted);">Qaysi shahardan:</label>
        <select id="ordFrom" style="width:100%;padding:7px;margin:4px 0 8px;background:#121a22;color:#fff;border:1px solid var(--border);border-radius:6px;">
          ${myCities.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
        </select>
        <label style="font-size:11px;color:var(--muted);">Nishon (Dushman shahri):</label>
        <select id="ordTo" style="width:100%;padding:7px;margin:4px 0 8px;background:#121a22;color:#fff;border:1px solid var(--border);border-radius:6px;">
          ${enemyCities.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
        </select>
        <label style="font-size:11px;color:var(--muted);">Kirish vaqti (T+daqiqa):</label>
        <input id="ordDelay" type="number" min="0" max="120" value="15" style="width:100%;padding:7px;margin:4px 0 10px;background:#121a22;color:#fff;border:1px solid var(--border);border-radius:6px;">
        <button class="btn btn-primary" style="width:100%;" id="addOrdBtn">Chizmaga buyruq qo‘shish</button>
      </div>
      <div>
        ${state.plannedOrders.map((o, i) => `
          <div class="list-card list-row">
            <span style="font-size:12px;">${getCity(o.from)?.name} → <b>${getCity(o.to)?.name}</b> (T+${o.delayMin}d)</span>
            <button class="btn btn-sm btn-danger" data-del="${i}">×</button>
          </div>
        `).join("") || `<p style="font-size:12px;color:var(--muted);">Hozircha rejalashtirilgan chizma yo‘q.</p>`}
      </div>
    `;

    el.querySelector("#addOrdBtn").onclick = () => {
      const from = el.querySelector("#ordFrom").value;
      const to = el.querySelector("#ordTo").value;
      const delayMin = Number(el.querySelector("#ordDelay").value || 0);
      if (!from || !to) return;
      state.plannedOrders.push({ from, to, delayMin });
      AUDIO.order();
      addLog(`Taktik chizma qo‘shildi: ${getCity(from).name} → ${getCity(to).name} (T+${delayMin}d).`);
      persist();
      refreshAll();
    };
    el.querySelectorAll("[data-del]").forEach(btn => {
      btn.onclick = () => {
        state.plannedOrders.splice(Number(btn.dataset.del), 1);
        AUDIO.click();
        persist();
        refreshAll();
      };
    });
  }

  function renderLogs() {
    document.getElementById("logBox").innerHTML = state.logs
      .map(l => `<div class="log-item ${l.type}">${l.text}</div>`).join("");
  }

  // --- YILNI OLGA SURISH ---
  document.getElementById("nextYearBtn").addEventListener("click", () => {
    AUDIO.click();
    state.year += 1;
    let gInc = (state.buildings.market || 0) * 45;
    let fInc = (state.buildings.farm || 0) * 40;
    const wInc = 45 + (state.buildings.farm || 0) * 10;
    state.cities.filter(c => c.owner === "temur").forEach(c => {
      gInc += c.incomeGold;
      fInc += c.incomeFood;
    });
    if (state.ruler === "Mirzo Ulug‘bek") gInc = Math.round(gInc * 1.35);

    state.gold += gInc;
    state.food += fInc;
    state.wood += wInc;
    addLog(`Yangi yil daromadi: +${gInc} oltin, +${fInc} oziq, +${wInc} yog‘och.`, "good");

    // 1405-yil: Gibrid yakun
    if (state.year === DATA.endYearAmir && !state.dynastyContinued && !state.ended) {
      showHybridEnding();
    }
    if (state.year === 1447 && state.dynastyContinued) {
      state.ruler = "Mirzo Ulug‘bek";
      addLog("Yangi davr! Mirzo Ulug‘bek ilm-fan va observatoriya davrini boshladi (+35% daromad).", "good");
    }
    persist();
    refreshAll();
  });

  function showHybridEnding() {
    const owned = state.cities.filter(c => c.owner === "temur").length;
    document.getElementById("endingStats").textContent =
      `Egallangan shaharlar: ${owned}/${state.cities.length} · Jangdagi g‘alabalar: ${state.battlesWon} · Diplomatiya bilan qo‘shilgan: ${state.diplomacyWon}`;
    document.getElementById("endingOverlay").classList.remove("hidden");
  }

  document.getElementById("finishBtn").addEventListener("click", () => {
    state.ended = true;
    AUDIO.victory();
    document.getElementById("endingOverlay").classList.add("hidden");
    addLog("Tarixiy yakun saqlandi! Buyuk Imperiya tarixga muhrlandi.", "good");
    persist();
  });

  document.getElementById("continueDynastyBtn").addEventListener("click", () => {
    state.dynastyContinued = true;
    state.ruler = "Shohruh Mirzo";
    AUDIO.victory();
    document.getElementById("endingOverlay").classList.add("hidden");
    addLog("Temuriylar sulolasi davom etmoqda! Endi hukmdor — Shohruh Mirzo.", "good");
    persist();
    refreshAll();
  });

  // --- SOZLAMALAR (Ovoz / Export / Import) ---
  document.getElementById("soundBtn").addEventListener("click", () => {
    AUDIO.toggle();
    renderTopbar();
  });
  document.getElementById("exportBtn").addEventListener("click", () => {
    AUDIO.click();
    SAVE.exportJson(state);
    addLog("Saqlash fayli (.json) yuklab olindi.");
  });
  document.getElementById("importBtn").addEventListener("click", () => {
    document.getElementById("importFile").click();
  });
  document.getElementById("importFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    SAVE.importJson(file, (loaded) => {
      state = loaded;
      addLog("Saqlash fayli muvaffaqiyatli tiklandi!", "good");
      refreshAll();
    }, () => addLog("Faylni o‘qishda xatolik yuz berdi.", "bad"));
  });

  function refreshAll() {
    renderTopbar();
    drawMap();
    refreshTabs();
    renderLogs();
  }

  // Ishga tushirish
  state = makeInitialState();
  showIntro();
  refreshAll();
})();

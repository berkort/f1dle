// Ultimate Team only. The show receives an immutable finish order and has no access to rewards.
window.F1Finale = (() => {
  const kits = window.F1Kits;
  const nations = {
    British:"gb", Dutch:"nl", Spanish:"es", Finnish:"fi", Italian:"it", Monegasque:"mc", Australian:"au",
    Mexican:"mx", French:"fr", Canadian:"ca", Thai:"th", German:"de", Argentine:"ar", Brazilian:"br",
    "New Zealander":"nz", Japanese:"jp", Danish:"dk", Chinese:"cn", American:"us", Polish:"pl",
    Russian:"ru", Swiss:"ch", Swedish:"se", Belgian:"be", Indonesian:"id", Venezuelan:"ve", Indian:"in",
    Austrian:"at", Colombian:"co", Portuguese:"pt", Hungarian:"hu", Irish:"ie", Malaysian:"my", Czech:"cz",
    Chilean:"cl", "South African":"za", Liechtensteiner:"li", Rhodesian:"rh", Uruguayan:"uy", "East German":"dd"
  };
  // Instrumental performances. Only the winner's audio is requested.
  const source = "https://github.com/open-assets-hub/national-anthems";
  const commons = {
    fi:["6/61/United_States_Navy_Band_-_Maamme.ogg","Maamme · U.S. Navy Band"],
    us:["a/a4/The_Star-Spangled_Banner_-_U.S._Army_Band.ogg","The Star-Spangled Banner · U.S. Army Band"],
    rh:["a/ae/Rise%2C_O_Voices_of_Rhodesia.ogg","Beethoven · Ode to Joy · Champion"],
    dd:["9/9a/Auferstanden_Aus_Ruinen_%28Instrumental%29.ogg","Auferstanden aus Ruinen · Hanns Eisler · nationalanthems.info · CC BY 4.0"]
  };
  function anthem(nat) {
    const code = nations[nat];
    if (!code) return null;
    const asset = commons[code];
    return asset ? {
      url: "https://upload.wikimedia.org/wikipedia/commons/" + asset[0],
      credit: asset[1], link: "https://commons.wikimedia.org/wiki/File:" + asset[0].split("/").pop()
    } : {
      url: "https://raw.githubusercontent.com/open-assets-hub/national-anthems/main/anthems/" + code + "/anthem.mp3",
      credit:"U.S. Navy Band · " + code.toUpperCase(), link: source + "/tree/main/anthems/" + code
    };
  }
  const lines = {
    "senna": "You've won it, Ayrton! What a drive!",
    "max_verstappen": "Simply lovely!",
    "hamilton": "That's for all the kids who dream the impossible.",
    "michael_schumacher": "You are great, Ross! All of you guys! We did it!",
    "leclerc": "Tonight's going to be a big night!",
    "vettel": "We have to remember these days.",
    "norris": "Lando, you have won the Grand Prix!",
    "lauda": "P one, Niki. A master class.",
    "hakkinen": "Mika, that's a win. Incredible pace!",
    "oneTwo": "What a finish! That's a one two for us!",
    "comeback": "From the back of the grid to victory. Incredible!",
    "pole": "Pole to victory. A perfect Sunday!",
    "win": "That’s P1! Fantastic drive, team!"
  };
  const calls = {
    senna:"Eu ganhei! · I won!", max_verstappen:"Simply lovely.",
    hamilton:"That’s for all the kids who dream the impossible.",
    michael_schumacher:"You are great, Ross! All of you guys! We did it!",
    leclerc:"Tonight’s going to be a big night.", vettel:"We have to remember these days."
  };
  const ai = {
    "M. Verstappen":"max_verstappen", "Y. Tsunoda":"tsunoda", "C. Leclerc":"leclerc", "L. Hamilton":"hamilton",
    "L. Norris":"norris", "O. Piastri":"piastri", "G. Russell":"russell", "K. Antonelli":"antonelli",
    "F. Alonso":"alonso", "L. Stroll":"stroll", "C. Sainz":"sainz", "A. Albon":"albon", "P. Gasly":"gasly",
    "F. Colapinto":"colapinto", "E. Ocon":"ocon", "O. Bearman":"bearman", "L. Lawson":"lawson", "I. Hadjar":"hadjar"
  };
  const numbers = [33,22,16,44,4,81,63,12,14,18,55,23,10,43,31,87,30,6];
  const clean = s => String(s ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const badge = nat => kits.flag(nat) || `<small>${clean(nations[nat]?.toUpperCase())}</small>`;
  function livery(car) {
    const k = kits.get(car.card);
    if (car.isPlayer || car.preview) return k;
    const index = Object.keys(ai).indexOf(car.name);
    const color = car.color;
    return {...k, number: String(numbers[index] || k.number), suit: [color, "#141b2a", "#f2f4ff", index % 2 ? "chevron" : "yoke"],
      shell: k.number ? k.shell : [index % 2 ? "#f5f6fb" : "#182134", color, "#ffcb41", index % 2 ? "bolt" : "peak"]};
  }
  // Faceted cup with brushed metal, open handles and an enamel base.
  const cup = `<svg class="victory-cup" viewBox="0 0 170 196" aria-hidden="true">
    <defs>
      <linearGradient id="cup-m"><stop stop-color="#795019"/><stop offset=".12" stop-color="#f8b927"/>
        <stop offset=".26" stop-color="#fffadf"/><stop offset=".42" stop-color="#f7c851"/><stop offset=".65" stop-color="#97551b"/>
        <stop offset=".83" stop-color="#ffe081"/><stop offset="1" stop-color="#fff8b6"/></linearGradient>
      <linearGradient id="cup-i" x2="0" y2="1"><stop stop-color="#5a2912"/><stop offset="1" stop-color="#ffe182"/></linearGradient>
    </defs>
    <g fill="none" stroke="url(#cup-m)" stroke-width="8"><path d="M37 33H10Q12 82 59 92M133 33H160Q158 82 111 92"/></g>
    <path fill="url(#cup-m)" d="M31 17Q35 98 72 112Q80 139 58 147H112Q90 139 98 112Q135 98 139 17Z"/>
    <path fill="#fff5c3" opacity=".58" d="M43 26Q47 75 70 98L58 29Z"/>
    <ellipse cx="85" cy="18" rx="54" ry="10" fill="url(#cup-i)" stroke="#ffedac" stroke-width="4"/>
    <path fill="#734019" d="M85 43L91 56 106 58 95 69 98 83 85 76 72 83 75 69 64 58 79 56Z"/>
    <path fill="url(#cup-m)" d="M47 147H123L128 156H42ZM32 182H138V189H32Z"/>
    <path fill="#171724" stroke="#ffe590" d="M44 156H126L133 182H37Z"/>
    <rect x="61" y="161" width="48" height="16" rx="2" fill="url(#cup-m)"/>
    <g fill="#fffde1"><path class="vt-glint" d="M37 1L40 17L55 20L40 23L37 39L34 23L19 20L34 17Z"/>
      <path class="vt-glint" d="M132 28L134 41L147 43L134 45L132 58L130 45L117 43L130 41Z"/></g>
    <text x="85" y="174" fill="#3c270d" text-anchor="middle" font-family="Arial" font-weight="900" font-style="italic" font-size="13">P1</text>
  </svg>`;
  let teardown;
  function close() { clearDuel(); teardown?.(); }

  // Use the unpenalised timing order for the line camera, classification for the cup.
  function lineCamera(field, official) {
    const gap = car => Math.max(0, (field[0].laps - car.laps) * 76);
    const penalties = field.filter(car => car.penaltyText);
    const closeFinish = field[1] && gap(field[1]) < .2;
    const caption = penalties.length ? penalties.map(c => c.short + " " + c.penaltyText.split(" ")[0]).join("  ·  ") + "  /  Penalties applied" :
      official.isPlayer && official.gridPos > 1 ? "Started P" + official.gridPos + "  /  Finished P1" : "Timing confirmed";
    return `<section class="vt-finish" hidden>
      <div class="victory-banner">${closeFinish ? "Photo finish" : "Finish line"}</div>
      <h2>${clean(field[0].name)} <span>takes the flag</span></h2>
      <div class="vt-straight">
        ${field.map((car,i) => {
          const behind = gap(car);
          const offset = Math.min(37, 17 * Math.log1p(behind));
          return `<div class="vt-lane" style="--behind:${offset}%;--paint:${car.color}">
            <span><b>${clean(car.short)}</b> ${i ? "+" + behind.toFixed(3) + " s" : "P1"}</span>
            <div class="vt-machine">${racer(car.color)}</div>
          </div>`;
        }).join("")}
      </div>
      <div class="vt-classification">${clean(caption)}</div>
      <button data-fast>Skip to winner ›</button>
    </section>`;
  }

  function show({host, podium, field, eventName, preview, summary, lite, radio, onResults, onNext, nextText}) {
    close();
    if (!podium[0]?.card) { onResults(); return; }
    window.F1Weekend.silence();
    const winner = podium[0], driver = winner.card;
    const id = driver.id;
    const code = Object.hasOwn(lines, id) ? id : winner.isPlayer && podium[1]?.isPlayer ? "oneTwo" :
      winner.gridPos >= 7 ? "comeback" : winner.gridPos === 1 ? "pole" : "win";
    const line = calls[id] || lines[code];
    const tune = anthem(driver.nat);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const quiet = lite || reduced;
    const previous = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "victory" + (quiet ? " still" : "") + (id === "senna" ? " interlagos" : "");
    dialog.setAttribute("aria-label", "Grand Prix podium");
    dialog.style.setProperty("--team", livery(winner).suit[0]);
    const step = rank => {
      const car = podium[rank - 1];
      if (!car) return '<div></div>';
      const c = car.card, kit = livery(car);
      const team = car.isPlayer ? "Your F1 Team · " + car.key : car.team;
      const gap = Math.max(0,(winner.finalScore - car.finalScore) * 76).toFixed(3);
      return `<article class="victor place-${rank}" style="--sponsor:${car.color}">
        <div class="victor-stand">
          <div class="victor-back">${badge(c.nat)}</div>
          ${kits.suit(c, "victor-suit", kit)}
          ${rank === 1 ? cup : ""}
        </div>
        <div class="victor-plinth">
          <b>${rank}</b><div><h3>${clean(c.n)}</h3><span>${clean(team)}</span>
          <small>${preview ? clean(c.nat) : (rank === 1 ? "Winner" : "+" + gap + " s") + " · " + car.racePts + " PTS"}</small></div>
        </div>
      </article>`;
    };
    dialog.innerHTML = `<div class="victory-scene" data-act="flag">
      <div class="victory-sky"></div>
      <div class="victory-lights" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <header><span><i class="victory-checks"></i>${preview ? "Podium preview" : "Chequered flag"}</span>
        <span class="ceremony-event">${clean(eventName)}</span>
        <nav><button data-audio title="Toggle ceremony audio"></button><button data-end>${preview ? "Close" : "Results"} ↗</button></nav>
      </header>
      ${field?.length && !quiet ? lineCamera(field, winner) : ""}
      <section class="victory-intro">
        <div class="victory-wipe"></div><div class="vt-flyby">${racer(winner.color)}</div>
        <div class="victory-banner">GRAND PRIX WINNER</div>
        <div class="victory-name">${badge(driver.nat)} ${clean(driver.n)}</div>
        <div class="victory-call"><em>${calls[id] ? "VICTORY RADIO" : "TEAM RADIO"}</em>
          <p>“${clean(line)}”</p></div>
        <button data-skip>Skip to podium ›</button>
      </section>
      <section class="victory-stage" hidden>
        <div class="victory-headline"><sup>${preview ? "Exhibition" : "Official podium"}</sup>
        <h2>${clean(eventName)}</h2><small data-score aria-live="polite"></small></div>
        <div class="victory-rostrum">${step(2)}${step(1)}${step(3)}</div>
        <canvas aria-hidden="true"></canvas>
      </section>
      <footer>
        <div><strong>${clean(summary)}</strong><small data-credit>Victory radio · Simulated audio</small></div>
        <nav>
          <button data-replay>↻ Replay</button>
          ${quiet ? "" : '<button data-burst disabled>Celebrate</button>'}
          <button class="victory-primary" data-next>${clean(nextText)} →</button>
        </nav>
      </footer></div>`;
    host.append(dialog);
    dialog.showModal();
    const q = sel => dialog.querySelector(sel);
    const scene = q(".victory-scene");
    const camera = q(".vt-finish");
    const abort = new AbortController();
    let localMute = false, timer, scoreTimer, frame, lastTime, particles = [], audio, crowd, music, started, useLocal, isStage = false;
    const soundOn = () => !localMute && window.F1FX.isSoundOn() && !document.hidden;
    const volume = () => window.F1FX.getVolume();
    function stopClip(el) {
      if (!el) return;
      el.onplaying = el.ontimeupdate = el.onerror = null;
      el.pause();
      el.removeAttribute("src");
      el.load();
    }
    function stopAudio() {
      clearTimeout(scoreTimer);
      stopClip(audio); stopClip(crowd); stopClip(music);
      audio = crowd = music = null;
    }
    function syncSound() {
      q("[data-audio]").textContent = !window.F1FX.isSoundOn() ? "Game muted" : localMute ? "Sound off" : "Sound on";
      q("[data-audio]").disabled = !window.F1FX.isSoundOn();
      if (!soundOn()) { stopAudio(); return; }
      if (audio) audio.volume = volume() * .8;
      if (crowd) crowd.volume = volume() * .4;
      if (music) music.volume = volume() * .53;
    }
    function effect(name, gain) {
      const el = new Audio("assets/fut-radio/" + name + ".wav");
      el.volume = volume() * gain;
      el.play().catch(() => {});
      return el;
    }
    function score(local = false) {
      if (!soundOn() || !isStage) return;
      clearTimeout(scoreTimer);
      stopClip(music);
      useLocal = local || !tune;
      const el = music = new Audio();
      el.preload = "auto";
      el.volume = volume() * .53;
      el.src = useLocal ? "assets/fut-radio/victory.wav" : tune.url;
      const label = q("[data-score]");
      label.textContent = useLocal ? "Victory fanfare" : "Podium ceremony";
      const fail = () => {
        if (el !== music || !isStage || !soundOn()) return;
        if (!useLocal) score(true);
        else label.textContent = "Podium ceremony";
      };
      el.onplaying = () => {
        if (el !== music) return;
        label.textContent = useLocal ? "Victory fanfare" : driver.nat + " national anthem";
        q("[data-credit]").innerHTML = useLocal ? "Original score · Ultimate Team" :
          `<a href="${tune.link}" target="_blank" rel="noopener noreferrer">${clean(tune.credit)} · excerpt ↗</a>${driver.nat === "East German" ? ' · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">License</a>' : ""}`;
      };
      el.onerror = fail;
      el.play().catch(fail);
      if (!useLocal) {
        scoreTimer = setTimeout(() => { if (el === music && el.currentTime < .01) fail(); }, 2900);
        // Fade the opening phrase. Leaving the ceremony stops the stream immediately.
        el.ontimeupdate = () => {
          if (el !== music || el.currentTime < 17) return;
          el.volume = volume() * .53 * Math.max(0, (20 - el.currentTime) / 3);
          if (el.currentTime >= 20) { stopClip(el); music = null; }
        };
      }
    }
    function radioCall() {
      if (!soundOn()) return;
      if (radio) audio = effect(code, .8);
      crowd = effect("grandstand", .4);
    }
    function burst() {
      if (quiet || document.hidden || !isStage) return;
      const canvas = q("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const ratio = Math.min(1, Math.sqrt(620000 / Math.max(1,innerWidth * innerHeight)));
      const w = canvas.width = Math.round(innerWidth * ratio);
      const h = canvas.height = Math.round(innerHeight * ratio);
      const colors = ["#ffda67","#fffbe7",winner.color,"#ffab3a",livery(winner).shell[1]];
      const count = w < 520 ? 82 : 148;
      // The bursts share two stroke calls per frame and expire with the confetti.
      const fireworks = [0,1].map(side => ({
        x:w * (side ? .85 : .15), y:h * (.25 + Math.random() * .11),
        delay:.1 + side * .56, tint:side ? colors[4] : colors[0],
        rays:Array.from({length:32},(_,i) => {
          const a = i * Math.PI / 16, r = (.11 + Math.random() * .12) * Math.min(w,h);
          return [Math.sin(a) * r, Math.cos(a) * r];
        })
      }));
      particles = Array.from({length: count}, (_,i) => {
        const flare = i % 3 === 0;
        const side = i % 2;
        const angle = Math.random() * Math.PI * 2;
        const speed = (.06 + Math.random() * .17) * Math.min(w,h);
        return { x: w * (side ? .88 : .12), y:h * (flare ? .24 : .88),
          dx: flare ? Math.cos(angle)*speed : (side ? -1 : 1)*w*(.04+Math.random()*.32),
          dy: flare ? Math.sin(angle)*speed : -h*(.58+Math.random()*.76),
          angle, color:colors[i%colors.length], flare };
      });
      cancelAnimationFrame(frame);
      started = lastTime = performance.now();
      function tick(now) {
        const t = (now - started)/1000;
        if (now - lastTime < 31) {frame = requestAnimationFrame(tick);return;}
        lastTime = now;
        ctx.clearRect(0,0,w,h);
        if (t>3.1 || !dialog.open || document.hidden) return;
        for (const fire of fireworks) {
          const u = (t - fire.delay) / 1.26;
          if (u < 0 || u >= 1) continue;
          const radius = 1 - (1-u)**3;
          const inner = Math.max(0,radius - .23*(1-u));
          ctx.globalAlpha = (1-u)**1.4;
          ctx.strokeStyle = fire.tint;
          ctx.lineWidth = 2;
          ctx.beginPath();
          const y = fire.y + .09*h*u*u;
          for (const [dx,dy] of fire.rays) {
            ctx.moveTo(fire.x + dx*inner,y + dy*inner);
            ctx.lineTo(fire.x + dx*radius,y + dy*radius);
          }
          ctx.stroke();
        }
        for (const p of particles) {
          const y = p.y + p.dy*t + h*(p.flare ? .11 : .55)*t*t;
          if (y>h || p.flare && t>1.3) continue;
          const x = p.x + p.dx*t + 8*Math.sin(t*4+p.angle);
          ctx.globalAlpha=Math.min(1, (p.flare?1.3:3.1)-t);
          ctx.fillStyle = p.color;
          ctx.fillRect(x,y,p.flare?2:5*Math.sin(7*t+p.angle),p.flare?4:6);
        }
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    function podiumScene() {
      clearTimeout(timer);
      stopAudio();
      isStage = true;
      scene.dataset.act = "podium";
      q(".victory-intro").hidden = true;
      q(".victory-stage").hidden = false;
      q("[data-score]").textContent = driver.nat + " · " + driver.n;
      q("[data-credit]").textContent = "Grand Prix podium";
      if (q("[data-burst]")) q("[data-burst]").disabled = false;
      if (soundOn()) {
        crowd = effect("grandstand", .33);
        score();
      }
      burst();
      q("[data-next]").focus({preventScroll:true});
    }
    function startShow() {
      if (!camera) return intro();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      stopAudio();
      isStage = false;
      camera.hidden = false;
      scene.dataset.act = "finish";
      q(".victory-stage").hidden = q(".victory-intro").hidden = true;
      q("[data-burst]").disabled = true;
      q("[data-credit]").textContent = "Finish line · On-track order";
      if (soundOn()) audio = effect("flyby", .56);
      timer = setTimeout(intro, 2950);
      q("[data-fast]").focus({preventScroll:true});
    }
    function intro() {
      if (camera) camera.hidden = true;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      stopAudio();
      scene.dataset.act = "flag";
      q(".victory-stage").hidden = true;
      q(".victory-intro").hidden = false;
      if (q("[data-burst]")) q("[data-burst]").disabled = true;
      q("[data-credit]").textContent = radio ? "Victory radio · Simulated audio" : "Radio off · Captions";
      isStage = false;
      radioCall();
      timer = setTimeout(podiumScene, radio ? 4200 : 2800);
      q("[data-skip]").focus({preventScroll:true});
    }
    q("[data-skip]").onclick = podiumScene;
    if (camera) q("[data-fast]").onclick = intro;
    q("[data-replay]").onclick = startShow;
    if (q("[data-burst]")) q("[data-burst]").onclick = () => {
      burst();
      if (soundOn() && (!crowd || crowd.ended)) crowd = effect("grandstand", .34);
    };
    q("[data-end]").onclick = () => { close(); onResults(); };
    q("[data-next]").onclick = () => { close(); onNext(); };
    dialog.oncancel = e => { e.preventDefault(); close(); onResults(); };
    q("[data-audio]").onclick = () => {
      localMute = !localMute;
      syncSound();
      if (!localMute && scene.dataset.act !== "finish") isStage ? score() : radioCall();
    };
    const off = window.F1FX.onAudioChange(syncSound);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearTimeout(timer);
        stopAudio();
        cancelAnimationFrame(frame);
      } else if (isStage) { score(); burst(); }
      else if (scene.dataset.act === "finish") startShow();
      else intro();
    }, {signal:abort.signal});
    teardown = () => {
      teardown = null;
      off(); abort.abort();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      stopAudio();
      dialog.close(); dialog.remove();
      if (previous?.isConnected) previous.focus({preventScroll:true});
    };
    syncSound();
    if (preview && camera) {
      q("[data-replay]").textContent = "Finish cam";
      intro();
    } else startShow();
  }
  // A single, reusable top view. Only the transform of the whole car changes.
  function racer(color) {
    return `<svg class="ut-racer" viewBox="0 0 220 86" style="color:${color}" aria-hidden="true">
      <path fill="#060911" d="M5 9H24L25 30H55L80 14H146V32L208 40V46L146 54V72H80L55 56H25L24 77H5Z"/>
      <path fill="none" stroke="#131a26" stroke-width="4" d="M163 15L149 38L171 15L170 71L150 48L164 71M38 20L61 43L38 66"/>
      <g fill="#090b0f" stroke="#37404f"><rect x="22" y="1" width="36" height="22" rx="4"/><rect x="22" y="63" width="36" height="22" rx="4"/>
        <rect x="150" y="3" width="34" height="19" rx="3"/><rect x="150" y="64" width="34" height="19" rx="3"/></g>
      <path d="M25 5H55M25 81H55M153 6H181M153 80H181" stroke="#cf3642" stroke-width="2"/>
      <path fill="currentColor" d="M7 12H18V74H7ZM191 9L209 5L218 42L209 81L191 77L199 53L168 50L144 54L129 67H85L108 54L45 49L28 43L45 37L108 32L85 19H129L144 32L168 36L199 33Z"/>
      <path fill="#111925" d="M188 13L201 12L207 33H193ZM188 73L201 74L207 53H193ZM71 43L122 30L148 43L122 56Z"/>
      <path fill="#fff" opacity=".8" d="M52 39H96L74 43H52ZM152 40H210V44H152ZM106 22H131L139 30H135ZM106 64H131L139 56H135Z"/>
      <circle cx="119" cy="43" r="9" fill="#ffcf42"/><path d="M124 37Q130 43 124 49" stroke="#111729" fill="none" stroke-width="4"/>
      <path stroke="#b3c6d7" d="M112 30Q155 31 130 43Q155 55 112 56M130 43H147" fill="none" stroke-width="3"/>
      <path d="M4 36V50" stroke="#ff394b" stroke-width="4"/>
    </svg>`;
  }

  function duelView(b) {
    const {car,rival,gap,target,width} = b;
    return `<div class="ut-duel" style="--zone:${width}%;--center:${target}%">
      <div class="ut-drivers">
        <b style="--car:${car.color}">${clean(car.short)} · YOU</b>
        <span>${rival ? Math.abs(gap).toFixed(3) + " s" : "Time attack"}</span>
        ${rival ? `<b style="--car:${rival.color}">${clean(rival.short)}</b>` : "<b>SECTOR 3</b>"}
      </div>
      <div class="ut-tarmac">
        <i></i><div class="ut-line">${racer(car.color)}</div>
        ${rival ? `<div class="ut-chase" style="left:${gap > 0 ? 14 : 1}%">${racer(rival.color)}</div>` : ""}
      </div>
      <div class="ut-hint" aria-live="polite">Brake when the white line reaches the green zone.</div>
    </div>`;
  }

  let unbindDuel;
  function clearDuel() { unbindDuel?.(); unbindDuel = null; }
  function bindDuel(host, battle, finish) {
    clearDuel();
    const hero = host.querySelector(".ut-line");
    const rival = host.querySelector(".ut-chase");
    const hint = host.querySelector(".ut-hint");
    const actions = host.querySelector(".rw-radio-choices");
    const button = actions.querySelector("button");
    const events = new AbortController();
    const opts = {signal:events.signal};
    let movement, chase, running = false, done = false;
    const duration = battle.duration;
    const settle = (gain, label, cost = 0) => {
      if (done) return;
      done = true;
      battle.result = {gain,label,cost};
      finish(battle);
    };
    function brake() {
      if (done || !running || document.hidden) return;
      running = false;
      movement.pause();
      chase?.pause();
      const position = 24 + 73 * Math.min(1, movement.currentTime / duration);
      const error = (position - battle.target) / battle.width;
      const perfect = Math.abs(error) <= .25, good = Math.abs(error) <= .5;
      const gain = perfect ? 2.4 : good ? 1.4 : error < 0 ? -.4 : -1.2;
      const label = perfect ? "Perfect apex" : good ? "Clean exit" : error < 0 ? "Early braking" : "Lock-up";
      hint.textContent = label + " · " + Math.abs(gain).toFixed(1) + (gain > 0 ? " s gained" : " s lost");
      hint.style.color = good ? "#72ffca" : "#ff9284";
      actions.innerHTML = '<button type="button" class="ut-brake">Back to the race →</button>';
      actions.firstChild.onclick = () => settle(gain, label);
      actions.firstChild.focus({preventScroll:true});
      battle.pending = {gain,label};
    }
    function start() {
      if (running || done) return;
      running = true;
      for (const extra of [...actions.children].slice(1)) extra.remove();
      button.className = "ut-brake";
      button.textContent = "BRAKE  ·  SPACE";
      button.focus({preventScroll:true});
      hint.textContent = "Tap BRAKE or press Space in the green zone.";
      movement = hero.animate([{transform:"translateX(0)"},{transform:"translateX(73%)"}],{duration,easing:"linear",fill:"forwards"});
      if (rival) chase = rival.animate([{transform:"translateX(0)"},{transform:"translateX(60%)"}],{duration,easing:"linear",fill:"forwards"});
      movement.onfinish = brake;
    }
    button.onclick = () => running ? brake() : start();
    document.addEventListener("keydown", e => {
      if (running && (e.code === "Space" || e.code === "Enter")) {
        e.preventDefault();
        if (!e.repeat) brake();
      }
    },opts);
    document.addEventListener("visibilitychange", () => {
      if (running) for (const anim of [movement,chase]) {
        if (document.hidden) anim?.pause();
        else anim?.play();
      }
    },opts);
    unbindDuel = () => {events.abort();movement?.cancel();chase?.cancel();};
    if (battle.pending) {
      const {gain,label} = battle.pending;
      hint.textContent = label + " · " + Math.abs(gain) + (gain > 0 ? " s gained" : " s lost");
      actions.innerHTML = '<button type="button" class="ut-brake">Back to the race →</button>';
      actions.firstChild.onclick = () => settle(gain,label);
    } else button.focus({preventScroll:true});
  }
  return {show, close, ai, anthem, badge, racer, duelView, bindDuel, clearDuel};
})();

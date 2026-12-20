/* Language Cafe - Speaking Practice: card renderer + mic recorder widget */
(function(){
  function el(tag, cls, html){ const e = document.createElement(tag); if(cls) e.className = cls; if(html!==undefined) e.innerHTML = html; return e; }

  const UNIT_META = {
    1:{title:'Unit 1 – Nice to Meet You', target:'be (I/you/he/she), countries, jobs, numbers 0–10, spelling, greetings'},
    2:{title:'Unit 2 – Our Music, Our World', target:'be (we/they), possessive adjectives, nationalities, days of the week, numbers 11–100, wh- questions'},
    3:{title:'Unit 3 – My Life', target:'a/an, plural nouns, objects and colors, have/has, family, describing people'},
    4:{title:'Unit 4 – Time', target:'simple present (I/you/we/they), daily activities, time, months and seasons, animal facts'},
    5:{title:'Unit 5 – Time for a Break', target:'simple present (he/she/it), free-time activities, adverbs of frequency, food and meals, asking for information'},
    6:{title:'Unit 6 – A Place to Live', target:'there is / there are, some/any, places in a town, rooms and furniture, prepositions of place, directions'},
    7:{title:'Unit 7 – Skills', target:"can/can't, abilities, possessive 's, adjectives, polite requests, booking an appointment"},
    8:{title:'Unit 8 – The Here and Now', target:'present progressive, verb phrases, clothes, adjective order, shopping for clothes'},
    9:{title:'Unit 9 – Looking Back', target:'simple past was/were, dates and years, simple past regular verbs, achievements, recommendations'},
    10:{title:"Unit 10 – It's History", target:'simple past (coming soon)'},
    11:{title:'Unit 11 – Having Fun', target:'making suggestions (coming soon)'},
    12:{title:'Unit 12 – Going Away', target:'be going to (coming soon)'}
  };

  /* ---------------- mic recorder widget ---------------- */
  function createRecorder(container, label){
    const wrap = el('div','sp-recorder');
    wrap.innerHTML = `
      <div class="sr-label">${label}</div>
      <button class="sr-btn" type="button">🎙️ Bắt đầu ghi âm</button>
      <div class="sr-timer"></div>
      <div class="sr-playback">
        <audio controls></audio>
        <button class="sr-redo" type="button">🔁 Ghi âm lại</button>
      </div>
      <div class="sr-error"></div>`;
    container.appendChild(wrap);

    const btn = wrap.querySelector('.sr-btn');
    const timerEl = wrap.querySelector('.sr-timer');
    const playbackWrap = wrap.querySelector('.sr-playback');
    const audioEl = wrap.querySelector('audio');
    const redoBtn = wrap.querySelector('.sr-redo');
    const errEl = wrap.querySelector('.sr-error');

    let mediaRecorder = null, chunks = [], stream = null, startTime = 0, tickId = null;

    function resetToStart(){
      playbackWrap.classList.remove('show');
      btn.style.display = 'inline-flex';
      btn.textContent = '🎙️ Bắt đầu ghi âm';
      btn.classList.remove('recording');
      timerEl.textContent = '';
      errEl.textContent = '';
    }

    async function startRecording(){
      errEl.textContent = '';
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
        errEl.textContent = 'Trình duyệt này không hỗ trợ ghi âm. Hãy dùng Chrome/Edge bản mới.';
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch(e){
        errEl.textContent = 'Không thể truy cập micro. Hãy cho phép quyền micro cho trang web này.';
        return;
      }
      chunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = ev => { if (ev.data.size > 0) chunks.push(ev.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        audioEl.src = URL.createObjectURL(blob);
        playbackWrap.classList.add('show');
        btn.style.display = 'none';
        stream.getTracks().forEach(t=>t.stop());
        clearInterval(tickId);
        timerEl.textContent = '';
      };
      mediaRecorder.start();
      startTime = Date.now();
      btn.textContent = '⏹️ Dừng ghi âm';
      btn.classList.add('recording');
      tickId = setInterval(()=>{
        const sec = Math.floor((Date.now()-startTime)/1000);
        timerEl.textContent = `⏺️ ${sec}s`;
      }, 250);
    }
    function stopRecording(){
      if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
    }
    btn.addEventListener('click', ()=>{
      if (btn.classList.contains('recording')) stopRecording();
      else startRecording();
    });
    redoBtn.addEventListener('click', resetToStart);
  }
  window.lcCreateRecorder = createRecorder;

  /* ---------------- card renderer ---------------- */
  function renderRolePanel(role){
    const panel = el('div','sp-role-panel');
    const rows = role.info.map(([k,v])=>`<div class="sp-info-row"><b>${k}:</b><span>${v}</span></div>`).join('');
    panel.innerHTML = `<div class="sp-role-name">🙋 ${role.name} <span style="font-weight:600;color:#4a6484;">(nói về ${role.aboutPerson})</span></div>${rows}`;
    return panel;
  }

  function renderDialogueLine(q, a){
    const line = el('div','sp-line');
    const btn = el('button','play-btn','🔊');
    btn.type = 'button';
    btn.addEventListener('click', ()=>{
      if (window.lcSpeakSequence) window.lcSpeakSequence([{text:q},{text:a}]);
      else if (window.lcSpeak) { window.lcSpeak(q); }
    });
    const text = el('div','sp-line-text', `<span class="sp-q">${q}</span> — <span class="sp-a">${a}</span>`);
    line.appendChild(btn); line.appendChild(text);
    return line;
  }

  function renderSpeakingCard(container, card){
    const box = el('div','sp-card');
    box.appendChild(el('div','sp-card-title', card.title));

    const roles = el('div','sp-roles');
    roles.appendChild(renderRolePanel(card.roleA));
    roles.appendChild(renderRolePanel(card.roleB));
    box.appendChild(roles);

    box.appendChild(el('div','sp-dialogue-title', `💬 Hội thoại mẫu — nghe rồi nhắc lại theo Ice Bear`));
    const dlist = el('div','sp-dialogue-list');
    card.roleA.exchanges.forEach(ex=> dlist.appendChild(renderDialogueLine(ex.q, ex.a)));
    card.roleB.exchanges.forEach(ex=> dlist.appendChild(renderDialogueLine(ex.q, ex.a)));
    box.appendChild(dlist);

    const recWrap = el('div','sp-recorders');
    box.appendChild(recWrap);
    createRecorder(recWrap, `🎭 Ghi âm vai ${card.roleA.name} (nói về ${card.roleA.aboutPerson})`);
    createRecorder(recWrap, `🎭 Ghi âm vai ${card.roleB.name} (nói về ${card.roleB.aboutPerson})`);

    container.appendChild(box);
  }
  window.lcRenderSpeakingCard = renderSpeakingCard;

  /* ---------------- unit accordion ---------------- */
  function renderUnitSection(container, unitNum){
    const meta = UNIT_META[unitNum];
    const cards = (window.SPEAKING_DATA || {})[unitNum];
    const unitEl = el('div','sp-unit'+(cards?'':' coming-soon'));
    unitEl.innerHTML = `
      <div class="sp-unit-header">
        <div class="sp-unit-num">${unitNum}</div>
        <div class="sp-unit-titles">
          <div class="sp-unit-title">${meta.title}</div>
          <div class="sp-unit-target">🎯 ${meta.target}</div>
        </div>
        <div class="sp-unit-caret">${cards ? '▾' : '🔒'}</div>
      </div>
      <div class="sp-unit-body"></div>`;
    const header = unitEl.querySelector('.sp-unit-header');
    const body = unitEl.querySelector('.sp-unit-body');
    if (cards){
      cards.forEach(card => renderSpeakingCard(body, card));
      header.addEventListener('click', ()=> unitEl.classList.toggle('open'));
    } else {
      body.innerHTML = `<p style="color:#4a6484;font-weight:700;padding:14px 0 0;">Nội dung Speaking cho Unit này đang được cập nhật.</p>`;
    }
    container.appendChild(unitEl);
  }

  function initSpeakingPage(){
    const container = document.getElementById('speakingUnits');
    if (!container) return;
    for (let u=1; u<=12; u++) renderUnitSection(container, u);
    const first = container.querySelector('.sp-unit:not(.coming-soon)');
    if (first) first.classList.add('open');
  }
  document.addEventListener('DOMContentLoaded', initSpeakingPage);
})();

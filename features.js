// NAIQORA study and space links. Five additions that connect tools already in the app.
// Everything is stored only on this phone. Loaded after index.html; if this file is missing the app still works.
(function () {
  'use strict';
  const T = (gu, en) => (window.UILANG && UILANG() === 'gu' ? gu : en);
  const read = k => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
  const WIDE = 'width:100%;box-sizing:border-box;padding:11px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--text);font-size:15px;margin:6px 0';

  // ---------- 1. Revision notebook: save any answer, then revise it as a quiz, summary or PDF ----------
  const NOTES = 'nq_notes', MAX_NOTES = 60;
  const titleOf = t => (String(t).split('\n').map(x => x.replace(/^[#>*\-\s]+|\*\*/g, '').trim()).find(Boolean) || 'Note').slice(0, 60);
  function addNote(text) {
    const t = String(text || '').trim().slice(0, 8000); if (!t) return false;
    const list = read(NOTES).filter(n => n.t !== t);
    list.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t, ts: Date.now() });
    return write(NOTES, list.slice(0, MAX_NOTES));
  }
  const baseActBar = window.addActBar;
  if (typeof baseActBar === 'function') {
    window.addActBar = function (b) {
      const text = b.innerText.trim();
      baseActBar(b);
      const bar = b.querySelector('.actbar');
      if (!bar || bar.querySelector('.nbSave')) return;
      const s = el('button', 'nbSave', T('⭐ સાચવો', '⭐ Save note'));
      s.onclick = () => { s.textContent = addNote(text) ? T('✅ નોટબુકમાં સાચવ્યું', '✅ Saved to notebook') : T('⚠ સાચવી ન શક્યું (જગ્યા ભરાઈ છે)', '⚠ Could not save (storage full)'); };
      bar.appendChild(s);
    };
  }

  const NB = el('dialog'); NB.id = 'nb'; document.body.appendChild(NB);
  function drawNotebook(openId) {
    NB.innerHTML = '';
    const list = read(NOTES);
    NB.appendChild(el('h3', '', T('⭐ મારી નોટબુક', '⭐ My notebook')));
    NB.appendChild(el('p', 'note', T('જવાબ નીચે "⭐ સાચવો" દબાવો, અહીં ભેગું થશે. ફક્ત આ ફોનમાં રહે છે.', 'Press "⭐ Save note" under an answer and it is kept here, only on this phone.')));
    if (list.length) {
      const row = el('div'); row.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap';
      const mk = (id, label, fn) => { const b = el('button', 'ib', label); b.id = id; b.style.flex = '1'; b.onclick = fn; row.appendChild(b); };
      const all = () => read(NOTES).map(n => n.t).join('\n\n');
      mk('nbQuiz', T('🧠 ક્વિઝ', '🧠 Quiz me'), () => { NB.close(); toQuiz('', all()); });
      mk('nbSum', T('📚 સારાંશ', '📚 Summary'), () => { NB.close(); toStudio('summary', '', all()); });
      mk('nbPdf', '📄 PDF', () => docPdf(all()));
      NB.appendChild(row);
    }
    const box = el('div'); box.id = 'nbList'; box.setAttribute('data-notr', '1'); box.style.cssText = 'max-height:50vh;overflow:auto;margin-top:8px'; NB.appendChild(box);
    if (!list.length) box.appendChild(el('p', 'note', T('હજી કંઈ સાચવ્યું નથી.', 'Nothing saved yet.')));
    list.forEach(n => {
      const item = el('div'); item.style.cssText = 'border-top:1px solid var(--line);padding:8px 0';
      const head = el('div'); head.style.cssText = 'display:flex;gap:8px;align-items:center';
      const name = el('button', 'nbT', titleOf(n.t)); name.style.cssText = 'flex:1;text-align:left;background:none;border:0;color:inherit;font-size:15px;padding:4px 0';
      const del = el('button', 'ib nbDel', '🗑'); del.setAttribute('aria-label', T('નોટ ડિલીટ કરો', 'Delete note'));
      const body = el('div', 'nbB', n.t); body.style.cssText = 'white-space:pre-wrap;font-size:14px;line-height:1.5;margin-top:6px'; body.hidden = n.id !== openId;
      name.onclick = () => { body.hidden = !body.hidden; };
      del.onclick = () => { if (!confirm(T('આ નોટ ડિલીટ કરવી છે?', 'Delete this note?'))) return; write(NOTES, read(NOTES).filter(x => x.id !== n.id)); drawNotebook(); };
      head.append(name, del); item.append(head, body); box.appendChild(item);
    });
    const c = el('button', 'ib', T('બંધ કરો', 'Close')); c.id = 'nbClose'; c.style.cssText = 'width:100%;margin-top:10px'; c.onclick = () => NB.close(); NB.appendChild(c);
  }
  function openNotebook(openId) { drawNotebook(openId); if (!NB.open) NB.showModal(); }
  window.openNotebook = openNotebook;
  const plusB = document.getElementById('plusB');
  if (plusB) plusB.addEventListener('click', () => {
    const G = document.getElementById('plusG'); if (!G) return;
    let b = document.getElementById('nbItem');
    if (!b) {
      b = el('button', 'pit'); b.id = 'nbItem';
      b.innerHTML = '<span class="pi">⭐</span><span><b></b><small></small></span>';
      b.onclick = () => { document.getElementById('plusSh').classList.remove('on'); document.getElementById('plusBg').classList.remove('on'); openNotebook(); };
      G.appendChild(b);
    }
    b.querySelector('b').textContent = T('મારી નોટબુક', 'My notebook');
    b.querySelector('small').textContent = T('સાચવેલા જવાબ → ક્વિઝ, સારાંશ, PDF', 'Saved answers → quiz, summary, PDF');
    b.dataset.s = 'my notebook notes save revision નોટબુક';
  });

  // Open Quiz Maker or Study Studio with text already filled in (nothing is sent until the person presses the button)
  function toQuiz(topic, notes) {
    openQZ(); $('#qzSet').hidden = false; $('#qzRun').hidden = true;
    $('#qzTopic').value = topic; $('#qzNotes').value = notes.slice(0, 6000);
    $('#qzMsg').textContent = notes.length > 6000 ? T('લખાણ લાંબું છે: ફક્ત પહેલા 6,000 અક્ષર વપરાશે.', 'The text is long: only the first 6,000 characters will be used.') : '';
  }
  function toStudio(mode, topic, notes) {
    openSTU(); $('#stuSet').hidden = false; $('#stuRun').hidden = true;
    $('#stuMode').value = mode; $('#stuTopic').value = topic; $('#stuNotes').value = notes.slice(0, 8000);
    $('#stuMsg').textContent = notes.length > 8000 ? T('લખાણ લાંબું છે: ફક્ત પહેલા 8,000 અક્ષર વપરાશે.', 'The text is long: only the first 8,000 characters will be used.') : '';
  }

  // ---------- 2. One search over all saved chats and notes ----------
  const histList = document.getElementById('histList');
  if (histList) {
    const inp = el('input'); inp.id = 'histQ'; inp.type = 'search'; inp.style.cssText = WIDE; inp.setAttribute('aria-label', 'Search all chats and notes');
    histList.parentNode.insertBefore(inp, histList);
    const baseDraw = window.drawHist;
    const snippet = (t, i, n) => (i > 30 ? '…' : '') + t.slice(Math.max(0, i - 30), i + n + 50).replace(/\s+/g, ' ');
    function result(icon, title, snip, go) {
      const d = el('div', 'hitem'); const s = el('span'); s.appendChild(el('b', '', icon + ' ' + title)); const sm = el('small', '', snip); sm.style.cssText = 'display:block;opacity:.7'; s.appendChild(sm); s.onclick = go; d.appendChild(s); histList.appendChild(d);
    }
    function search() {
      const v = inp.value.trim().toLowerCase();
      if (!v) { baseDraw(); return; }
      histList.innerHTML = ''; let n = 0;
      for (const c of loadChats()) {
        const log = c.log || [];
        for (let k = 0; k < log.length && n < 30; k++) {
          const t = String(log[k].t || ''), i = t.toLowerCase().indexOf(v); if (i < 0) continue;
          n++; result('💬', c.title, snippet(t, i, v.length), () => { openChat(c); const m = chat.querySelectorAll('.msg')[k]; if (m) setTimeout(() => { m.scrollIntoView({ block: 'center' }); m.style.outline = '2px solid #ff8a1f'; setTimeout(() => m.style.outline = '', 2500); }, 60); });
        }
      }
      for (const note of read(NOTES)) {
        if (n >= 30) break;
        const i = note.t.toLowerCase().indexOf(v); if (i < 0) continue;
        n++; result('⭐', titleOf(note.t), snippet(note.t, i, v.length), () => { $('#hist').close(); openNotebook(note.id); });
      }
      if (!n) histList.appendChild(el('p', 'note', T('કંઈ મળ્યું નહીં.', 'Nothing found.')));
    }
    inp.oninput = search;
    const histBtn = document.getElementById('histBtn');
    if (histBtn) histBtn.addEventListener('click', () => { inp.value = ''; inp.placeholder = T('🔎 બધી ચેટ અને નોટમાં શોધો', '🔎 Search all chats and notes'); inp.setAttribute('aria-label', inp.placeholder); });
  }

  // ---------- 3. Mistake bank: wrong quiz answers are kept and can be practised later, even offline ----------
  const MIST = 'nq_mist';
  const basePick = window.qzPick, baseOpenQZ = window.openQZ;
  if (typeof basePick === 'function' && typeof baseOpenQZ === 'function') {
    const bankRow = el('div'); bankRow.id = 'qzBankRow'; bankRow.style.cssText = 'display:flex;gap:6px;margin-top:8px';
    const practise = el('button', 'ib'); practise.id = 'qzBank'; practise.style.flex = '1';
    const clear = el('button', 'ib', '🗑'); clear.id = 'qzBankX';
    bankRow.append(practise, clear);
    $('#qzSet').appendChild(bankRow);
    const refresh = () => {
      const n = read(MIST).length; bankRow.hidden = !n;
      practise.textContent = T('❗ મારી સાચવેલી ભૂલોની પ્રેક્ટિસ (', '❗ Practise my saved mistakes (') + n + ')';
      clear.setAttribute('aria-label', T('સાચવેલી ભૂલો ભૂંસો', 'Clear saved mistakes'));
    };
    window.qzPick = function (i) {
      const d = qzData[qzI], answered = $('#qzBody').dataset.done === String(qzI);
      basePick(i);
      if (answered || !d) return;
      const bank = read(MIST).filter(x => x.q !== d.q);
      if (i !== d.a) bank.unshift({ q: d.q, o: d.o, a: d.a, e: d.e });
      write(MIST, bank.slice(0, 100)); refresh();
    };
    window.openQZ = function () { baseOpenQZ(); refresh(); };
    practise.onclick = () => {
      const bank = qzShuffle(read(MIST).slice()).slice(0, 10); if (!bank.length) return refresh();
      qzData = bank.map(d => { const right = d.o[d.a], o = qzShuffle(d.o.slice()); return { q: d.q, o, a: o.indexOf(right), e: d.e }; });
      qzI = 0; qzScore = 0; qzWrong = []; qzMode = 'quiz'; $('#qzBody').dataset.done = '-1';
      $('#qzSet').hidden = true; $('#qzRun').hidden = false; qzShow();
    };
    clear.onclick = () => { if (confirm(T('બધી સાચવેલી ભૂલો ભૂંસવી છે?', 'Clear all saved mistakes?'))) { write(MIST, []); refresh(); } };
    refresh();
  }

  // ---------- 4. An attached PDF or text file can go straight to the study tools ----------
  const baseIdeas = window.showIdeas;
  if (typeof baseIdeas === 'function') {
    window.showIdeas = function () {
      baseIdeas();
      if (!attach || attach.type !== 'text') return;
      const box = $('#ideas'); box.innerHTML = '';
      const name = String(attach.name || '').slice(0, 80);
      const chip = (label, fn) => { const b = el('button', 'fileIdea', label); b.type = 'button'; b.onclick = () => fn(attach ? attach.data : ''); box.appendChild(b); };
      chip(T('🧠 આ ફાઇલમાંથી ક્વિઝ', '🧠 Quiz from this file'), d => toQuiz(name, d));
      chip(T('📚 સારાંશ', '📚 Summary'), d => toStudio('summary', name, d));
      chip(T('💡 સરળ સમજૂતી', '💡 Explain simply'), d => toStudio('explain', name, d));
      chip(T('📊 ટેબલ', '📊 Table'), d => toStudio('table', name, d));
      box.hidden = false;
    };
  }

  // ---------- 5. "Ask AI" about the space data on screen ----------
  function askSpace(src) {
    const data = (src.innerText || '').trim().slice(0, 900); if (!data) return;
    const gl = document.getElementById('gl'), sy = document.getElementById('sy');
    if (gl && gl.open) $('#glX').click();
    if (sy && sy.open) $('#syX').click();
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    setMode('chat');
    q.value = T('અવકાશ સ્ક્રીન પરની આ માહિતી સરળ ગુજરાતીમાં સમજાવો અને એક રસપ્રદ વાત કહો. સ્ક્રીન પર ન હોય એવા આંકડા ન બનાવો. માહિતી જોયાનો સમય: ',
      'Explain this data from the space screen in simple words and add one interesting fact. Do not invent values that are not shown.' + (window.langTail ? langTail() : '') + ' Data seen at: ') + new Date().toLocaleString() + '\n\n' + data;
    q.dispatchEvent(new Event('input')); go();
  }
  const askButtons = [];
  function askButton(id, parent, src, after) {
    if (!parent || !src) return;
    const b = el('button', 'ib'); b.id = id; b.type = 'button'; b.onclick = () => askSpace(src);
    if (after) { b.style.cssText = 'width:100%;margin:6px 0'; after.insertAdjacentElement('afterend', b); } else parent.appendChild(b);
    askButtons.push(b);
  }
  const label = () => { askButtons.forEach(b => { b.textContent = T('🤖 AI ને પૂછો', '🤖 Ask AI'); }); document.querySelectorAll('.nbSave').forEach(b => { b.textContent = T('⭐ સાચવો', '⭐ Save note'); }); };
  askButton('glAsk', document.querySelector('#glX') && $('#glX').parentNode, document.getElementById('glInfo'));
  askButton('syAsk', document.querySelector('#syX') && $('#syX').parentNode, document.getElementById('syInfo'));
  const iss = document.getElementById('lvIss');
  askButton('lvAsk', iss && iss.parentNode, iss, document.getElementById('lvGo'));
  label();
  const baseSetLang = window.setUILang;
  if (typeof baseSetLang === 'function') window.setUILang = c => { baseSetLang(c); label(); };
})();

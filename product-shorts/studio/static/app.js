// 살림픽 스튜디오 화면
const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
let STATUS = null;

// ---------------------------------------------------------------- 공용
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const capInner = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<em>$1</em>').replace(/~~(.+?)~~/g, '<s>$1</s>');
// 첫 줄이 [소제목]이면 작은 빨간 스티커로 (영상과 같게)
const capHtml = s => {
  const [first, ...rest] = String(s ?? '').split('\n');
  const m = first.trim().match(/^\[(.+)\]$/);
  return m ? `<span class="tag">${esc(m[1])}</span>\n${capInner(rest.join('\n'))}` : capInner(s);
};
const STATUS_LABEL = { draft: ['작성 중', 'b-draft'], script: ['대본 완료', 'b-script'], video: ['영상 완성', 'b-video'], uploaded: ['업로드됨', 'b-uploaded'] };
const badge = st => `<span class="badge ${STATUS_LABEL[st][1]}">${STATUS_LABEL[st][0]}</span>`;
const KIND = { hook: '🎣 후킹', drama: '🎭 드라마', feature: '✨ 장점', price: '💰 가격·링크', cta: '👉 안내', problem: '😣 불편' };

async function api(path, opts = {}) {
  const o = { ...opts };
  if (o.json !== undefined) { o.method = o.method || 'POST'; o.headers = { 'Content-Type': 'application/json' }; o.body = JSON.stringify(o.json); }
  const r = await fetch(path, o);
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error((data && (typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail))) || r.statusText);
  return data;
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); }
async function copy(text) { try { await navigator.clipboard.writeText(text); toast('복사했어요'); } catch { toast('복사하지 못했어요. 직접 드래그해서 복사해 주세요'); } }
function fail(e) { toast('⚠️ ' + (e.message || e)); }
function crumb(t) { $('#crumb').textContent = t; }

// 작업 진행 표시 (오른쪽 위)
async function pollChip() {
  try {
    const jobs = await api('/api/jobs');
    const run = jobs.find(j => j.status === 'running' || j.status === 'queued');
    const chip = $('#jobchip');
    if (run) {
      chip.classList.remove('hidden');
      chip.innerHTML = `${run.kind === 'upload' ? '⬆️' : '🎬'} ${esc(run.label)} <span class="bar"><i style="width:${run.progress}%"></i></span> ${run.progress}%`;
    } else chip.classList.add('hidden');
  } catch { }
}
setInterval(pollChip, 2500);

function pollJob(id, onTick) {
  return new Promise((resolve) => {
    const tick = async () => {
      try {
        const j = await api('/api/jobs/' + id);
        onTick && onTick(j);
        if (j.status === 'done' || j.status === 'error') return resolve(j);
      } catch (e) { return resolve({ status: 'error', error: e.message }); }
      setTimeout(tick, 1200);
    };
    tick();
  });
}

// ---------------------------------------------------------------- 라우터
// 화면 그리기는 항상 하나씩 차례로 (동시에 두 번 그려지며 엉키지 않게)
let _chain = Promise.resolve();
function route() { _chain = _chain.then(doRoute, doRoute); return _chain; }
async function doRoute() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const r = parts[0] || 'home';
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  view.innerHTML = '<div class="empty">불러오는 중…</div>';
  try {
    STATUS = await api('/api/status');
    const fn = { home, create, products, library, voices, links, settings }[r] || home;
    await fn(...parts.slice(1));
  } catch (e) { view.innerHTML = `<div class="card empty">⚠️ ${esc(e.message)}</div>`; }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();

// ---------------------------------------------------------------- 대시보드
async function home() {
  crumb('대시보드');
  const prods = await api('/api/products');
  const c = STATUS.counts;
  const checks = [[STATUS.ffmpeg, 'ffmpeg 설치'], [STATUS.font, '자막 폰트'], [STATUS.client_secret, '유튜브 연결 파일'], [!!STATUS.channel_id, '업로드 채널 고정']];
  view.innerHTML = `
    <h1>안녕하세요, 살림픽 👋</h1><p class="lead">오늘도 상품 하나로 쇼츠 한 편 만들어 볼까요?</p>
    <div class="hero"><div class="sp"><h2>상품 정보만 넣으면, 쇼츠가 완성돼요</h2>
      <p>상품 → 형식·목소리 → 대본 → 제작 → 업로드까지 5단계</p></div>
      <a class="btn y big" href="#/create">＋ 새 쇼츠 만들기</a></div>
    <div class="grid g4 mt">
      ${[['등록 상품', STATUS.total], ['대본 완료', c.script], ['영상 완성', c.video], ['업로드', c.uploaded]].map(([l, n]) =>
        `<div class="card stat"><div class="n">${n}</div><div class="l">${l}</div></div>`).join('')}
    </div>
    <div class="grid mt2 g-main">
      <div><div class="row"><h2>최근 상품</h2><span class="sp"></span><a class="muted" href="#/products">전체 보기 →</a></div>
        <div class="grid auto">${prods.slice(0, 6).map(pcard).join('') || '<div class="card empty">아직 상품이 없어요</div>'}</div></div>
      <div class="card"><h2>준비 상태</h2>
        ${checks.map(([ok, l]) => `<div class="check"><span class="dot ${ok ? 'ok' : 'no'}">${ok ? '✓' : '–'}</span>${l}</div>`).join('')}
        <a class="btn sm mt" href="#/settings">설정 보기</a></div>
    </div>`;
}

function pcard(p) {
  return `<div class="card pcard" onclick="location.hash='#/create/${encodeURIComponent(p.slug)}/${p.status === 'draft' ? 1 : p.status === 'script' ? 3 : 5}'">
    <div class="img" style="background-image:url('${esc(p.thumb || '')}')">${badge(p.status)}</div>
    <div class="body"><div class="name">${esc(p.name)}</div>
    <div class="muted">${p.link_no ? '🔗 ' + esc(p.link_no) + '번 · ' : ''}${p.price ? esc(p.price) + '원' : '가격 미입력'}${p.drama ? ' · 🎭' : ''}</div></div></div>`;
}

// ---------------------------------------------------------------- 상품 목록
async function products() {
  crumb('상품');
  const prods = await api('/api/products');
  view.innerHTML = `<div class="row"><h1>상품</h1><span class="sp"></span><a class="btn p" href="#/create">＋ 새 상품</a></div>
    <p class="lead">상품을 누르면 이어서 작업할 수 있어요.</p>
    <div class="grid auto">${prods.map(pcard).join('') || '<div class="card empty">아직 상품이 없어요</div>'}</div>`;
}

// ---------------------------------------------------------------- 새 쇼츠 만들기 (5단계)
const W = { slug: null, form: 'essential', voice: 'host2', ai: false, fetched: [] };
const STEPS = [['상품', '정보·사진'], ['형식·목소리', '어떻게 만들지'], ['대본', '말과 자막'], ['제작', '영상 만들기'], ['완성', '확인·업로드']];

async function create(slug, step) {
  if (slug !== W.slug) Object.assign(W, { slug: slug || null, form: 'essential', fetched: [] });
  step = parseInt(step || '1', 10);
  const p = W.slug ? await api('/api/products/' + encodeURIComponent(W.slug)) : null;
  if (p && p.drama && p.drama.length) W.form = 'drama';
  crumb(p ? `새 쇼츠 만들기 · ${p.name}` : '새 쇼츠 만들기');
  const go = n => location.hash = `#/create/${encodeURIComponent(W.slug || '')}/${n}`;
  const stepsHtml = `<div class="steps">${STEPS.map(([a, b], i) =>
    `<div class="step ${i + 1 === step ? 'on' : ''} ${i + 1 < step ? 'done' : ''}" data-s="${i + 1}"><b>${i + 1}. ${a}</b>${b}</div>`).join('')}</div>`;
  view.innerHTML = `<h1>새 쇼츠 만들기</h1><p class="lead">순서대로 채우면 영상이 완성돼요.</p>${stepsHtml}<div id="stepbody"></div>`;
  view.querySelectorAll('.step').forEach(s => s.onclick = () => { if (W.slug) go(s.dataset.s); });
  const body = $('#stepbody');
  if (step > 1 && !W.slug) return go(1);
  await [step1, step2, step3, step4, step5][step - 1](body, p, go);
  body.querySelectorAll('[data-back]').forEach(b => b.onclick = () => go(step - 1));
}

// 1. 상품
async function step1(body, p, go) {
  p = p || { features: [], image_urls: [], clip_urls: [], drama_urls: [] };
  const L = await api('/api/links');
  body.innerHTML = `<div class="grid g2">
    <div class="card"><h2>상품 정보</h2>
      <label class="f"><span>상품 페이지 주소로 불러오기 <span class="hint">(쿠팡은 막히는 경우가 많아요)</span></span>
        <div class="row"><input class="in sp" id="url" placeholder="https://..."><button class="btn" id="fetch">불러오기</button></div></label>
      <label class="f"><span>상품명 *</span><input class="in" id="name" value="${esc(p.name)}"></label>
      <div class="grid g2"><label class="f"><span>판매가</span><input class="in" id="price" placeholder="12,900" value="${esc(p.price)}"></label>
        <label class="f"><span>할인 전 가격</span><input class="in" id="orig" value="${esc(p.original_price)}"></label></div>
      <label class="f"><span>장점 * <span class="hint">판매 페이지 문구로, 한 줄에 하나</span></span>
        <textarea class="in" id="feats" placeholder="지퍼로 열고 닫아 환기 가능&#10;양면테이프로 붙이는 방식">${esc((p.features || []).join('\n'))}</textarea></label>
      <div class="grid g2"><label class="f"><span>고객이 겪는 불편 <span class="hint">후킹 첫 문장</span></span><input class="in" id="pain" placeholder="창문 외풍" value="${esc(p.pain)}"></label>
        <label class="f"><span>타깃</span><input class="in" id="target" placeholder="자취생" value="${esc(p.target)}"></label></div>
      <div class="grid g2" style="grid-template-columns:1fr 2fr"><label class="f"><span>프로필 링크 번호 *</span><input class="in" id="linkno" value="${esc(p.link_no || (p.name ? '' : L.next))}"><span class="hint">다음 번호: ${L.next}번</span></label>
        <label class="f"><span>제휴 링크 <span class="hint">쿠팡 파트너스 또는 토스쇼핑 쉐어링크</span></span><input class="in" id="link" placeholder="https://link.coupang.com/a/... 또는 토스 쉐어링크" value="${esc(p.link)}"></label></div>
      <details class="mt" ${p.story || (p.numbers || []).length ? 'open' : ''}><summary><b>📖 발명 이야기형용 칸</b> <span class="hint">이 형식을 쓸 때만 필요해요</span></summary>
        <label class="f mt"><span>만든 사연·배경 <span class="hint">판매 페이지·기사에서 확인한 사실만. 예: 친구를 물놀이 사고로 잃고 만들었어요</span></span>
          <textarea class="in" id="story" rows="2">${esc(p.story)}</textarea></label>
        <label class="f"><span>놀라운 숫자 <span class="hint">한 줄에 하나. 예: 130kg까지 띄워요 / 카트리지를 바꾸면 50번 재사용</span></span>
          <textarea class="in" id="numbers" rows="2">${esc((p.numbers || []).join('\n'))}</textarea></label>
      </details>
      <button class="btn p mt" id="save">💾 저장</button></div>
    <div class="card"><h2>사진·영상</h2>
      ${W.slug ? '' : '<p class="muted">먼저 왼쪽 정보를 저장하면 사진과 영상을 올릴 수 있어요.</p>'}
      ${dropzone('images', '📷 상품 사진', '판매 사진이나 직접 찍은 사진', p.image_urls.map(u => `<img src="${esc(u)}">`))}
      ${dropzone('clips', '🎞️ 직접 찍은 영상', '세로로 3~5초씩 찍은 사용 장면', p.clip_urls.map(u => `<video src="${esc(u)}" muted></video>`))}
      ${dropzone('drama', '🎭 Flow·Veo 드라마 클립', '넣으면 드라마형으로 만들어요 (원래 대사 소리 사용)', p.drama_urls.map(u => `<video src="${esc(u)}" muted></video>`))}
      ${W.fetched.length ? `<p class="muted">불러온 사진 ${W.fetched.length}장은 저장할 때 함께 들어가요.</p>` : ''}
    </div></div>
    <div class="row mt"><span class="sp"></span><button class="btn p big" id="next">다음: 형식·목소리 →</button></div>`;

  $('#fetch').onclick = async () => {
    try {
      const d = await api('/api/fetch', { json: { url: $('#url').value } });
      $('#name').value = d.name || $('#name').value; $('#price').value = d.price || $('#price').value;
      W.fetched = d.images || []; toast(`불러왔어요 (사진 ${W.fetched.length}장)`);
    } catch (e) { fail(e); }
  };
  const save = async () => {
    const data = {
      name: $('#name').value, price: $('#price').value, original_price: $('#orig').value,
      features: $('#feats').value.split('\n'), pain: $('#pain').value, target: $('#target').value,
      link: $('#link').value, link_no: $('#linkno').value,
      story: $('#story').value, numbers: $('#numbers').value.split('\n'),
    };
    if (W.fetched.length) data.images = [...(p.images || []), ...W.fetched];
    const r = await api('/api/products' + (W.slug ? '?old_slug=' + encodeURIComponent(W.slug) : ''), { json: data });
    W.fetched = []; W.slug = r.slug; return r.slug;
  };
  $('#save').onclick = async () => {
    try {
      await save(); toast('저장했어요');
      const h = `#/create/${encodeURIComponent(W.slug)}/1`;
      if (location.hash === h) route(); else location.hash = h;  // 주소가 바뀌면 hashchange가 다시 그린다
    } catch (e) { fail(e); }
  };
  $('#next').onclick = async () => {
    try {
      await save();
      const q = await api('/api/products/' + encodeURIComponent(W.slug));
      if (!q.features.length) return toast('장점을 한 줄 이상 넣어 주세요');
      if (!q.images.length && !q.clips.length && !(q.drama || []).length) return toast('사진이나 영상을 하나 이상 올려 주세요');
      if (!q.link_no) toast('프로필 링크 번호가 비어 있어요');
      go(2);
    } catch (e) { fail(e); }
  };
  bindDrops();
}

function dropzone(kind, title, hint, thumbs) {
  return `<div class="mt"><b style="font-size:14px">${title}</b>
    <div class="drop" data-kind="${kind}" ${W.slug ? '' : 'style="opacity:.5;pointer-events:none"'}>여기로 끌어다 놓거나 눌러서 고르기<br><span class="hint">${hint}</span>
      <input type="file" multiple hidden accept="${kind === 'images' ? 'image/*' : 'video/*'}"></div>
    <div class="thumbs">${thumbs.join('')}</div></div>`;
}
function bindDrops() {
  document.querySelectorAll('.drop').forEach(d => {
    const input = $('input', d);
    const send = async files => {
      if (!files.length) return;
      const fd = new FormData(); fd.append('kind', d.dataset.kind);
      [...files].forEach(f => fd.append('files', f));
      d.textContent = '올리는 중…';
      try { await api(`/api/products/${encodeURIComponent(W.slug)}/media`, { method: 'POST', body: fd }); toast('올렸어요'); route(); }
      catch (e) { fail(e); route(); }
    };
    d.onclick = () => input.click();
    input.onchange = () => send(input.files);
    d.ondragover = e => { e.preventDefault(); d.classList.add('over'); };
    d.ondragleave = () => d.classList.remove('over');
    d.ondrop = e => { e.preventDefault(); d.classList.remove('over'); send(e.dataTransfer.files); };
  });
}

// 2. 형식·목소리
async function step2(body, p, go) {
  const forms = p.drama && p.drama.length
    ? { drama: '🎭 쇼츠 드라마형: 드라마 클립 → 상품 사진 + 가격·링크 (드라마 클립이 있어서 자동 선택)' }
    : STATUS.forms;
  if (!forms[W.form]) W.form = Object.keys(forms)[0];
  const sample = `${p.name}${/[가-힣]$/.test(p.name) && (p.name.charCodeAt(p.name.length - 1) - 0xAC00) % 28 ? '은' : '는'}요, ${(p.features[0] || '정말 편해요')}!`;
  body.innerHTML = `<div class="card"><h2>쇼츠 형식</h2><div class="grid g3">
      ${Object.entries(forms).map(([k, v]) => { const [t, ...d] = v.split(':'); return `<div class="choice ${k === W.form ? 'on' : ''}" data-f="${k}"><b>${esc(t)}</b><span class="muted">${esc(d.join(':'))}</span></div>`; }).join('')}
    </div></div>
    <div id="storywarn" class="card mt hidden" style="background:var(--yellow-l)">📖 <b>발명 이야기형</b>은 "만든 사연·배경"과 "놀라운 숫자"가 있어야 해요.
      <a class="btn sm" href="#/create/${encodeURIComponent(W.slug)}/1">① 상품에서 채우기</a>
      <div class="muted">판매 페이지나 기사에서 확인한 사실만 적어 주세요. 대본은 이 두 칸에 적힌 내용만 사연·숫자로 써요.</div></div>
    <div class="card mt"><div class="row"><h2>목소리</h2><span class="sp"></span><span class="muted">▶를 누르면 이 상품 문장으로 들어 볼 수 있어요</span></div>
      <div class="grid auto">${Object.entries(STATUS.voices).map(([k, [v, r, pt]]) =>
        `<div class="choice ${k === W.voice ? 'on' : ''}" data-v="${k}"><div class="row"><b class="sp">${k === 'host2' ? '⭐ ' : ''}${esc(k)}</b>
          <button class="btn sm" data-play="${k}">▶</button></div><span class="muted">${esc(v.replace('Neural', ''))} · ${esc(r)} · ${esc(pt)}</span></div>`).join('')}</div>
      <audio id="aud" class="mt" controls style="width:100%;display:none"></audio></div>
    <div class="card mt"><label class="row"><input type="checkbox" id="ai" ${W.ai ? 'checked' : ''}> <b>Claude로 대본 쓰기</b>
      <span class="muted">ANTHROPIC_API_KEY가 있을 때만 (유료). 끄면 무료 템플릿으로 써요.</span></label></div>
    <div class="row mt"><button class="btn" data-back>← 이전</button><span class="sp"></span><button class="btn p big" id="next">다음: 대본 →</button></div>`;
  body.querySelectorAll('[data-f]').forEach(el => el.onclick = () => { W.form = el.dataset.f; body.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === el)); });
  body.querySelectorAll('[data-v]').forEach(el => el.onclick = e => { if (e.target.dataset.play) return; W.voice = el.dataset.v; body.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === el)); });
  body.querySelectorAll('[data-play]').forEach(b => b.onclick = async () => {
    b.textContent = '…';
    try { const r = await api('/api/voice-sample', { json: { voice: b.dataset.play, text: sample } }); const a = $('#aud'); a.style.display = ''; a.src = r.url; a.play(); }
    catch (e) { fail(e); } finally { b.textContent = '▶'; }
  });
  $('#ai').onchange = e => W.ai = e.target.checked;
  const storyWarn = () => {
    const w = $('#storywarn'); if (!w) return;
    const miss = W.form === 'story' && (!(p.story || '').trim() || !(p.numbers || []).length);
    w.classList.toggle('hidden', !miss);
  };
  body.querySelectorAll('[data-f]').forEach(el => el.addEventListener('click', storyWarn)); storyWarn();
  $('#next').onclick = async () => {
    if (W.form === 'story' && (!(p.story || '').trim() || !(p.numbers || []).length))
      return toast('발명 이야기형은 ① 상품에서 "만든 사연·배경"과 "놀라운 숫자"를 먼저 채워 주세요');
    try { await api(`/api/products/${encodeURIComponent(W.slug)}/script`, { json: { form: W.form, ai: W.ai } }); go(3); } catch (e) { fail(e); }
  };
}

// 3. 대본
async function step3(body, p, go) {
  let sc = await api(`/api/products/${encodeURIComponent(W.slug)}/script`);
  if (!sc) sc = await api(`/api/products/${encodeURIComponent(W.slug)}/script`, { json: { form: W.form, ai: W.ai } });
  const bg = p.image_urls[0] || '';
  // 소재 목록: 영상 클립이 먼저, 그다음 사진 (Product.media와 같은 순서)
  const media = [...p.clip_urls.map((u, i) => ({ kind: 'video', url: u, label: `🎞️ 영상 ${i + 1} · ${u.split('/').pop()}` })),
                 ...p.image_urls.map((u, i) => ({ kind: 'image', url: u, label: `📷 사진 ${i + 1} · ${u.split('/').pop()}` }))];
  body.innerHTML = `<div class="card"><label class="f"><span>영상 제목</span><input class="in" id="title" value="${esc(sc.title)}"></label>
      <div class="row"><span class="muted sp">**강조**는 노란 글씨, ~~취소선~~은 할인 전 가격, 첫 줄을 [소제목]으로 쓰면 작은 빨간 스티커가 돼요. 장면마다 보여 줄 영상·사진과 시작 초를 고를 수 있어요.</span>
      <button class="btn sm" id="regen">🔄 대본 새로 만들기</button></div></div>
    <div id="scenes"></div>
    <div class="row mt"><button class="btn" data-back>← 이전</button><span class="sp"></span>
      <button class="btn" id="savesc">💾 저장</button><button class="btn p big" id="next">저장하고 영상 만들기 →</button></div>`;
  const box = $('#scenes');
  box.innerHTML = sc.scenes.map((s, i) => `<div class="card mt scene" data-i="${i}">
      <div><div class="row"><div class="k">${i + 1}. ${KIND[s.kind] || s.kind}</div><span class="sp"></span><label class="muted"><input type="checkbox" class="drop-s"> 이 장면 빼기</label></div>
        ${s.drama >= 0 ? `<p class="muted">드라마 클립 ${s.drama + 1}번의 원래 대사 소리를 써요.</p>` :
      `<label class="f"><span>나레이션 (읽어 줄 말)</span><textarea class="in nar" rows="2">${esc(s.narration)}</textarea></label>`}
        <label class="f"><span>화면 자막</span><textarea class="in capi" rows="2">${esc(s.caption)}</textarea></label>
        ${s.drama >= 0 || !media.length ? '' : `<div class="grid" style="grid-template-columns:2fr 1fr;gap:10px">
          <label class="f"><span>보여 줄 소재</span><select class="in msel">${media.map((m, k) =>
            `<option value="${k}" ${k === (s.image ?? 0) % media.length ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}</select></label>
          <label class="f mstart-wrap"><span>시작 초 <span class="hint">비우면 이어서</span></span>
            <input class="in mstart" type="number" min="0" step="0.5" value="${s.start >= 0 ? s.start : ''}"></label></div>`}</div>
      <div class="cap-prev" style="background-image:url('${esc(bg)}')"><video muted playsinline preload="metadata" class="hidden"></video><div class="cap">${capHtml(s.caption)}</div></div></div>`).join('');
  box.querySelectorAll('.capi').forEach(t => t.oninput = () => { $('.cap', t.closest('.scene')).innerHTML = capHtml(t.value); });
  // 소재·시작 초를 바꾸면 미리보기도 그 화면으로
  const syncPrev = el => {
    const sel = $('.msel', el); if (!sel) return;
    const m = media[+sel.value], prev = $('.cap-prev', el), v = $('video', prev), st = $('.mstart-wrap', el);
    st.classList.toggle('hidden', m.kind !== 'video');
    if (m.kind === 'video') {
      const t = parseFloat($('.mstart', el).value) || 0;
      if (!v.src.endsWith(m.url)) { v.src = m.url; v.onloadedmetadata = () => { v.currentTime = t; }; } else v.currentTime = t;
      v.classList.remove('hidden'); prev.style.backgroundImage = 'none';
    } else { v.classList.add('hidden'); v.removeAttribute('src'); prev.style.backgroundImage = `url('${m.url}')`; }
  };
  box.querySelectorAll('.scene').forEach(el => {
    if (!$('.msel', el)) return;
    $('.msel', el).onchange = () => syncPrev(el); $('.mstart', el).oninput = () => syncPrev(el); syncPrev(el);
  });
  const collect = () => ({
    ...sc, title: $('#title').value,
    scenes: [...box.querySelectorAll('.scene')].filter(el => !$('.drop-s', el).checked).map(el => {
      const s = sc.scenes[+el.dataset.i];
      const sel = $('.msel', el), stv = $('.mstart', el) ? $('.mstart', el).value : '';
      const isVid = sel && media[+sel.value].kind === 'video';
      return { ...s, narration: $('.nar', el) ? $('.nar', el).value : '', caption: $('.capi', el).value,
        ...(sel ? { image: +sel.value, start: isVid && stv !== '' ? parseFloat(stv) : -1 } : {}) };
    }),
  });
  const save = () => api(`/api/products/${encodeURIComponent(W.slug)}/script`, { method: 'PUT', json: collect() });
  $('#savesc').onclick = async () => { try { await save(); toast('대본을 저장했어요'); } catch (e) { fail(e); } };
  $('#regen').onclick = async () => { try { await api(`/api/products/${encodeURIComponent(W.slug)}/script`, { json: { form: W.form, ai: W.ai } }); route(); } catch (e) { fail(e); } };
  $('#next').onclick = async () => { try { await save(); W.autostart = true; go(4); } catch (e) { fail(e); } };
}

// 4. 제작
async function step4(body, p, go) {
  body.innerHTML = `<div class="card"><div class="row"><h2 class="sp">영상 만들기</h2><span class="muted">목소리: ${esc(W.voice)}</span></div>
      <p class="muted">보통 1~2분 걸려요. 이 화면을 닫아도 계속 만들어져요.</p>
      <div class="progress"><i id="pg" style="width:0%"></i></div><p id="pgt" class="muted">준비 중…</p>
      <div class="log mt" id="log">대기 중…</div></div>
    <div class="row mt"><button class="btn" data-back>← 대본 고치기</button><span class="sp"></span><button class="btn p big" id="start">🎬 영상 만들기</button></div>`;
  const run = async () => {
    $('#start').disabled = true;
    try {
      const j = await api(`/api/products/${encodeURIComponent(W.slug)}/render`, { json: { voice: W.voice } });
      const res = await pollJob(j.id, jj => {
        $('#pg').style.width = jj.progress + '%'; $('#pgt').textContent = `${jj.progress}% · ${jj.status === 'queued' ? '앞 작업을 기다리는 중' : '만드는 중'}`;
        $('#log').textContent = jj.log.join('\n') || '…'; $('#log').scrollTop = 1e9;
      });
      if (res.status === 'done') { toast('영상이 완성됐어요!'); go(5); }
      else { $('#pgt').textContent = '실패: ' + (res.error || ''); $('#start').disabled = false; }
    } catch (e) { fail(e); $('#start').disabled = false; }
  };
  $('#start').onclick = run;
  if (W.autostart) { W.autostart = false; run(); }
}

// 5. 완성
async function step5(body, p, go) {
  const v = (await api('/api/videos')).find(x => x.slug === W.slug);
  if (!v) { body.innerHTML = `<div class="card empty">아직 영상이 없어요. <a class="btn p" href="#/create/${encodeURIComponent(W.slug)}/4">영상 만들기</a></div>`; return; }
  const profile = (v.upload_txt.split('[채널 프로필 링크에 넣을 것]')[1] || '').split('[댓글')[0].trim();
  body.innerHTML = `<div class="grid g-result">
    <div><div class="phone"><video src="${esc(v.video)}" controls playsinline></video></div>
      <div class="row mt"><a class="btn sm" href="${esc(v.video)}" download>⬇️ 영상 저장</a><a class="btn sm" href="${esc(v.thumb)}" download>🖼️ 썸네일</a>
      <a class="btn sm" href="#/create/${encodeURIComponent(W.slug)}/3">✏️ 대본 고치기</a></div></div>
    <div>${v.result ? `<div class="card" style="background:var(--green-l)"><b>✅ 업로드됨 (${esc(v.result.privacy)})</b> <a href="${esc(v.result.url)}" target="_blank">${esc(v.result.url)}</a></div>` : ''}
      ${copybox('제목', v.title)}${copybox('설명란', v.description)}${copybox('태그', v.tags.join(' '))}
      ${profile ? copybox('채널 프로필 링크에 넣을 것', profile) : ''}
      ${v.threads_post ? copybox('🧵 쓰레드 본문', v.threads_post) : ''}${v.threads_reply ? copybox('🧵 쓰레드 첫 답글 (링크)', v.threads_reply) : ''}
      ${v.threads_post ? '<p class="muted">쓰레드는 링크가 눌려요. 본문을 올린 뒤 첫 답글에 링크를 다세요. 영상도 함께 올리면 좋아요. 여러 계정으로 같은 글을 돌리지는 마세요.</p>' : ''}
      ${v.synthetic ? '<p class="muted">🎭 AI 드라마 장면이 있어서 업로드할 때 \'합성 콘텐츠\'로 표시돼요.</p>' : ''}
      ${uploadForm([v.slug], !!v.result)}
      ${v.threads_post ? await threadsForm([v.slug], v.threads) : ''}</div></div>`;
  bindCopy(); bindUpload(); bindThreads();
}

function copybox(h, text) {
  return `<div class="copybox"><div class="h">${esc(h)}<button class="btn sm" data-copy="${esc(text)}">복사</button></div><pre>${esc(text)}</pre></div>`;
}
function bindCopy() { document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy)); }

function uploadForm(slugs, already) {
  const tmr = new Date(Date.now() + 864e5); const d = tmr.toISOString().slice(0, 10);
  return `<div class="card mt" id="upform" data-slugs='${esc(JSON.stringify(slugs))}'><h2>유튜브 업로드</h2>
    ${STATUS.client_secret ? '' : '<p class="muted">⚠️ 유튜브 연결 파일이 없어요. <a href="#/settings"><u>설정</u></a>에서 연결 방법을 확인하세요.</p>'}
    <div class="grid g3"><label class="f"><span>공개 범위</span><select class="in" id="priv"><option value="private">비공개</option><option value="unlisted">일부 공개</option><option value="public">공개</option></select></label>
      <label class="f"><span><input type="checkbox" id="sch"> 예약 공개</span><input class="in" type="date" id="sd" value="${d}"></label>
      <label class="f"><span>시간</span><input class="in" type="time" id="st" value="19:00"></label></div>
    ${slugs.length > 1 ? `<label class="f"><span>여러 개면 간격</span><select class="in" id="itv"><option>24h</option><option>12h</option><option>6h</option><option>3h</option></select></label>` : ''}
    <p class="muted">업로드 전에 채널이 살림픽인지 확인하고, 아니면 멈춰요. 처음이면 브라우저에서 구글 로그인 창이 열려요.</p>
    <button class="btn p" id="doup" ${STATUS.client_secret ? '' : 'disabled'}>⬆️ ${already ? '다시 ' : ''}업로드 (${slugs.length}개)</button>
    <div id="upst" class="mt"></div></div>`;
}
function bindUpload(getSlugs) {
  const f = $('#upform'); if (!f) return;
  $('#doup').onclick = async () => {
    const slugs = getSlugs ? getSlugs() : JSON.parse(f.dataset.slugs);
    if (!slugs.length) return toast('업로드할 영상을 골라 주세요');
    const body = { slugs, privacy: $('#priv').value, interval: $('#itv') ? $('#itv').value : '24h',
      publish_at: $('#sch').checked ? `${$('#sd').value} ${$('#st').value}` : null };
    $('#doup').disabled = true;
    try {
      const j = await api('/api/upload', { json: body });
      const r = await pollJob(j.id, jj => { $('#upst').innerHTML = `<div class="log">${esc(jj.log.join('\n') || '시작하는 중…')}</div>`; });
      toast(r.status === 'done' ? `업로드 ${r.result.ok}개 완료` : '업로드 실패');
      if (r.status === 'done') setTimeout(route, 1200);
    } catch (e) { fail(e); } finally { $('#doup').disabled = false; }
  };
}

// ---------------------------------------------------------------- 영상 보관함
async function library() {
  crumb('영상 보관함');
  const vids = await api('/api/videos');
  view.innerHTML = `<h1>영상 보관함</h1><p class="lead">체크한 영상을 한 번에 올릴 수 있어요.</p>
    <div class="grid auto">${vids.map(v => `<div class="card pcard">
      <div class="img" style="aspect-ratio:9/16;background-image:url('${esc(v.thumb)}')" onclick="location.hash='#/create/${encodeURIComponent(v.slug)}/5'">
        ${v.result ? '<span class="badge b-uploaded">업로드됨</span>' : '<span class="badge b-video">업로드 전</span>'}</div>
      <div class="body"><div class="name">${esc(v.title)}</div>
        ${v.result ? `<a class="muted" href="${esc(v.result.url)}" target="_blank">${esc(v.result.url)}</a>` : ''}
        <div class="row mt" style="gap:6px">${v.threads ? '<span class="badge b-uploaded">🧵 쓰레드 게시됨</span>' : ''}</div>
        <label class="muted" style="display:block"><input type="checkbox" class="pick" value="${esc(v.slug)}"> 고르기</label></div></div>`).join('') || '<div class="card empty">아직 만든 영상이 없어요</div>'}</div>
    ${vids.length ? uploadForm(['…'], false) + await threadsForm(['…'], null) : ''}`;
  if ($('#upform')) {
    const sync = () => {
      const n = document.querySelectorAll('.pick:checked').length;
      $('#doup').textContent = `⬆️ 유튜브 업로드 (${n}개)`; if ($('#doth')) $('#doth').textContent = `🧵 쓰레드에 올리기 (${n}개)`;
    };
    document.querySelectorAll('.pick').forEach(c => c.onchange = sync); sync();
    bindUpload(() => [...document.querySelectorAll('.pick:checked')].map(c => c.value));
    bindThreads(() => [...document.querySelectorAll('.pick:checked')].map(c => c.value));
  }
}

// ---------------------------------------------------------------- 목소리
async function voices() {
  crumb('목소리');
  view.innerHTML = `<h1>목소리</h1><p class="lead">같은 문장을 목소리별로 들어 보세요. 기본은 ⭐ host2예요.</p>
    <div class="card"><label class="f"><span>읽어 볼 문장</span><textarea class="in" id="vt">창문 외풍 때문에 고민이세요? 이거 한번 보세요! 지퍼형 방풍비닐은요, 지퍼로 열고 닫아서 환기도 편해요! 가격은 12,900원이에요!</textarea></label></div>
    <div class="grid auto mt">${Object.entries(STATUS.voices).map(([k, [v, r, pt]]) => `<div class="card"><div class="row"><b class="sp">${k === 'host2' ? '⭐ ' : ''}${esc(k)}</b><button class="btn sm p" data-play="${k}">▶ 듣기</button></div>
      <p class="muted">${esc(v)}<br>속도 ${esc(r)} · 톤 ${esc(pt)}</p><audio controls style="width:100%;display:none"></audio></div>`).join('')}</div>`;
  view.querySelectorAll('[data-play]').forEach(b => b.onclick = async () => {
    b.textContent = '만드는 중…';
    try { const r = await api('/api/voice-sample', { json: { voice: b.dataset.play, text: $('#vt').value } }); const a = $('audio', b.closest('.card')); a.style.display = ''; a.src = r.url; a.play(); }
    catch (e) { fail(e); } finally { b.textContent = '▶ 듣기'; }
  });
}

// ---------------------------------------------------------------- 링크 번호
async function links() {
  crumb('링크 번호');
  const L = await api('/api/links');
  const text = L.rows.filter(r => r.no).map(r => `${r.no}번 ${r.name} (${r.label})\t${r.link}`).join('\n');
  view.innerHTML = `<h1>프로필 링크 번호</h1><p class="lead">쇼츠는 "프로필 링크 N번"으로 안내해요. 번호는 상품마다 고정하고, 한 번 쓴 번호는 다시 쓰지 마세요.</p>
    ${L.duplicates.length ? `<div class="card b-red" style="margin-bottom:14px">⚠️ 같은 번호를 쓰는 상품이 있어요: ${L.duplicates.map(esc).join(', ')}번</div>` : ''}
    <div class="grid g-main"><div class="card" style="overflow-x:auto"><table class="t"><tr><th>번호</th><th>상품</th><th>파트너스 링크</th></tr>
      ${L.rows.map(r => `<tr><td><b>${r.no ? esc(r.no) + '번' : '<span class="badge b-red">없음</span>'}</b></td><td><a href="#/create/${encodeURIComponent(r.slug)}/1">${esc(r.name)}</a></td><td class="muted">${esc(r.link) || '–'}</td></tr>`).join('')}
    </table></div>
    <div class="card"><div class="stat" style="padding:0"><div class="l">다음에 쓸 번호</div><div class="n">${L.next}번</div></div>
      <p class="muted mt">유튜브 스튜디오 → 맞춤설정 → 기본 정보 → 링크에 아래처럼 넣으세요.</p>
      ${copybox('프로필 링크 목록', text || '(아직 없음)')}</div></div>`;
  bindCopy();
}

// ---------------------------------------------------------------- 설정
async function settings() {
  crumb('설정');
  const S = STATUS;
  const rows = [[S.ffmpeg, 'ffmpeg', '영상 만드는 도구. 없으면 install_windows.ps1을 실행하세요.'],
  [S.font, '자막 폰트', '처음 실행할 때 자동으로 내려받아요 (인터넷 필요).'],
  [S.client_secret, '유튜브 연결 파일 (client_secret.json)', '아래 순서대로 만들어 product-shorts 폴더에 넣으세요.'],
  [S.token, '유튜브 로그인', '첫 업로드 때 브라우저에서 로그인하면 생겨요.'],
  [!!S.channel_id, '업로드 채널 고정', S.channel_id ? `채널 ID ${S.channel_id} (channel_id.txt)` : 'channel_id.txt에 채널 ID를 적으세요.']];
  view.innerHTML = `<h1>설정</h1><p class="lead">준비 상태와 유튜브 연결 방법이에요.</p>
    <div class="grid g2"><div class="card"><h2>준비 상태</h2>${rows.map(([ok, t, d]) => `<div class="check"><span class="dot ${ok ? 'ok' : 'no'}">${ok ? '✓' : '–'}</span><div><b>${esc(t)}</b><div class="muted">${esc(d)}</div></div></div>`).join('')}</div>
    <div class="card"><h2>유튜브 연결 방법 (처음 한 번)</h2><ol style="line-height:1.8;padding-left:18px;margin:0">
      <li>Google Cloud 콘솔에서 새 프로젝트를 만들어요.</li>
      <li>API 라이브러리에서 <b>YouTube Data API v3</b>를 사용으로 바꿔요.</li>
      <li>OAuth 동의 화면: 외부, 테스트 사용자에 살림픽 채널 계정을 추가해요.</li>
      <li>사용자 인증 정보 → OAuth 클라이언트 ID → <b>데스크톱 앱</b> → JSON을 받아 <code>client_secret.json</code>으로 저장해요.</li>
      <li>영상 보관함에서 업로드하면 브라우저에서 로그인 창이 열려요.</li></ol>
      <p class="muted mt">감사(audit)를 받지 않은 프로젝트로 올린 영상은 비공개로만 올라가요. 스튜디오에서 공개로 바꿔 주세요.</p></div></div>
    ${await threadsSettings()}`;
  $('#thsave').onclick = async () => {
    try { const r = await api('/api/threads/token', { json: { token: $('#thtok').value } }); toast(`@${r.username} 연결됐어요`); route(); } catch (e) { fail(e); }
  };
  view.querySelectorAll('[data-cancel]').forEach(b => b.onclick = async () => { await api('/api/threads/queue/' + b.dataset.cancel, { method: 'DELETE' }); toast('예약을 취소했어요'); route(); });
}


// ---------------------------------------------------------------- 쓰레드
async function threadsForm(slugs, done) {
  const T = await api('/api/threads').catch(() => ({ connected: false }));
  const tmr = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  const waiting = (T.queue || []).filter(q => q.status === 'waiting' && slugs.includes(q.slug));
  return `<div class="card mt" id="thform" data-slugs='${esc(JSON.stringify(slugs))}'><h2>🧵 쓰레드 자동 게시</h2>
    ${T.connected ? `<p class="muted">연결된 계정: <b>@${esc(T.username)}</b> · 토큰 ${T.days_left}일 남음 (자동 연장)</p>` :
      '<p class="muted">⚠️ 쓰레드가 연결되지 않았어요. <a href="#/settings"><u>설정</u></a>에서 연결해 주세요.</p>'}
    ${done ? `<p class="muted">✅ 이미 올렸어요 ${done.permalink ? `<a href="${esc(done.permalink)}" target="_blank"><u>글 보기</u></a>` : ''}</p>` : ''}
    ${waiting.map(q => `<p class="muted">⏰ 예약됨: ${new Date(q.due * 1000).toLocaleString('ko-KR')}</p>`).join('')}
    <p class="muted">본문을 올리고, 첫 답글에 파트너스 링크와 대가성 문구를 달아요. 영상은 API로 올릴 수 없어서 글만 올라가요.
      예약 게시는 <b>스튜디오가 켜져 있는 동안</b> 정해진 시간에 올라가요.</p>
    <div class="grid g3"><label class="f"><span><input type="checkbox" id="thsch"> 예약</span><input class="in" type="date" id="thd" value="${tmr}"></label>
      <label class="f"><span>시간</span><input class="in" type="time" id="tht" value="20:00"></label>
      <label class="f"><span>여러 개면 간격</span><select class="in" id="thi"><option value="3">3시간</option><option value="6">6시간</option><option value="12">12시간</option><option value="24">24시간</option></select></label></div>
    <button class="btn dark" id="doth" ${T.connected ? '' : 'disabled'}>🧵 쓰레드에 올리기 (${slugs.length}개)</button><div id="thst" class="mt"></div></div>`;
}
function bindThreads(getSlugs) {
  const f = $('#thform'); if (!f) return;
  $('#doth').onclick = async () => {
    const slugs = getSlugs ? getSlugs() : JSON.parse(f.dataset.slugs);
    if (!slugs.length) return toast('올릴 영상을 골라 주세요');
    $('#doth').disabled = true;
    try {
      const r = await api('/api/threads/post', { json: { slugs, interval_hours: +$('#thi').value,
        at: $('#thsch').checked ? `${$('#thd').value} ${$('#tht').value}` : null } });
      $('#thst').innerHTML = r.added.map(it => `<div class="muted">⏰ ${esc(it.title)} → ${new Date(it.due * 1000).toLocaleString('ko-KR')}</div>`).join('');
      toast($('#thsch').checked || slugs.length > 1 ? '쓰레드 게시를 예약했어요' : '잠시 뒤 쓰레드에 올라가요 (20초 안팎)');
    } catch (e) { fail(e); } finally { $('#doth').disabled = false; }
  };
}

async function threadsSettings() {
  const T = await api('/api/threads').catch(() => ({ connected: false, queue: [] }));
  const ST = { waiting: '⏰ 예약', running: '⏳ 올리는 중', done: '✅ 완료', error: '⚠️ 실패' };
  return `<div class="grid g2 mt"><div class="card"><h2>🧵 쓰레드 연결</h2>
      ${T.connected ? `<p>✅ <b>@${esc(T.username)}</b> 연결됨 · 토큰 ${T.days_left}일 남음 (10일 전부터 자동 연장)</p>` : `<p class="muted">${T.error ? '⚠️ ' + esc(T.error) : '아직 연결되지 않았어요.'}</p>`}
      <label class="f"><span>장기 액세스 토큰 붙여넣기 <span class="hint">이 PC의 threads_token.json에만 저장돼요</span></span>
        <input class="in" id="thtok" type="password" placeholder="THAA..."></label>
      <button class="btn dark" id="thsave">연결</button>
      <ol class="muted mt" style="line-height:1.8;padding-left:18px">
        <li>developers.facebook.com → 앱 만들기 → 사용 사례 <b>"Threads API 액세스"</b></li>
        <li>권한 <code>threads_basic</code>, <code>threads_content_publish</code> 추가</li>
        <li>앱 역할 → Threads 테스터에 내 쓰레드 계정 추가 → 쓰레드 앱 설정 → 계정 → 웹사이트 권한에서 초대 수락</li>
        <li>사용자 토큰 생성기로 토큰을 만들고 <b>장기 토큰(60일)</b>으로 바꾼 뒤 위에 붙여넣기</li></ol>
      <p class="muted">토큰은 비밀번호와 같아요. 다른 사람에게 보내거나 채팅에 붙여넣지 마세요.</p></div>
    <div class="card"><h2>쓰레드 게시 예약</h2>
      ${(T.queue || []).length ? `<table class="t">${T.queue.slice().reverse().map(q => `<tr><td>${ST[q.status] || q.status}</td><td>${esc(q.title)}</td>
        <td class="muted">${new Date(q.due * 1000).toLocaleString('ko-KR')}</td>
        <td>${q.status === 'waiting' ? `<button class="btn sm" data-cancel="${q.id}">취소</button>` : (q.error ? `<span class="muted">${esc(q.error)}</span>` : '')}</td></tr>`).join('')}</table>`
      : '<p class="muted">예약된 글이 없어요.</p>'}
      <p class="muted mt">같은 글을 여러 계정으로 돌리거나 링크 글을 몰아서 올리면 스팸으로 제한될 수 있어요. 3시간 이상 간격을 권해요.</p></div></div>`;
}

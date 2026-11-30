var ALLOWED = "https://naitik2008-tech.github.io";
var MODELS = ["gemini-flash-latest", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

// Words that mean the user wants live / recent information (Gujarati, Hindi, English)
var LIVE = /(આજ|હમણાં|અત્યાર|લાઇવ|લાઈવ|સ્કોર|મેચ|સમાચાર|ન્યૂઝ|ભાવ|હવામાન|વરસાદ|પરિણામ|જીત્ય|ચૂંટણી|ગઈકાલ|આવતીકાલ|તાજા|કોણ છે હાલ|आज|अभी|लाइव|स्कोर|मैच|समाचार|खबर|भाव|कीमत|मौसम|रिजल्ट|जीत|चुनाव|ताजा|today|tonight|now|live|score|match|news|latest|price|rate|weather|result|won|winner|election|current|yesterday|tomorrow|this week|2026|ipl|t20|odi|vs)/i;

function headers() {
  return {
    "Access-Control-Allow-Origin": ALLOWED,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };
}
function reply(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: headers() });
}
function ask(model, payload, key) {
  return fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(payload)
  });
}
// Try models in order until one answers
async function generate(list, payload, key) {
  var lastErr = "";
  for (var m = 0; m < list.length; m++) {
    var r = await ask(list[m], payload, key);
    if (r.ok) {
      var j = await r.json();
      var parts = ((((j.candidates || [])[0] || {}).content) || {}).parts || [];
      var out = "";
      for (var p = 0; p < parts.length; p++) out += parts[p].text || "";
      out = out.trim();
      if (out) return { text: out, model: list[m] };
      lastErr = "empty answer";
    } else {
      lastErr = list[m] + ": " + r.status;
      if (r.status == 403) break;
    }
  }
  return { error: lastErr };
}

// Turn image bytes from Workers AI into base64
async function toB64(x) {
  var buf = new Uint8Array(await new Response(x).arrayBuffer());
  var bin = "";
  for (var i = 0; i < buf.length; i += 32768) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 32768));
  return btoa(bin);
}

function clean(s) {
  return String(s || "").replace(/<!\[CDATA\[|\]\]>/g, "").replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ").trim();
}
function pick(block, tag) {
  var m = block.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)</" + tag + ">"));
  return m ? clean(m[1]) : "";
}

var DIAG = {};
// RSS reader used for Google News and Bing
async function rss(name, url) {
  try {
    var r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36", "Accept": "application/rss+xml, application/xml, text/xml" } });
    DIAG[name] = r.status;
    if (!r.ok) return [];
    var xml = await r.text();
    var items = xml.split("<item>").slice(1, 9);
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var t = pick(items[i], "title");
      if (t) out.push({ title: t, url: pick(items[i], "link"), date: pick(items[i], "pubDate"), text: pick(items[i], "description").slice(0, 300) });
    }
    DIAG[name] = r.status + " / " + out.length;
    return out;
  } catch (e) { DIAG[name] = "error " + String(e).slice(0, 60); return []; }
}
function bingWeb(q) { return rss("bing", "https://www.bing.com/search?format=rss&setlang=en-IN&cc=IN&q=" + encodeURIComponent(q)); }
function bingNews(q) { return rss("bingNews", "https://www.bing.com/news/search?format=rss&setlang=en-IN&cc=IN&q=" + encodeURIComponent(q)); }

// Tavily: search made for AI apps (free monthly allowance). Key stored as secret TAVILY_KEY.
async function tavily(q, key) {
  if (!key) { DIAG.tavily = "no TAVILY_KEY"; return []; }
  try {
    var r = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({ query: q, search_depth: "basic", max_results: 6, include_answer: true })
    });
    DIAG.tavily = r.status;
    if (!r.ok) return [];
    var j = await r.json();
    var out = [];
    if (j.answer) out.push({ title: "Quick answer", url: "", date: "", text: String(j.answer).slice(0, 600) });
    var rs = j.results || [];
    for (var i = 0; i < rs.length; i++) out.push({ title: clean(rs[i].title), url: rs[i].url, date: rs[i].published_date || "", text: clean(rs[i].content).slice(0, 400) });
    DIAG.tavily = r.status + " / " + out.length;
    return out;
  } catch (e) { DIAG.tavily = "error " + String(e).slice(0, 60); return []; }
}

// Free web lookups: Google News RSS + DuckDuckGo
async function googleNews(q) {
  return rss("googleNews", "https://news.google.com/rss/search?q=" + encodeURIComponent(q) + "&hl=en-IN&gl=IN&ceid=IN:en");
}
async function googleNewsOld(q) {
  try {
    var r = await fetch("https://news.google.com/rss/search?q=" + encodeURIComponent(q) + "&hl=en-IN&gl=IN&ceid=IN:en", { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) return [];
    var xml = await r.text();
    var items = xml.split("<item>").slice(1, 9);
    var out = [];
    for (var i = 0; i < items.length; i++) {
      out.push({ title: pick(items[i], "title"), url: pick(items[i], "link"), date: pick(items[i], "pubDate"), text: pick(items[i], "description").slice(0, 300) });
    }
    return out;
  } catch (e) { return []; }
}
async function duck(q) {
  try {
    var r = await fetch("https://html.duckduckgo.com/html/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36" },
      body: "q=" + encodeURIComponent(q) + "&kl=in-en"
    });
    DIAG.duckduckgo = r.status;
    if (!r.ok) return [];
    var html = await r.text();
    var blocks = html.split('class="result__body').slice(1, 7);
    var out = [];
    for (var i = 0; i < blocks.length; i++) {
      var a = blocks[i].match(/class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
      var sn = blocks[i].match(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>/);
      if (!a) continue;
      var url = a[1];
      var u = url.match(/uddg=([^&]+)/);
      if (u) url = decodeURIComponent(u[1]);
      if (url.indexOf("//") == 0) url = "https:" + url;
      out.push({ title: clean(a[2]), url: url, date: "", text: sn ? clean(sn[1]).slice(0, 300) : "" });
    }
    DIAG.duckduckgo = r.status + " / " + out.length;
    return out;
  } catch (e) { return []; }
}

// ----- Expert mode: who answers -----
var EXPERTS = {
  all: "a team of top experts in every field (science, medicine, law, finance, technology, education, agriculture, business, history)",
  doctor: "a senior medical doctor (MD) with 25 years of clinical experience",
  lawyer: "a senior Indian advocate expert in Indian law (IPC/BNS, civil, property, consumer, family law)",
  teacher: "an expert teacher and professor who explains with simple examples, step by step, for GSEB/CBSE/competitive exams",
  coder: "a senior software engineer and architect who writes correct, complete, working code",
  money: "a SEBI-registered style financial planner expert in Indian banking, tax, investments, loans and insurance",
  farm: "an agricultural scientist expert in Gujarat/Indian farming, crops, soil, fertilizers, pests, weather and government schemes",
  business: "a successful business consultant expert in startups, marketing, sales, GST and small business in India",
  career: "a career counsellor expert in Indian education paths, exams, jobs, resumes and interviews"
};

// ----- Reports to NAITIK on Telegram -----
async function tg(env, text) {
  if (!env.TG_TOKEN || !env.TG_CHAT) return false;
  var r = await fetch("https://api.telegram.org/bot" + env.TG_TOKEN + "/sendMessage", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.TG_CHAT, text: text.slice(0, 3900), disable_web_page_preview: true })
  });
  return r.ok;
}

export default {
  async fetch(request, env) {
    try { return await handle(request, env); }
    catch (e) { return reply({ error: "server error: " + String(e && e.message || e).slice(0, 200) }, 500); }
  }
};

// Diagnostics key: your Telegram chat id once TG_CHAT is set (not visible in the public code)
function diagOk(url, name, env) {
  var v = url.searchParams.get(name);
  return v && v == (env.TG_CHAT ? String(env.TG_CHAT) : "naitik");
}

// Simple per-connection limits so nobody can misuse the free quota (best effort, per server copy)
var HITS = new Map();
function limited(request, kind, max, perMs) {
  var ip = request.headers.get("CF-Connecting-IP") || "?", k = kind + ":" + ip, now = Date.now();
  var h = HITS.get(k);
  if (!h || now - h.t > perMs) { h = { t: now, n: 0 }; HITS.set(k, h); }
  h.n++;
  if (HITS.size > 5000) HITS.clear();
  return h.n > max;
}

async function handle(request, env) {
    if (request.method == "OPTIONS") return new Response(null, { headers: headers() });
    if (request.method != "POST") {
      // Open .../?web=naitik for a quick check of the web search sources
      if (diagOk(new URL(request.url), "web", env)) {
        var q0 = "India news today";
        await Promise.all([tavily(q0, env.TAVILY_KEY), duck(q0), googleNews(q0), bingWeb(q0), bingNews(q0)]);
        return reply(DIAG);
      }
      // Open .../?tg=naitik to find your Telegram chat id and test the reports
      if (diagOk(new URL(request.url), "tg", env)) {
        if (!env.TG_TOKEN) return reply({ step: "TG_TOKEN secret missing" });
        var ur = await fetch("https://api.telegram.org/bot" + env.TG_TOKEN + "/getUpdates");
        var uj = await ur.json().catch(function () { return {}; });
        var chats = {};
        (uj.result || []).forEach(function (u) { var m = u.message || u.edited_message; if (m && m.chat) chats[m.chat.id] = m.chat.first_name || m.chat.title || ""; });
        var sent = await tg(env, "✅ NAIQORA રિપોર્ટ ચાલુ છે! હવે નવા યુઝર અને ફીડબેક અહીં આવશે.");
        return reply({ token_ok: ur.ok, your_chat_id: Object.keys(chats), names: chats, TG_CHAT_set: Boolean(env.TG_CHAT), test_message_sent: sent });
      }
      // Open .../?test=naitik to check models and web search
      if (diagOk(new URL(request.url), "test", env) && env.GEMINI_KEY) {
        var rep = {};
        for (var t = 0; t < MODELS.length; t++) {
          var tr = await ask(MODELS[t], { contents: [{ role: "user", parts: [{ text: "Say OK" }] }] }, env.GEMINI_KEY);
          var tj = await tr.json().catch(function () { return {}; });
          rep[MODELS[t]] = tr.ok ? "CHAT OK" : (tr.status + " " + String((tj.error && tj.error.message) || "").slice(0, 80));
        }
        rep.googleNews = (await googleNews("India cricket")).length + " results";
        rep.duckduckgo = (await duck("India cricket score")).length + " results";
        rep.photos = env.AI ? "Workers AI connected" : "Workers AI NOT connected";
        return reply(rep);
      }
      return reply({ ok: true, name: "NAIQORA server", key: Boolean(env.GEMINI_KEY), search: 3, photos: Boolean(env.AI) });
    }
    if (request.headers.get("Origin") != ALLOWED) return reply({ error: "forbidden" }, 403);
    if (!env.GEMINI_KEY) return reply({ error: "GEMINI_KEY missing" }, 500);

    var body;
    try { body = await request.json(); } catch (e) { return reply({ error: "bad json" }, 400); }
    if (!body || typeof body != "object" || Array.isArray(body)) return reply({ error: "bad request" }, 400);
    var kind = body.mode == "track" ? "track" : body.mode == "image" || body.mode == "edit" ? "photo" : "chat";
    var LIM = { track: [6, 3600e3], photo: [40, 3600e3], chat: [120, 3600e3] }[kind];
    if (limited(request, kind, LIM[0], LIM[1])) return reply({ error: "too many requests, try later" }, 429);

    // ----- New user / feedback report -> NAITIK's Telegram -----
    if (body.mode == "track") {
      var when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
      var nm = String(body.name || "?").slice(0, 60), dev = String(body.device || "").slice(0, 80);
      // Approximate place from the internet connection (city level, given by Cloudflare)
      var cf = request.cf || {};
      var place = [cf.city, cf.region, cf.country == "IN" ? "India" : cf.country].filter(Boolean).join(", ");
      var net = cf.asOrganization ? String(cf.asOrganization).slice(0, 40) : "";
      var msg;
      if (body.event == "feedback") {
        var st = Math.max(0, Math.min(5, Number(body.stars) || 0));
        msg = "⭐ નવો ફીડબેક\n👤 નામ: " + nm + "\n" + "⭐".repeat(st) + "☆".repeat(5 - st) + " (" + st + "/5)\n💬 " + (String(body.text || "").slice(0, 1500) || "(સંદેશ નથી)") + "\n📅 " + when + (place ? "\n📍 " + place : "") + (dev ? "\n📱 " + dev : "");
      } else {
        msg = "🆕 નવો યુઝર NAIQORA માં જોડાયો!\n👤 નામ: " + nm + "\n📅 " + when + (place ? "\n📍 " + place + " (અંદાજે)" : "") + (net ? "\n📶 " + net : "") + (dev ? "\n📱 " + dev : "") + (body.lang ? "\n🌐 " + String(body.lang).slice(0, 20) : "");
      }
      var okSent = await tg(env, msg);
      return reply({ ok: okSent });
    }

    // ----- Photos with Cloudflare Workers AI (free daily limit) -----
    if (body.mode == "image" || body.mode == "edit") {
      if (!env.AI) return reply({ error: "AI binding missing" }, 501);
      var prompt = String(body.prompt || "").slice(0, 1500);
      try {
        if (body.mode == "image") {
          var w = Number(body.w) || 1024, h = Number(body.h) || 1024;
          if (w != h) {
            try {
              var sd = await env.AI.run("@cf/bytedance/stable-diffusion-xl-lightning", { prompt: prompt, width: w, height: h });
              return reply({ image: "data:image/png;base64," + await toB64(sd), engine: "sdxl" });
            } catch (e) { /* fall back to FLUX below */ }
          }
          var fr = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt: prompt, steps: 6 });
          if (fr && fr.image) return reply({ image: "data:image/jpeg;base64," + fr.image, engine: "flux" });
          return reply({ error: "no image" }, 503);
        }
        // 1) FLUX.2 klein: real instruction editing that keeps the same face.
        //    input_image_0 = full photo, input_image_1 = close-up of the face (if found)
        var multi = Array.isArray(body.refs) && body.refs.length > 0;
        if (body.ref || multi) {
          var toBlob = function (d) {
            var ds = String(d), rr = atob(ds.slice(ds.indexOf(",") + 1));
            var rb = new Uint8Array(rr.length);
            for (var ri = 0; ri < rr.length; ri++) rb[ri] = rr.charCodeAt(ri);
            return new Blob([rb], { type: "image/jpeg" });
          };
          var kModels = ["@cf/black-forest-labs/flux-2-klein-9b", "@cf/black-forest-labs/flux-2-klein-4b"];
          for (var km = 0; km < kModels.length; km++) {
            try {
              var fd = new FormData();
              var imgs = Array.isArray(body.refs) && body.refs.length ? body.refs.slice(0, 4) : [body.ref].concat(body.face ? [body.face] : []);
              for (var ii = 0; ii < imgs.length; ii++) fd.append("input_image_" + ii, toBlob(imgs[ii]), "photo" + ii + ".jpg");
              fd.append("prompt", String(body.instruction || prompt).slice(0, 2000));
              fd.append("width", String(Number(body.w) || 768));
              fd.append("height", String(Number(body.h) || 1024));
              var fresp = new Response(fd);
              var kl = await env.AI.run(kModels[km], {
                multipart: { body: fresp.body, contentType: fresp.headers.get("content-type") }
              });
              if (kl && kl.image) return reply({ image: "data:image/jpeg;base64," + kl.image, engine: kModels[km].split("/").pop() });
            } catch (e) { DIAG["edit_" + km] = String(e).slice(0, 150); }
          }
        }
        if (!body.image) return reply({ error: "photo edit failed" }, 503);
        var src = String(body.image || "");
        var raw = atob(src.slice(src.indexOf(",") + 1));
        var bytes = [];
        for (var bi = 0; bi < raw.length; bi++) bytes.push(raw.charCodeAt(bi));
        var ed = await env.AI.run("@cf/runwayml/stable-diffusion-v1-5-img2img", {
          prompt: prompt, image: bytes, strength: Number(body.strength) || 0.4, num_steps: 20, guidance: 7.5
        });
        return reply({ image: "data:image/png;base64," + await toB64(ed), engine: "img2img" });
      } catch (e) {
        return reply({ error: String(e).slice(0, 200) }, 503);
      }
    }

    var contents = [];
    var msgs = (Array.isArray(body.messages) ? body.messages : []).filter(function (m) { return m && typeof m == "object"; }).slice(-16);
    for (var i = 0; i < msgs.length; i++) {
      var role = msgs[i].role == "assistant" ? "model" : "user";
      var text = String(msgs[i].content || "").slice(0, 20000);
      var last = contents[contents.length - 1];
      if (last && last.role == role) last.parts[0].text += "\n\n" + text;
      else contents.push({ role: role, parts: [{ text: text }] });
    }
    if (!contents.length || contents[0].role != "user") contents.unshift({ role: "user", parts: [{ text: "Hello" }] });
    var question = contents[contents.length - 1].role == "user" ? contents[contents.length - 1].parts[0].text : "";

    if (body.image && typeof body.image == "string" && body.image.indexOf("data:") == 0) {
      var comma = body.image.indexOf(",");
      var mime = body.image.slice(5, comma).split(";")[0] || "image/jpeg";
      var lastMsg = contents[contents.length - 1];
      if (lastMsg.role != "user") { lastMsg = { role: "user", parts: [{ text: "Look at this photo." }] }; contents.push(lastMsg); }
      lastMsg.parts.push({ inline_data: { mime_type: mime, data: body.image.slice(comma + 1) } });
    }

    var list = env.MODEL ? [env.MODEL].concat(MODELS) : MODELS;
    var now = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" });
    var system = String(body.system || "").slice(0, 4000) + "\nCurrent date and time in India: " + now + ".";
    var expert = body.expert && EXPERTS[body.expert] ? body.expert : "";
    if (expert) {
      system += "\n\nEXPERT MODE: For this answer you are " + EXPERTS[expert] + ". Give an expert-level, accurate, complete and well-structured answer: start with the direct answer, then explain the reasons step by step, give practical examples and clear next steps. Use headings and bullet points. Be precise with facts, numbers, laws and formulas; if something is uncertain or depends on details, say so clearly and ask for the missing details. Never invent facts. For health, legal or money questions, give real useful guidance but remind briefly to confirm with a qualified professional for personal decisions.";
      list = ["gemini-pro-latest"].concat(list);
    }

    // Live question? Look it up on the web first
    var sources = [];
    if (!body.image && question.length < 1500 && (LIVE.test(question) || expert)) {
      var qr = await generate(list, {
        contents: [{ role: "user", parts: [{ text: "Today is " + now + ". Write one short English web search query (max 8 words) to find the latest answer to this question. Output only the query.\n\nQuestion: " + question }] }],
        generationConfig: { temperature: 0, maxOutputTokens: 40 }
      }, env.GEMINI_KEY);
      var query = (qr.text || question).replace(/["\n]/g, " ").slice(0, 120);
      var found = await Promise.all([tavily(query, env.TAVILY_KEY), bingWeb(query), bingNews(query), googleNews(query), duck(query)]);
      var results = found[0].slice(0, 7).concat(found[1].slice(0, 3), found[2].slice(0, 3), found[3].slice(0, 3), found[4].slice(0, 3));
      if (results.length) {
        var ctx = "";
        for (var k = 0; k < results.length; k++) {
          ctx += (k + 1) + ". " + results[k].title + (results[k].date ? " (" + results[k].date + ")" : "") + (results[k].text ? " - " + results[k].text : "") + "\n";
          if (sources.length < 4 && results[k].url) sources.push({ title: results[k].title.slice(0, 60), url: results[k].url });
        }
        system += "\n\nWEB SEARCH RESULTS fetched just now for \"" + query + "\":\n" + ctx +
          "\nAnswer using these results. Give the latest facts and say what time/date they are from. If the results do not contain the exact answer (for example the live score), say what they do show and that the exact live figure was not found. Never invent scores or numbers.";
      } else {
        system += "\nThe web search returned nothing just now. Never say you are searching. If the user wants live information, say it could not be fetched right now and to try again later.";
      }
    } else {
      system += "\nNever say you are searching the internet.";
    }

    var res = await generate(list, {
      contents: contents,
      systemInstruction: { parts: [{ text: system }] },
      generationConfig: { temperature: expert ? 0.3 : 0.7, maxOutputTokens: expert ? 8192 : 4096 }
    }, env.GEMINI_KEY);
    // Expert mode: a second expert checks the answer and fixes mistakes
    if (expert && res.text) {
      var rv = await generate(list, {
        contents: [{ role: "user", parts: [{ text: "Question from the user:\n" + question.slice(0, 6000) + "\n\nDraft answer:\n" + res.text +
          "\n\nYou are " + EXPERTS[expert] + ". Carefully check the draft for factual mistakes, wrong numbers, missing important points, unclear steps or unsafe advice. Then write the FINAL improved answer only (no comments about the review), in the same language as the user's question, well structured with headings and bullet points." }] }],
        systemInstruction: { parts: [{ text: system }] },
        generationConfig: { temperature: 0.2, maxOutputTokens: 8192 }
      }, env.GEMINI_KEY);
      if (rv.text && rv.text.length > res.text.length * 0.5) res = { text: rv.text, model: rv.model + " ✓" };
    }
    if (res.text) return reply({ text: res.text, model: res.model, sources: sources, expert: expert });
    return reply({ error: res.error }, 503);
  }


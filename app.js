
const languages = ["Norwegian Bokmål", "Norwegian Nynorsk", "English", "Spanish"];
const substyleOptions = ["Upbeat","Cinematic","Ballad","Heavy","Groovy","Hybrid","Gospel vibe","Dance-Pop","Summer","Irish folk","Melodic","Speed"];
const tags = ["<Intro>","<Verse 1>","<Verse 2>","<Verse 3>","<Pre-Chorus>","<Chorus>","<Bridge>","<Break>","<Breakdown>","<Solo>","<Outro>"];

const presets = [
  {
    id: "symphonic_ballad",
    name: "Symphonic metal ballade",
    data: {
      genre: "Symphonic Metal",
      substyles: ["Ballad", "Cinematic"],
      tempo: "70–85 BPM (slow)",
      language: "Norwegian Bokmål",
      mood: "Emotional, uplifting, spiritual",
      vocals: "Female lead (silky), optional male harmony",
      vocalTech: ["Clean","Power in chorus"],
      instruments: "",
      structure: ["<Verse 1>","<Verse 2>","<Pre-Chorus>","<Chorus>","<Bridge>","<Chorus>","<Outro>"],
      length: "4–5 min",
      notes: "",
      pronunciationHint: true,
      lyrics: "<Verse 1>\n\n\n<Chorus>\n\n\n<Verse 2>\n\n\n<Chorus>\n\n\n<Outro>"
    }
  },
  {
    id: "reggae_rock",
    name: "Reggae rock (happy)",
    data: {
      genre: "Reggae Rock",
      substyles: ["Upbeat","Summer"],
      tempo: "95–110 BPM (groove)",
      language: "Norwegian Bokmål",
      mood: "Happy, relaxed, positive",
      vocals: "Female lead + male ad-libs",
      vocalTech: ["Clean","Light rasp"],
      instruments: "Warm bass, skank guitar, light drums, optional pads",
      structure: ["<Intro>","<Verse 1>","<Chorus>","<Verse 2>","<Chorus>","<Break>","<Chorus>","<Outro>"],
      length: "4–5 min",
      notes: "",
      pronunciationHint: true,
      lyrics: "<Verse 1>\n\n\n<Chorus>\n\n\n<Verse 2>\n\n\n<Chorus>\n\n\n<Outro>"
    }
  },
  {
    id: "doom_reggae_rap",
    name: "Doom x Reggae x Rap",
    data: {
      genre: "Doom Metal + Reggae + Rap",
      substyles: ["Heavy","Groovy","Hybrid"],
      tempo: "80–95 BPM (half-time heaviness)",
      language: "English",
      mood: "Powerful, gritty, defiant",
      vocals: "Male clean + rap verses, optional growls",
      vocalTech: ["Clean","Spoken/Rap","Optional growl"],
      instruments: "Thick guitars, syncopated skank, 808 layers",
      structure: ["<Intro>","<Verse 1>","<Chorus>","<Verse 2>","<Chorus>","<Bridge>","<Chorus>","<Outro>"],
      length: "4–6 min",
      notes: "",
      pronunciationHint: false,
      lyrics: "<Intro>\n\n\n<Verse 1>\n\n\n<Chorus>\n\n\n<Verse 2>\n\n\n<Chorus>\n\n\n<Outro>"
    }
  },
  {
    id: "eurodance_gospel",
    name: "Eurodance 90s (positiv)",
    data: {
      genre: "Eurodance (90s inspired)",
      substyles: ["Dance-Pop","Gospel vibe"],
      tempo: "122–130 BPM (dance)",
      language: "English",
      mood: "Upbeat, joyful, anthemic",
      vocals: "Male rap + female chorus",
      vocalTech: ["Clean","Rap"],
      instruments: "Big hook, sidechain pads",
      structure: ["<Intro>","<Verse 1>","<Pre-Chorus>","<Chorus>","<Verse 2>","<Chorus>","<Breakdown>","<Chorus>"],
      length: "4–5 min",
      notes: "",
      pronunciationHint: false,
      lyrics: "<Intro>\n\n\n<Verse 1>\n\n\n<Chorus>\n\n\n<Verse 2>\n\n\n<Chorus>\n\n\n<Outro>"
    }
  },
  {
    id: "blues_soul_gospel",
    name: "Blues–soul gospel (rasp)",
    data: {
      genre: "Blues Rock + Soul",
      substyles: ["Gospel","Upbeat"],
      tempo: "80–100 BPM",
      language: "Norwegian Bokmål",
      mood: "Hopeful, gritty, heartfelt",
      vocals: "Male lead with rasp + female harmonies",
      vocalTech: ["Clean","Rasp in chorus"],
      instruments: "Organ, call-and-response",
      structure: ["<Verse 1>","<Verse 2>","<Chorus>","<Verse 3>","<Chorus>","<Outro>"],
      length: "4–5 min",
      notes: "",
      pronunciationHint: true,
      lyrics: "<Verse 1>\n\n\n<Chorus>\n\n\n<Verse 2>\n\n\n<Chorus>\n\n\n<Outro>"
    }
  }
];

const defaultState = {
  genre: "Reggae Rock",
  substyles: ["Upbeat"],
  tempo: "95–110 BPM (groove)",
  language: "Norwegian Bokmål",
  mood: "Happy, positive, relaxed",
  vocals: "Male lead or female lead",
  vocalTech: ["Clean"],
  instruments: "Warm bass, skank guitar, light drums, optional pads",
  structure: ["<Intro>","<Verse 1>","<Chorus>","<Verse 2>","<Chorus>","<Outro>"],
  length: "4–5 min",
  notes: "",
  pronunciationHint: true,
  lyrics: "<Verse 1>\n\n\n<Chorus>\n\n\n<Verse 2>\n\n\n<Chorus>\n\n\n<Outro>"
};

function sanitize(value){
  return value.replace(/[#*]/g,"").replace(/\s+$/,"").replace(/\n{3,}/g,"\n\n");
}

function buildPrompt(state){
  const lines = [];
  lines.push(`Genre: ${state.genre}${state.substyles?.length ? ", " + state.substyles.join(", ") : ""}`);
  if (state.language) lines.push(`Language: ${state.language}`);
  if (state.vocals) lines.push(`Vocals: ${state.vocals}`);
  if (state.vocalTech?.length) lines.push(`Vocal technique: ${state.vocalTech.join(", ")}`);
  if (state.instruments) lines.push(`Instruments: ${state.instruments}`);
  if (state.tempo) lines.push(`Tempo: ${state.tempo}`);
  if (state.mood) lines.push(`Mood: ${state.mood}`);
  if (state.length) lines.push(`Length: ${state.length}`);
  if (state.structure?.length) lines.push(`Structure: ${state.structure.join(" ")}`);
  if (state.pronunciationHint && String(state.language).toLowerCase().includes("norwegian")){
    lines.push("Pronunciation: Ensure correct Norwegian pronunciation (clear R, natural prosody).");
  }
  lines.push("Rules: No artist or band names. No special characters like # or *.");
  if (state.notes) lines.push(`Notes: ${state.notes}`);
  return sanitize(lines.join("\n"));
}

const storeKey = "suno_tool_state_pwa_v1";
let state = JSON.parse(localStorage.getItem(storeKey) || "null") || JSON.parse(JSON.stringify(defaultState));

function save(){ localStorage.setItem(storeKey, JSON.stringify(state)); }

function $(id){ return document.getElementById(id); }

function renderBasics(){
  $("genre").value = state.genre;
  $("tempo").value = state.tempo;
  $("length").value = state.length;
  $("vocals").value = state.vocals;
  $("instruments").value = state.instruments || "";
  $("mood").value = state.mood;
  $("pronunciationHint").checked = !!state.pronunciationHint;

  const langSel = $("language");
  langSel.innerHTML = "";
  ["Norwegian Bokmål", "Norwegian Nynorsk", "English", "Spanish"].forEach(l=>{
    const opt = document.createElement("option");
    opt.value = l; opt.textContent = l;
    langSel.appendChild(opt);
  });
  langSel.value = state.language;

  const subs = $("substyles");
  subs.innerHTML = "";
  ["Upbeat","Cinematic","Ballad","Heavy","Groovy","Hybrid","Gospel vibe","Dance-Pop","Summer","Irish folk","Melodic","Speed"].forEach(opt => {
    const chip = document.createElement("button");
    chip.className = "chip" + (state.substyles.includes(opt) ? " active" : "");
    chip.textContent = opt;
    chip.onclick = () => {
      const idx = state.substyles.indexOf(opt);
      if (idx>=0) state.substyles.splice(idx,1); else state.substyles.push(opt);
      save(); renderBasics(); renderOutputs();
    };
    subs.appendChild(chip);
  });

  const tagWrap = $("tags");
  tagWrap.innerHTML = "";
  ["<Intro>","<Verse 1>","<Verse 2>","<Verse 3>","<Pre-Chorus>","<Chorus>","<Bridge>","<Break>","<Breakdown>","<Solo>","<Outro>"].forEach(t=>{
    const btn = document.createElement("button");
    btn.className = "tag";
    btn.textContent = t;
    btn.onclick = ()=>{
      const add = state.lyrics.endsWith("\n") ? t+"\n" : "\n"+t+"\n";
      state.lyrics += add;
      save(); renderOutputs();
      $("lyrics").value = state.lyrics;
    };
    tagWrap.appendChild(btn);
  });

  const lyr = $("lyrics");
  lyr.value = state.lyrics;
  lyr.oninput = (e)=>{ state.lyrics = e.target.value; save(); renderOutputs(); };
  $("notes").value = state.notes || "";
  $("notes").oninput = (e)=>{ state.notes = e.target.value; save(); renderOutputs(); };

  $("genre").oninput = (e)=>{ state.genre = e.target.value; save(); renderOutputs(); };
  $("tempo").oninput = (e)=>{ state.tempo = e.target.value; save(); renderOutputs(); };
  $("language").onchange = (e)=>{ state.language = e.target.value; save(); renderOutputs(); };
  $("length").oninput = (e)=>{ state.length = e.target.value; save(); renderOutputs(); };
  $("vocals").oninput = (e)=>{ state.vocals = e.target.value; save(); renderOutputs(); };
  $("instruments").oninput = (e)=>{ state.instruments = e.target.value; save(); renderOutputs(); };
  $("mood").oninput = (e)=>{ state.mood = e.target.value; save(); renderOutputs(); };

  $("resetBtn").onclick = ()=>{ state = JSON.parse(JSON.stringify(defaultState)); save(); renderBasics(); renderOutputs(); };
}

function renderPresets(){
  const wrap = $("presets");
  wrap.innerHTML = "";
  presets.forEach(p => {
    const div = document.createElement("div");
    div.className = "preset";
    div.onclick = ()=>{ state = JSON.parse(JSON.stringify(p.data)); save(); renderBasics(); renderOutputs(); };
    const name = document.createElement("div");
    name.className = "name"; name.textContent = p.name;
    const genre = document.createElement("div");
    genre.className = "genre"; genre.textContent = p.data.genre;
    div.appendChild(name); div.appendChild(genre);
    wrap.appendChild(div);
  });
}

function copyText(text){
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  } else {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    return Promise.resolve();
  }
}

function renderOutputs(){
  const prompt = buildPrompt(state);
  $("promptOut").textContent = prompt;
  $("lyricsOut").textContent = sanitize(state.lyrics);

  $("copyLyricsBtn").onclick = ()=> copyText(sanitize(state.lyrics));
  $("copyPromptBtn").onclick = ()=> copyText(prompt);
  const both = () => copyText("Lyrics\n\n" + sanitize(state.lyrics) + "\n\nPrompt\n\n" + prompt);
  $("copyBothBtn").onclick = both;
  $("copyBothBtn2").onclick = both;
}

// init
renderBasics();
renderPresets();
renderOutputs();

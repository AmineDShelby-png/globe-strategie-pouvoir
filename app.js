"use strict";
const $ = s => document.querySelector(s);
const FIN = 2024;
const an = n => n < 0 ? `${-n} av. J.-C.` : `${n}`;
const duree = (a, b) => a === b ? an(a) : a < 0 && b < 0 ? `${-a}-${-b} av. J.-C.` : `${an(a)}-${an(b)}`;
const sur = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const cles = Object.keys(EMPIRES);
const sceau = k => `<span class="sceau" style="--c:${EMPIRES[k].c}"><svg viewBox="0 0 24 24" aria-hidden="true">${DESSINS[EMPIRES[k].d]}</svg></span>`;
const min = t => /^[XVI]+e /.test(t) ? t : t[0].toLowerCase() + t.slice(1);
const nu = t => t.replace(/ (عليه السلام|رضي الله عنها|رضي الله عنه)/g, "");
const PERSO = Object.fromEntries(PERSONNAGES.map(p => [p.qui, p]));
const recitsDe = q => LIEUX.flatMap((l, i) => l.recits.map((x, j) => ({ l, i, j, x }))).filter(o => o.x.qui === q);
const visage = p => p.motif ? `<span class="visage motif"><svg viewBox="0 0 24 24" aria-hidden="true">${MOTIFS[p.motif]}</svg></span>` : `<img class="visage" src="${VISAGES[p.img]}" alt="">`;
const mobile = () => innerWidth <= 820;
const sobre = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Règle du temps : les périodes récentes, plus riches, prennent plus de place ---------- */
const REGLE = [[-3400, 0], [-1000, 240], [0, 560], [1000, 1000], [1500, 1360], [1800, 1700], [FIN, 2000]];
function convertir(v, de, vers) {
  let i = 1;
  while (i < REGLE.length - 1 && v > REGLE[i][de]) i++;
  const a = REGLE[i - 1], b = REGLE[i];
  return a[vers] + (v - a[de]) / (b[de] - a[de]) * (b[vers] - a[vers]);
}
const versAnnee = p => Math.round(convertir(p, 1, 0));
const versPosition = a => Math.round(convertir(a, 0, 1));

/* ---------- Données chargées au besoin ---------- */
const attente = {}, epoques = [], histoires = {};
function script(f) {
  return attente[f] ??= new Promise((ok, non) => {
    const s = document.createElement("script");
    s.src = f; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { delete attente[f]; non(new Error(f)); };
    document.head.append(s);
  });
}
window.recevoirEpoque = (i, r) => { epoques[i] = r; };
window.recevoirHistoire = (t, h) => { histoires[t] = h; };
async function etatsEn(a) {
  const i = Math.max(0, TRANCHES.findIndex(t => t[0] <= a && a <= t[1]));
  if (!epoques[i]) await script(`epoques/${i}.js`);
  return epoques[i].filter(r => r[1] <= a && a <= r[2]);
}
async function histoireDe(lng, lat) {
  const x = Math.floor(lng), y = Math.floor(lat);
  // Sur une côte, on regarde aussi les cases voisines
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const t = `${Math.floor((x + dx) / 20)}_${Math.floor((y + dy) / 20)}`;
    if (!CASES.includes(t)) continue;
    if (!histoires[t]) await script(`histoires/${t}.js`);
    const h = histoires[t][`${x + dx}_${y + dy}`];
    if (h) return h;
  }
  return [];
}

/* ---------- Carte ---------- */
const col = f => ({ type: "FeatureCollection", features: f });
const poly = (c, p) => ({ type: "Feature", properties: p, geometry: { type: "MultiPolygon", coordinates: c } });
const point = (c, p) => ({ type: "Feature", properties: p, geometry: { type: "Point", coordinates: c } });
const vide = { type: "geojson", data: col([]) };
const police = ["Noto Sans Bold"];
const halo = { "text-color": "#fff", "text-halo-color": "rgba(0,0,0,.8)", "text-halo-width": 1.400 };
const map = new maplibregl.Map({
  container: "globe", center: [4, 26], zoom: mobile() ? 1.100 : 2.100, minZoom: .6, maxZoom: 13, maxPitch: 75, attributionControl: false,
  locale: { "AttributionControl.ToggleAttribution": "Sources" },
  style: {
    version: 8, projection: { type: "globe" }, glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sky: { "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 5, .8, 8, 0] },
    sources: {
      nasa: { type: "raster", tileSize: 256, maxzoom: 8, tiles: ["https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg"], attribution: "NASA Blue Marble" },
      sentinel: { type: "raster", tileSize: 256, minzoom: 5, maxzoom: 14, tiles: ["https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg"], attribution: '<a href="https://s2maps.eu">Sentinel-2 cloudless</a> par EOX (données Copernicus 2016)' },
      relief: { type: "raster-dem", encoding: "terrarium", tileSize: 256, maxzoom: 12, tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"], attribution: "Relief : Mapzen, AWS" },
      etats: { type: "geojson", data: col([]), generateId: true, attribution: "Frontières anciennes : Cliopatria, Seshat, CC BY 4.0, simplifiées. Pays actuels : Natural Earth" },
      noms: vide, lignes: vide, apogees: vide, lieux: vide, visages: vide
    },
    layers: [
      { id: "fond", type: "background", paint: { "background-color": "#0a1a33" } },
      { id: "nasa", type: "raster", source: "nasa", paint: { "raster-saturation": .15, "raster-brightness-min": .07 } },
      { id: "sentinel", type: "raster", source: "sentinel", minzoom: 5.500, paint: { "raster-brightness-min": .08, "raster-saturation": .1, "raster-opacity": ["interpolate", ["linear"], ["zoom"], 5.500, 0, 7, 1] } },
      { id: "etats", type: "fill", source: "etats", paint: { "fill-color": ["get", "c"], "fill-opacity": ["case", ["boolean", ["feature-state", "survol"], false], ["+", ["get", "o"], .18], ["get", "o"]] } },
      { id: "traits", type: "line", source: "etats", filter: ["==", ["get", "ancien"], true], paint: { "line-color": "#fff3d6", "line-opacity": .85, "line-width": ["interpolate", ["linear"], ["zoom"], 1, .7, 6, 1.800] } },
      { id: "lignes", type: "line", source: "lignes", filter: ["==", ["get", "d"], 0], paint: { "line-color": "#ffe9a8", "line-width": ["interpolate", ["linear"], ["zoom"], 1, .8, 6, 1.900] } },
      { id: "disputes", type: "line", source: "lignes", filter: ["==", ["get", "d"], 1], paint: { "line-color": "#ffe9a8", "line-dasharray": [2, 2], "line-width": ["interpolate", ["linear"], ["zoom"], 1, .8, 6, 1.900] } },
      { id: "apogees", type: "fill", source: "apogees", paint: { "fill-color": ["get", "c"], "fill-opacity": .5 } },
      { id: "apogees-bord", type: "line", source: "apogees", paint: { "line-color": ["get", "c"], "line-width": 2.500 } },
      { id: "noms", type: "symbol", source: "noms", filter: ["any", ["get", "ancien"], ["<=", ["get", "rang"], ["step", ["zoom"], 3, 2.5, 4, 3.5, 5, 4.5, 6, 5.5, 99]]], layout: { "text-field": ["get", "n"], "text-font": police, "text-max-width": 7, "text-padding": 2, "symbol-sort-key": ["get", "rang"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 1, ["get", "t"], 6, ["*", ["get", "t"], 1.500]] }, paint: halo },
      { id: "lieux", type: "circle", source: "lieux", paint: { "circle-radius": ["case", ["get", "choisi"], 8, 5], "circle-color": ["case", ["get", "choisi"], "#fff", "#dcae52"], "circle-stroke-color": ["case", ["get", "choisi"], "#dcae52", "#1a1208"], "circle-stroke-width": ["case", ["get", "choisi"], 4, 1.500] } },
      { id: "lieux-noms", type: "symbol", source: "lieux", minzoom: 2.600, layout: { "text-field": ["get", "n"], "text-font": police, "text-size": 13, "text-anchor": "left", "text-offset": [.8, 0], "text-optional": true }, paint: { ...halo, "text-color": "#ffd98a" } },
      { id: "visages", type: "symbol", source: "visages", layout: { visibility: "none", "icon-image": ["get", "k"], "icon-offset": ["get", "o"], "icon-size": ["interpolate", ["linear"], ["zoom"], 1, .75, 4, 1.1], "icon-padding": 0, "symbol-sort-key": ["get", "rang"] } }
    ]
  }
});
map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");
map.once("load", () => document.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"));
const pret = new Promise(ok => map.on("load", ok));
let panne = 0;
map.on("error", e => {
  if (["nasa", "sentinel"].includes(e.sourceId) && ++panne === 4) dire("Les images satellite ne se chargent pas. Vérifiez votre connexion Internet.");
});
function dire(t) { const a = $("#alerte"); a.textContent = t; a.hidden = false; clearTimeout(dire.t); dire.t = setTimeout(() => a.hidden = true, 6000); }

/* Portraits ronds posés sur le globe */
const charger = src => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; });
async function poserVisages() {
  await pret;
  await Promise.all(PERSONNAGES.map(async p => {
    const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = c.height = 96;
    const i = await charger(p.motif ? `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-10 -10 44 44" fill="none" stroke="#f2eadb" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="-10" y="-10" width="44" height="44" fill="#24523f" stroke="none"/>${MOTIFS[p.motif]}</svg>`)}` : VISAGES[p.img]);
    x.beginPath(); x.arc(48, 48, 44, 0, 7); x.save(); x.clip(); x.drawImage(i, 0, 0, 96, 96); x.restore();
    x.lineWidth = 5; x.strokeStyle = "#dcae52"; x.stroke();
    map.addImage(p.qui, x.getImageData(0, 0, 96, 96), { pixelRatio: 2 });
  }));
  map.getSource("visages").setData(col(LIEUX.flatMap((l, i) => {
    const r = l.recits.map((x, j) => ({ x, j })).filter(o => PERSO[o.x.qui]);
    return r.map(({ x, j }, n) => point([l.lng, l.lat], { i, j, k: x.qui, rang: n, o: [(n - (r.length - 1) / 2) * 50, -34] }));
  })));
}

/* ---------- Temps ---------- */
let annee = FIN, lieu = null, demande = 0;
const superposes = new Set();
const taille = km2 => Math.max(9.500, Math.min(19, 3.500 * Math.log10(Math.max(km2, 100)) - 6.500));
async function allerA(a) {
  annee = Math.max(-3400, Math.min(FIN, a));
  const n = ++demande;
  $("#date").textContent = annee === FIN ? "Aujourd'hui" : an(annee);
  $("#annee").value = versPosition(annee);
  $("#annee").setAttribute("aria-valuetext", an(annee));
  $("#present").classList.toggle("la", annee === FIN);
  let f, noms;
  if (annee === FIN) {
    f = PAYS.map((p, i) => poly(p[4], { i, c: "#ffffff", o: 0, ancien: false }));
    noms = PAYS.map((p, i) => point(p[2], { n: p[0], ancien: false, rang: p[3], t: Math.max(10, 14 - p[3]) }));
  } else {
    let r;
    try { r = await etatsEn(annee); } catch { dire("Cette période n'a pas pu être chargée."); return; }
    await pret;
    if (n !== demande) return;
    f = r.map(x => poly(x[5], { i: x[0], c: ETATS[x[0]][2], o: .42, km2: x[3], ancien: true }));
    noms = r.map(x => point(x[4], { n: ETATS[x[0]][0], ancien: true, rang: -x[3], t: taille(x[3]) }));
  }
  await pret;
  if (n !== demande) return;
  map.getSource("etats").setData(col(f));
  map.getSource("noms").setData(col(noms));
  for (const c of ["lignes", "disputes"]) map.setLayoutProperty(c, "visibility", annee === FIN ? "visible" : "none");
  document.querySelectorAll(".frise button").forEach(b => { +b.dataset.a <= annee && annee <= +b.dataset.b ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); });
}
let film = null;
function jouer(oui) {
  clearInterval(film); film = null;
  $("#jouer").innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${oui ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"}"/></svg>`;
  $("#jouer").setAttribute("aria-label", oui ? "Mettre en pause" : "Lancer le film de l'Histoire");
  if (!oui) return;
  if (annee >= FIN) allerA(-600);
  film = setInterval(() => { const p = versPosition(annee) + 6; if (p >= 2000) { allerA(FIN); jouer(false); } else allerA(versAnnee(p)); }, 260);
}

/* ---------- Dessin des lieux et des superpositions ---------- */
async function dessiner() {
  await pret;
  map.getSource("lieux").setData(col(LIEUX.map((l, i) => point([l.lng, l.lat], { i, n: l.nom, choisi: l === lieu }))));
  const ordre = [...superposes].sort((a, b) => FRONTIERES[b].km2 - FRONTIERES[a].km2);
  map.getSource("apogees").setData(col(ordre.map(k => poly(FRONTIERES[k].geo.coordinates, { c: EMPIRES[k].c }))));
}
function viser(lng, lat, zoom) {
  const m = mobile();
  map.flyTo({ center: [lng, lat], zoom: m ? zoom - .8 : zoom, duration: sobre ? 0 : 2200, essential: false,
    padding: m ? { top: 120, bottom: innerHeight * .5, left: 0, right: 0 } : { left: 290, right: $("#panneau").hidden ? 0 : 390, top: 0, bottom: 74 } });
}
const zoomPour = km2 => Math.max(1.700, Math.min(6, 9.300 - 1.050 * Math.log10(Math.max(km2, 1000))));

/* ---------- Panneau ---------- */
let page = 0;
function ouvrir(html) {
  const p = $("#panneau");
  p.innerHTML = `<button class="fermer" aria-label="Fermer">×</button>` + html.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
  p.hidden = false; p.scrollTop = 0;
  return ++page;
}
function fermer() { $("#panneau").hidden = true; lieu = null; page++; dessiner(); }
const versLivre = () => !LIEN_LIVRE ? "" : `<a class="livre" href="${LIEN_LIVRE}" target="_blank" rel="noopener">Lire la suite dans le livre</a>`;

$("#panneau").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.className === "fermer") return fermer();
  if (b.dataset.lieu) return ouvrirLieu(LIEUX[+b.dataset.lieu], +b.dataset.recit);
  if (b.dataset.a) { jouer(false); const a = +b.dataset.a, f = +b.dataset.b; ouvrirEtat(+b.dataset.etat, Math.round((a + f) / 2), JSON.parse(b.dataset.pt)); }
  if (b.dataset.apogee) { const k = b.dataset.apogee; jouer(false); allerA(FRONTIERES[k].carteDe); viser(EMPIRES[k].ctr[1], EMPIRES[k].ctr[0], zoomPour(FRONTIERES[k].km2)); }
};

function ouvrirLieu(l, i = 0) {
  jouer(false);
  const r = l.recits[i], q = PERSO[r.qui], autres = q ? recitsDe(r.qui).filter(o => o.x !== r) : []; lieu = l;
  const n = ouvrir(`<h2>${l.nom}</h2>
    ${l.recits.length > 1 ? `<div class="onglets">${l.recits.map((x, j) => `<button data-lieu="${LIEUX.indexOf(l)}" data-recit="${j}" aria-pressed="${j === i}">${x.qui}</button>`).join("")}</div>` : ""}
    ${q?.img ? `<figure><img src="portraits/${q.img}.jpg" alt="${sur(r.qui)}"><figcaption>${q.vu}<small>${q.par}</small></figcaption></figure>` : ""}
    <div class="tete">${q?.motif ? visage(q) : ""}<div><p class="qui">${r.qui}</p>${q ? `<p class="quand">Sa vie : ${min(q.vie)}</p>` : ""}</div></div>
    <p class="quand evenement">Ce récit : ${min(r.quand)}</p>
    <h3>${r.titre}</h3><p>${r.texte}</p>
    <p class="lecon">${r.lecon}<small>Principe ${String(r.p).padStart(2, "0")}, ${r.ref}</small></p>
    <p class="quand">La carte montre le monde en ${an(r.an).replace(/\.$/, "")}.</p>${versLivre()}
    ${autres.length ? `<h3>Suivre ce personnage</h3><div class="liens">${autres.map(o => `<button data-lieu="${o.i}" data-recit="${o.j}"><span><b>${o.x.titre}</b><small>${o.l.nom}, ${an(o.x.an)}</small></span></button>`).join("")}</div>` : ""}
    ${q?.w ? `<div class="wiki" id="wiki" data-texte></div>` : ""}<div id="frise"></div>`);
  if (q?.w) wikipedia(q.w, n);
  allerA(r.an); dessiner(); viser(l.lng, l.lat, 4.300);
  frise(l.lng, l.lat, page);
}

async function frise(lng, lat, n) {
  let h; try { h = await histoireDe(lng, lat); } catch { return; }
  if (n !== page || !h.length || !$("#frise")) return;
  $("#frise").innerHTML = `<h3>Ici, à travers le temps</h3><div class="frise">${h.map(([e, a, b]) => `<button style="--c:${ETATS[e][2]}" data-etat="${e}" data-a="${a}" data-b="${b}" data-pt="[${lng},${lat}]"${a <= annee && annee <= b ? ' aria-current="true"' : ""}><span>${duree(a, b)}</span>${sur(ETATS[e][0])}</button>`).join("")}</div>`;
}

async function wikipedia(titre, n) {
  if (!titre) return;
  try {
    const r = await fetch(`https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titre.replace(/ /g, "_"))}`);
    if (!r.ok) return;
    const w = await r.json(), z = $("#wiki");
    if (n !== page || !z || !w.extract) return;
    const img = !("texte" in z.dataset) && w.thumbnail?.source?.startsWith("https://upload.wikimedia.org/") ? `<img src="${sur(w.thumbnail.source)}" alt="">` : "";
    z.innerHTML = `${img}<p>${sur(w.extract)}</p><small>Extrait de <a href="https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, "_"))}" target="_blank" rel="noopener">Wikipédia</a>, CC BY-SA</small>`;
  } catch { /* sans connexion, la fiche reste utile sans l'extrait */ }
}

function ouvrirPays(i, lng, lat) {
  const p = PAYS[i]; lieu = null; dessiner();
  const n = ouvrir(`<h2>${sur(p[0])}</h2><p class="quand">Aujourd'hui</p><div class="wiki" id="wiki"></div><div id="frise"></div>`);
  wikipedia(p[1], n); frise(lng, lat, n);
}

async function ouvrirEtat(e, a, pt, bouger) {
  lieu = null; dessiner();
  if (a !== annee) await allerA(a);
  const E = ETATS[e], k = E[3], r = (await etatsEn(annee)).find(x => x[0] === e);
  const [lng, lat] = pt ?? r?.[4] ?? [0, 20];
  const recits = k ? LIEUX.flatMap((l, i) => l.recits.map((x, j) => ({ l, i, j, x }))).filter(o => o.x.empires.includes(k)) : [];
  const km2 = r && (r[3] < 1e5 ? Math.max(1, Math.round(r[3] / 1e3)) * 1e3 : Math.round(r[3] / 1e4) * 1e4);
  const n = ouvrir(`<h2>${sur(E[0])}</h2>
    <p class="quand">Sur la carte de ${duree(E[4], E[5])}</p>
    ${km2 ? `<p class="quand">En ${an(annee)} : environ ${km2.toLocaleString("fr-FR")} km²</p>` : ""}
    ${k ? `<p class="texte">${EMPIRES[k].texte}</p><div class="liens"><button data-apogee="${k}">${sceau(k)}<span><b>Voir sa plus grande étendue</b><small>${an(FRONTIERES[k].carteDe)}</small></span></button></div>` : ""}
    ${recits.length ? `<h3>Dans le livre</h3><div class="liens">${recits.map(o => `<button data-lieu="${o.i}" data-recit="${o.j}"><span><b>${o.x.titre}</b><small>${o.x.qui}, ${o.l.nom}</small></span></button>`).join("")}</div>${versLivre()}` : ""}
    <div class="wiki" id="wiki"></div><div id="frise"></div>`);
  if (bouger && r) viser(lng, lat, zoomPour(r[3]));
  wikipedia(E[1], n); frise(lng, lat, n);
}

/* ---------- Gestes sur la carte ---------- */
let survole = null;
const eteindre = () => { if (survole !== null) map.setFeatureState({ source: "etats", id: survole }, { survol: false }); survole = null; };
map.on("mousemove", e => {
  if (!map.getLayer("lieux")) return;
  const f = map.queryRenderedFeatures(e.point, { layers: ["visages", "lieux", "etats"] })[0];
  map.getCanvas().style.cursor = f ? "pointer" : "";
  const id = f?.layer.id === "etats" ? f.id : null;
  if (id === survole) return;
  eteindre();
  if (id !== null && id !== undefined) { survole = id; map.setFeatureState({ source: "etats", id }, { survol: true }); }
});
map.on("click", e => {
  const { x, y } = e.point, v = vue === "personnages" && map.queryRenderedFeatures(e.point, { layers: ["visages"] })[0];
  if (v) return ouvrirLieu(LIEUX[v.properties.i], v.properties.j);
  const l = map.queryRenderedFeatures([[x - 9, y - 9], [x + 9, y + 9]], { layers: ["lieux"] })[0];
  if (l) return ouvrirLieu(LIEUX[l.properties.i]);
  jouer(false);
  const f = map.queryRenderedFeatures(e.point, { layers: ["etats"] }), { lng, lat } = e.lngLat.wrap();
  if (!f.length) return toucherVide(lng, lat);
  // Le plus petit État est dessiné par-dessus les autres : c'est lui qu'on ouvre
  const p = f.map(q => q.properties).sort((a, b) => (a.km2 ?? 0) - (b.km2 ?? 0))[0];
  annee === FIN ? ouvrirPays(p.i, lng, lat) : ouvrirEtat(p.i, annee, [lng, lat]);
});
async function toucherVide(lng, lat) {
  const h = await histoireDe(lng, lat).catch(() => []);
  if (!h.length) return fermer();
  lieu = null; dessiner();
  frise(lng, lat, ouvrir(`<h2>Aucun État connu ici</h2><p class="quand">En ${an(annee)}</p><p class="texte">Notre base ne trace pas de frontière à cet endroit pour cette date. Des peuples y vivaient sans doute.</p><div id="frise"></div>`));
}

/* ---------- Colonne de gauche ---------- */
let vue = "recits";
function lister() {
  $("#aide").textContent = vue === "personnages" ? "Touchez un visage, ici ou sur le globe. Par respect, les prophètes, leurs familles et les Compagnons ont un simple motif." : vue === "recits" ? "Touchez un récit, un pays ou n'importe quel point du globe." : "Comparez les empires à leur plus grande étendue, même s'ils ont vécu à des siècles d'écart.";
  $("#liste").innerHTML = vue === "personnages"
    ? PERSONNAGES.map((p, i) => `<li><button data-p="${i}">${visage(p)}<span>${nu(p.qui)}<small>${p.vie}</small></span></button></li>`).join("")
    : vue === "recits"
    ? LIEUX.map((l, i) => `<li><button data-i="${i}"><span>${l.nom}<small>${l.recits.map(r => nu(r.qui)).join(", ")}</small></span></button></li>`).join("")
    : cles.map(k => `<li><button data-k="${k}" aria-pressed="${superposes.has(k)}">${sceau(k)}<span>${EMPIRES[k].nom}<small>${duree(EMPIRES[k].de, EMPIRES[k].a)}</small></span></button></li>`).join("");
}
$("#liste").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.i) return ouvrirLieu(LIEUX[+b.dataset.i]);
  if (b.dataset.p) { const o = recitsDe(PERSONNAGES[+b.dataset.p].qui)[0]; return ouvrirLieu(o.l, o.j); }
  const k = b.dataset.k; superposes.has(k) ? superposes.delete(k) : superposes.add(k);
  b.setAttribute("aria-pressed", superposes.has(k)); dessiner();
  if (superposes.has(k)) viser(EMPIRES[k].ctr[1], EMPIRES[k].ctr[0], zoomPour(FRONTIERES[k].km2) - .4);
};
document.querySelectorAll(".choix button").forEach(b => b.onclick = () => {
  vue = b.dataset.vue; document.querySelectorAll(".choix button").forEach(x => x.setAttribute("aria-pressed", x === b)); lister(); $("#liste").scrollTo(0, 0);
  pret.then(() => map.setLayoutProperty("visages", "visibility", vue === "personnages" ? "visible" : "none"));
});

const plat = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const INDEX = [
  ...LIEUX.flatMap((l, i) => l.recits.map((r, j) => ({ n: r.qui, d: `${l.nom}, récit du livre`, go: () => ouvrirLieu(l, j) }))),
  ...PAYS.map((p, i) => ({ n: p[0], d: "Aujourd'hui", go: async () => { jouer(false); await allerA(FIN); ouvrirPays(i, ...p[2]); viser(...p[2], 3.800); } })),
  ...ETATS.map((s, i) => ({ n: s[0], d: duree(s[4], s[5]), go: () => { jouer(false); const k = s[3]; ouvrirEtat(i, k && FRONTIERES[k].carteDe >= s[4] && FRONTIERES[k].carteDe <= s[5] ? FRONTIERES[k].carteDe : Math.round((s[4] + s[5]) / 2), null, true); } }))
].map(o => ({ ...o, p: plat(o.n) }));
let trouves = [];
$("#cherche").oninput = e => {
  const q = plat(e.target.value.trim()), z = $("#resultats");
  z.hidden = q.length < 2; if (z.hidden) return;
  trouves = INDEX.filter(o => o.p.includes(q)).sort((a, b) => b.p.startsWith(q) - a.p.startsWith(q)).slice(0, 12);
  z.innerHTML = trouves.length ? trouves.map((o, i) => `<li><button data-i="${i}"><span>${sur(o.n)}<small>${o.d}</small></span></button></li>`).join("") : `<li><button disabled>Rien à ce nom</button></li>`;
};
const choisir = o => { if (!o) return; $("#resultats").hidden = true; $("#cherche").value = ""; o.go(); };
$("#cherche").onkeydown = e => { if (e.key === "Enter") choisir(trouves[0]); };
$("#resultats").onclick = e => choisir(trouves[+e.target.closest("button")?.dataset.i]);
addEventListener("click", e => { if (!e.target.closest(".recherche")) $("#resultats").hidden = true; });

/* ---------- Barre du temps ---------- */
$("#graduations").innerHTML = (mobile() ? [-1000, 0, 1000, 1500, 1800] : [-3000, -1000, -500, 0, 500, 1000, 1250, 1500, 1700, 1800, 1900]).map(a => `<span style="left:${versPosition(a) / 20}%">${a < 0 ? `${-a} av.` : a}</span>`).join("");
$("#annee").oninput = e => { jouer(false); allerA(versAnnee(+e.target.value)); };
$("#avant").onclick = () => { jouer(false); allerA(CHANGEMENTS.findLast(a => a < annee) ?? -3400); };
$("#apres").onclick = () => { jouer(false); allerA(CHANGEMENTS.find(a => a > annee) ?? FIN); };
$("#present").onclick = () => { jouer(false); allerA(FIN); };
$("#jouer").onclick = () => jouer(!film);
$("#relief").onclick = async e => {
  const oui = e.currentTarget.getAttribute("aria-pressed") !== "true";
  e.currentTarget.setAttribute("aria-pressed", oui);
  await pret;
  map.setTerrain(oui ? { source: "relief", exaggeration: 1.600 } : null);
  map.easeTo({ pitch: oui ? 60 : 0, zoom: oui ? Math.max(map.getZoom(), 7) : map.getZoom(), duration: sobre ? 0 : 1500 });
};
addEventListener("keydown", e => { if (e.key === "Escape" && !$("#panneau").hidden) fermer(); });

if (!mobile()) map.setPadding({ left: 290, bottom: 74 });
pret.then(() => map.getSource("lignes").setData(col(LIGNES.map((c, d) => ({ type: "Feature", properties: { d }, geometry: { type: "MultiLineString", coordinates: c } })))));
lister(); allerA(FIN); dessiner(); poserVisages();
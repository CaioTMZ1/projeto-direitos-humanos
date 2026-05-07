// ============================================
// MAPA-MÚNDI D3.js — Direitos Humanos
// GeoJSON Natural Earth · Projeção NaturalEarth1
// Zoom · Pan · Tooltip · Coropleth
// ============================================

const MAPA_DADOS = {
  'NOR': ['Noruega',        98, 'Liberdade de imprensa #1 mundial'],
  'SWE': ['Suécia',         96, 'Forte proteção a minorias'],
  'FIN': ['Finlândia',      95, 'Melhor sistema educacional global'],
  'DNK': ['Dinamarca',      95, 'Alta transparência governamental'],
  'ISL': ['Islândia',       94, 'Pioneira em igualdade de gênero'],
  'NLD': ['Países Baixos',  93, 'Marco em direitos civis desde 1789'],
  'DEU': ['Alemanha',       91, 'Lei Fundamental protege 19 direitos'],
  'CHE': ['Suíça',          91, 'Neutralidade e direitos consolidados'],
  'AUT': ['Áustria',        90, 'Forte sistema de proteção social'],
  'BEL': ['Bélgica',        89, 'Sede da Corte Europeia de DH'],
  'AUS': ['Austrália',      89, 'Forte democracia com desafios indígenas'],
  'NZL': ['Nova Zelândia',  92, 'Primeira nação a dar voto às mulheres'],
  'CAN': ['Canadá',         88, 'Carta de Direitos de 1982'],
  'IRL': ['Irlanda',        88, 'Constituição robusta de direitos'],
  'PRT': ['Portugal',       87, 'Constituição de 1976 pós-ditadura'],
  'ESP': ['Espanha',        85, 'Democracia consolidada desde 1978'],
  'FRA': ['França',         84, 'Berço da Declaração de 1789'],
  'GBR': ['Reino Unido',    84, 'Magna Carta de 1215'],
  'ITA': ['Itália',         83, 'Constituição republicana de 1948'],
  'USA': ['Estados Unidos', 82, 'Bill of Rights, mas desigualdades persistem'],
  'JPN': ['Japão',          79, 'Constituição pacifista pós-1945'],
  'KOR': ['Coreia do Sul',  77, 'Democracia jovem com avanços rápidos'],
  'TWN': ['Taiwan',         76, 'Referência democrática na Ásia'],
  'GRC': ['Grécia',         75, 'Berço da democracia, desafios recentes'],
  'CZE': ['Rep. Tcheca',    82, 'Democracia consolidada na Europa Central'],
  'SVK': ['Eslováquia',     73, 'Democracia com tensões políticas'],
  'POL': ['Polônia',        68, 'Retrocessos judiciais desde 2015'],
  'ROU': ['Romênia',        67, 'Avanços após adesão à UE em 2007'],
  'BGR': ['Bulgária',       62, 'Desafios em Estado de Direito'],
  'SRB': ['Sérvia',         48, 'Retrocesso democrático recente'],
  'HUN': ['Hungria',        55, 'Erosão democrática documentada'],
  'CHL': ['Chile',          72, 'Reconstrução pós-ditadura'],
  'URY': ['Uruguai',        82, 'Melhor índice de DH na América Latina'],
  'ARG': ['Argentina',      70, 'Avanços em gênero e memória'],
  'BRA': ['Brasil',         66, 'Constituição Cidadã de 1988'],
  'COL': ['Colômbia',       58, 'Paz em construção pós-conflito'],
  'MEX': ['México',         55, 'Violência e impunidade persistentes'],
  'PER': ['Peru',           56, 'Instabilidade política afeta direitos'],
  'BOL': ['Bolívia',        53, 'Progressos e retrocessos alternados'],
  'VEN': ['Venezuela',      21, 'Crise humanitária severa'],
  'CUB': ['Cuba',           24, 'Restrições severas a liberdades'],
  'ZAF': ['África do Sul',  64, 'Constituição modelo, desigualdade alta'],
  'GHA': ['Gana',           62, 'Uma das democracias mais estáveis da África'],
  'TUN': ['Tunísia',        54, 'Transição democrática frágil'],
  'MAR': ['Marrocos',       42, 'Reformas parciais desde 2011'],
  'EGY': ['Egito',          28, 'Restrições severas pós-2013'],
  'NGA': ['Nigéria',        43, 'Corrupção e violência étnica'],
  'ETH': ['Etiópia',        32, 'Conflito interno e violações graves'],
  'KEN': ['Quênia',         51, 'Democracia com desafios eleitorais'],
  'TZA': ['Tanzânia',       44, 'Espaço cívico restrito'],
  'SEN': ['Senegal',        60, 'Uma das democracias mais estáveis da África Ocidental'],
  'CMR': ['Camarões',       33, 'Conflito armado e repressão civil'],
  'SDN': ['Sudão',          20, 'Golpe militar de 2021'],
  'LBY': ['Líbia',          25, 'Guerra civil e fragmentação'],
  'SYR': ['Síria',          10, 'Conflito devastador desde 2011'],
  'IND': ['Índia',          56, 'Maior democracia do mundo, tensões religiosas'],
  'PAK': ['Paquistão',      34, 'Instabilidade e perseguição a minorias'],
  'BGD': ['Bangladesh',     38, 'Espaço cívico em declínio'],
  'IDN': ['Indonésia',      59, 'Democracia em desenvolvimento'],
  'THA': ['Tailândia',      41, 'Regimes militares recorrentes'],
  'MMR': ['Mianmar',        18, 'Golpe militar de 2021, crise grave'],
  'KHM': ['Camboja',        23, 'Autoritarismo consolidado'],
  'VNM': ['Vietnã',         20, 'Partido único, sem oposição'],
  'CHN': ['China',          15, 'Vigilância massiva e repressão'],
  'RUS': ['Rússia',         19, 'Guerra e repressão da sociedade civil'],
  'BLR': ['Bielorrússia',   17, 'Ditadura com repressão violenta'],
  'KAZ': ['Cazaquistão',    30, 'Autoritarismo pós-soviético'],
  'AFG': ['Afeganistão',    12, 'Talibã impõe graves restrições'],
  'IRN': ['Irã',            16, 'Repressão sistemática a dissidentes'],
  'IRQ': ['Iraque',         27, 'Instabilidade e milícias violentas'],
  'SAU': ['Arábia Saudita', 22, 'Restrições severas a mulheres e minorias'],
  'TUR': ['Turquia',        40, 'Declínio acentuado desde 2016'],
  'ISR': ['Israel',         69, 'Democracia consolidada, conflito prolongado'],
  'UKR': ['Ucrânia',        60, 'Democracia em guerra defensiva'],
  'PRK': ['Coreia do Norte', 4, 'Pior índice de liberdades no mundo'],
  'UZB': ['Uzbequistão',    22, 'Ditadura com reformas cosméticas'],
  'AZE': ['Azerbaijão',     26, 'Autoritarismo com perseguição a jornalistas'],
  'MYS': ['Malásia',        51, 'Democracia frágil com tensões étnicas'],
  'PHL': ['Filipinas',      46, 'Retrocesso em direitos humanos pós-2016'],
  'ZMB': ['Zâmbia',         52, 'Transição democrática em 2021'],
};

function getCorIndice(v) {
  if (v === undefined || v === null) return '#1e3255';
  if (v >= 80) return '#1a9e6e';
  if (v >= 65) return '#2176ae';
  if (v >= 50) return '#d4a017';
  if (v >= 35) return '#d4651a';
  return '#c0332c';
}

function getLabelIndice(v) {
  if (v === undefined || v === null) return 'Sem dados';
  if (v >= 80) return 'Alto';
  if (v >= 65) return 'Médio-alto';
  if (v >= 50) return 'Médio';
  if (v >= 35) return 'Baixo';
  return 'Muito baixo';
}

// ISO numérico (TopoJSON world-atlas) → ISO-3 alpha
const ISO_NUM = {
  '004':'AFG','008':'ALB','012':'DZA','024':'AGO','032':'ARG','036':'AUS',
  '040':'AUT','050':'BGD','056':'BEL','068':'BOL','076':'BRA','100':'BGR',
  '104':'MMR','116':'KHM','120':'CMR','124':'CAN','152':'CHL','156':'CHN',
  '170':'COL','188':'CRI','191':'HRV','192':'CUB','203':'CZE','208':'DNK',
  '218':'ECU','818':'EGY','231':'ETH','246':'FIN','250':'FRA','276':'DEU',
  '288':'GHA','300':'GRC','320':'GTM','340':'HND','348':'HUN','356':'IND',
  '360':'IDN','364':'IRN','368':'IRQ','372':'IRL','376':'ISR','380':'ITA',
  '392':'JPN','398':'KAZ','404':'KEN','408':'PRK','410':'KOR','418':'LAO',
  '422':'LBN','434':'LBY','504':'MAR','484':'MEX','508':'MOZ','528':'NLD',
  '554':'NZL','562':'NER','566':'NGA','578':'NOR','586':'PAK','604':'PER',
  '608':'PHL','616':'POL','620':'PRT','643':'RUS','682':'SAU','686':'SEN',
  '706':'SOM','710':'ZAF','724':'ESP','729':'SDN','752':'SWE','756':'CHE',
  '760':'SYR','762':'TJK','764':'THA','788':'TUN','792':'TUR','800':'UGA',
  '804':'UKR','826':'GBR','840':'USA','858':'URY','860':'UZB','862':'VEN',
  '704':'VNM','887':'YEM','894':'ZMB','716':'ZWE','112':'BLR','703':'SVK',
  '642':'ROU','688':'SRB','440':'LTU','428':'LVA','233':'EST','352':'ISL',
  '442':'LUX','196':'CYP','458':'MYS','496':'MNG','410':'KOR','418':'LAO',
  '760':'SYR','887':'YEM','566':'NGA','024':'AGO','072':'BWA','454':'MWI',
  '646':'RWA','694':'SLE','204':'BEN','854':'BFA','466':'MLI','562':'NER',
  '566':'NGA','144':'LKA','096':'BRN','764':'THA','788':'TUN','148':'TCD',
  '178':'COG','180':'COD','706':'SOM','818':'EGY','076':'BRA','076':'BRA',
  '032':'ARG','076':'BRA','152':'CHL','604':'PER','170':'COL','218':'ECU',
  '600':'PRY','858':'URY','068':'BOL','328':'GUY','740':'SUR','076':'BRA',
  '840':'USA','124':'CAN','484':'MEX','320':'GTM','340':'HND','222':'SLV',
  '558':'NIC','188':'CRI','591':'PAN','192':'CUB','388':'JAM','214':'DOM',
  '332':'HTI','630':'PRI',
};

let _mapaZoom, _mapaSvg, _mapaD3Svg;

function initMapa() {
  const wrapper = document.getElementById('mapa-cards');
  if (!wrapper) return;
  wrapper.id = 'mapa-wrapper';
  wrapper.style.cssText = 'display:block;';

  wrapper.innerHTML = `
    <div id="mapa-d3-container" style="
      position:relative;width:100%;
      background:linear-gradient(160deg,#0d2040 0%,#060e1e 100%);
      border-radius:16px;overflow:hidden;
      border:1px solid rgba(255,255,255,0.07);
    ">
      <div id="mapa-controles" style="
        position:absolute;top:14px;right:14px;z-index:10;
        display:flex;flex-direction:column;gap:6px;
      ">
        <button onclick="mapaZoomIn()" title="Ampliar" class="mapa-btn">+</button>
        <button onclick="mapaZoomOut()" title="Reduzir" class="mapa-btn">−</button>
        <button onclick="mapaReset()" title="Vista global" class="mapa-btn" style="font-size:14px">⌂</button>
      </div>
      <div style="
        position:absolute;bottom:14px;right:14px;z-index:10;
        font-family:'DM Sans',sans-serif;font-size:0.7rem;
        color:rgba(255,255,255,0.25);pointer-events:none;
      ">Scroll · Arrastar · Clique para ampliar</div>
      <svg id="worldmap-svg" style="display:block;width:100%;cursor:grab;"></svg>
    </div>
    <div id="mapa-ranking" style="margin-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:24px;"></div>
  `;

  // Estilo dos botões injetado no <head>
  if (!document.getElementById('mapa-btn-style')) {
    const st = document.createElement('style');
    st.id = 'mapa-btn-style';
    st.textContent = `.mapa-btn{width:34px;height:34px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);background:rgba(8,18,40,0.85);color:rgba(255,255,255,0.8);font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);transition:background .2s;line-height:1;padding:0;}.mapa-btn:hover{background:rgba(26,86,160,0.85);}`;
    document.head.appendChild(st);
  }

  const legAntiga = document.querySelector('.mapa-legenda');
  if (legAntiga) legAntiga.style.display = 'none';

  // Tooltip flutuante global
  let tt = document.getElementById('mapa-tooltip');
  if (!tt) {
    tt = document.createElement('div');
    tt.id = 'mapa-tooltip';
    tt.style.cssText = `position:fixed;pointer-events:none;z-index:9999;display:none;
      background:rgba(4,12,30,0.97);border:1px solid rgba(255,255,255,0.1);
      border-radius:12px;padding:14px 18px;min-width:210px;max-width:260px;
      box-shadow:0 12px 40px rgba(0,0,0,0.65);backdrop-filter:blur(12px);
      font-family:'DM Sans',sans-serif;`;
    document.body.appendChild(tt);
  }

  // Carregar D3 então renderizar
  if (window.d3) { _carregarMapa(tt); return; }
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js';
  s.onload = () => _carregarMapa(tt);
  document.head.appendChild(s);
}

function _carregarMapa(tt) {
  const svgEl = document.getElementById('worldmap-svg');
  const cont  = document.getElementById('mapa-d3-container');
  const W = cont.clientWidth  || 900;
  const H = Math.round(W * 0.50);
  svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svgEl.style.height = H + 'px';

  const svg = d3.select(svgEl);
  _mapaD3Svg = svg;

  // Projeção
  const proj = d3.geoNaturalEarth1()
    .scale(W / 6.3)
    .translate([W / 2, H / 2.05]);
  const pathGen = d3.geoPath().projection(proj);

  // Gradiente oceano
  const defs = svg.append('defs');
  const radGrad = defs.append('radialGradient').attr('id','ocean-bg')
    .attr('cx','50%').attr('cy','40%').attr('r','65%');
  radGrad.append('stop').attr('offset','0%').attr('stop-color','#13284e');
  radGrad.append('stop').attr('offset','100%').attr('stop-color','#060e1e');

  svg.append('rect').attr('width',W).attr('height',H).attr('fill','url(#ocean-bg)');

  // Graticule
  svg.append('path')
    .datum(d3.geoGraticule()())
    .attr('d', pathGen)
    .attr('fill','none')
    .attr('stroke','rgba(255,255,255,0.04)')
    .attr('stroke-width', 0.5);

  // Esfera (borda)
  svg.append('path')
    .datum({type:'Sphere'})
    .attr('d', pathGen)
    .attr('fill','none')
    .attr('stroke','rgba(100,160,220,0.2)')
    .attr('stroke-width', 1);

  // Grupo com zoom
  const g = svg.append('g').attr('id','countries-g');

  const zoom = d3.zoom()
    .scaleExtent([1, 12])
    .on('zoom', e => {
      g.attr('transform', e.transform);
      svgEl.style.cursor = e.transform.k > 1 ? 'grab' : 'grab';
    });
  svg.call(zoom);
  _mapaZoom = zoom;
  _mapaSvg = svg;

  // Carregar topojson + dados geográficos
  const GEO = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
  d3.json(GEO).then(world => _renderPaises(world, g, pathGen, svg, tt, W, H, zoom))
    .catch(() => {
      d3.json('https://unpkg.com/world-atlas@2/countries-110m.json')
        .then(world => _renderPaises(world, g, pathGen, svg, tt, W, H, zoom));
    });
}

function _renderPaises(world, g, pathGen, svg, tt, W, H, zoom) {
  // topojson inline via CDN
  if (window.topojson) { _desenharPaises(world, g, pathGen, svg, tt, W, H, zoom); return; }
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js';
  s.onload = () => _desenharPaises(world, g, pathGen, svg, tt, W, H, zoom);
  document.head.appendChild(s);
}

function _desenharPaises(world, g, pathGen, svg, tt, W, H, zoom) {
  const features = topojson.feature(world, world.objects.countries).features;

  // Países preenchidos
  g.selectAll('path.country')
    .data(features)
    .join('path')
    .attr('class','country')
    .attr('d', pathGen)
    .attr('fill', d => {
      const iso3 = ISO_NUM[String(d.id)];
      const dados = iso3 ? MAPA_DADOS[iso3] : null;
      return dados ? getCorIndice(dados[1]) : '#1a2e4a';
    })
    .attr('stroke','#060e1e')
    .attr('stroke-width', 0.35)
    .style('cursor','pointer')
    .on('mouseenter', function(event, d) {
      const iso3 = ISO_NUM[String(d.id)];
      const dados = iso3 ? MAPA_DADOS[iso3] : null;

      d3.select(this).raise()
        .attr('stroke','#e8f4ff')
        .attr('stroke-width', 1.0)
        .style('filter','brightness(1.3) drop-shadow(0 0 4px rgba(200,230,255,0.3))');

      if (!dados) { tt.style.display = 'none'; return; }
      const [nome, indice, nota] = dados;
      const cor = getCorIndice(indice);

      tt.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:10px">
          <span style="color:#fff;font-weight:600;font-size:0.98rem;line-height:1.3">${nome}</span>
          <span style="font-size:1.35rem;font-weight:700;color:${cor};font-family:'DM Mono',monospace">${indice}</span>
        </div>
        <div style="margin-bottom:10px">
          <div style="background:rgba(255,255,255,0.1);border-radius:6px;height:6px;overflow:hidden;margin-bottom:5px">
            <div style="width:${indice}%;height:100%;background:${cor};border-radius:6px"></div>
          </div>
          <span style="font-size:0.74rem;color:${cor};font-weight:600;letter-spacing:0.03em">${getLabelIndice(indice)}</span>
        </div>
        <div style="font-size:0.78rem;color:rgba(255,255,255,0.5);line-height:1.55;border-top:1px solid rgba(255,255,255,0.07);padding-top:8px">${nota}</div>
        <div style="font-size:0.65rem;color:rgba(255,255,255,0.2);margin-top:8px">Clique para dar zoom</div>
      `;
      tt.style.display = 'block';
    })
    .on('mousemove', function(event) {
      const x = event.clientX, y = event.clientY;
      const tw = 230, th = tt.offsetHeight || 130;
      tt.style.left = (x + tw + 16 > window.innerWidth ? x - tw - 12 : x + 14) + 'px';
      tt.style.top  = (y + th + 16 > window.innerHeight ? y - th - 8  : y + 8) + 'px';
    })
    .on('mouseleave', function() {
      d3.select(this)
        .attr('stroke','#060e1e')
        .attr('stroke-width', 0.35)
        .style('filter', null);
      tt.style.display = 'none';
    })
    .on('click', function(event, d) {
      event.stopPropagation();
      const [[x0,y0],[x1,y1]] = pathGen.bounds(d);
      const cx = (x0+x1)/2, cy = (y0+y1)/2;
      const sc = Math.min(10, 0.85 / Math.max((x1-x0)/W, (y1-y0)/H));
      svg.transition().duration(700)
        .call(zoom.transform, d3.zoomIdentity.translate(W/2, H/2).scale(sc).translate(-cx,-cy));
    });

  // Fronteiras
  g.append('path')
    .datum(topojson.mesh(world, world.objects.countries, (a,b) => a!==b))
    .attr('fill','none')
    .attr('stroke','rgba(0,0,0,0.45)')
    .attr('stroke-width', 0.3)
    .attr('d', pathGen);

  // Clique no fundo reseta zoom
  svg.on('click', function(event) {
    if (event.target.tagName !== 'path' || !event.target.classList.contains('country')) {
      svg.transition().duration(500).call(zoom.transform, d3.zoomIdentity);
    }
  });

  // Legenda SVG
  _legendaSVG(svg, W, H);

  // Ranking
  _renderRanking();

  // Fade-in staggered
  g.selectAll('path.country')
    .style('opacity', 0)
    .transition().duration(500).delay((_,i) => i * 2.5)
    .style('opacity', 1);
}

function _legendaSVG(svg, W, H) {
  const lW = 182, lH = 138, lX = 14, lY = H - lH - 12;
  const lg = svg.append('g').attr('transform',`translate(${lX},${lY})`);

  lg.append('rect').attr('width',lW).attr('height',lH).attr('rx',8)
    .attr('fill','rgba(3,10,24,0.85)')
    .attr('stroke','rgba(255,255,255,0.08)').attr('stroke-width',0.5);

  const items = [
    {l:'Alto (80–100)',       c:'#1a9e6e'},
    {l:'Médio-alto (65–79)', c:'#2176ae'},
    {l:'Médio (50–64)',       c:'#d4a017'},
    {l:'Baixo (35–49)',       c:'#d4651a'},
    {l:'Muito baixo (<35)',   c:'#c0332c'},
    {l:'Sem dados',           c:'#1a2e4a'},
  ];

  items.forEach((item, i) => {
    const y = 16 + i * 20;
    lg.append('rect').attr('x',12).attr('y',y-7).attr('width',13).attr('height',10)
      .attr('rx',3).attr('fill',item.c);
    lg.append('text').attr('x',32).attr('y',y+1)
      .attr('fill', i === 5 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.78)')
      .attr('font-size',9.5).attr('font-family','DM Sans, sans-serif')
      .text(item.l);
  });
}

function _renderRanking() {
  const el = document.getElementById('mapa-ranking');
  if (!el) return;
  const sorted = Object.entries(MAPA_DADOS).sort((a,b) => b[1][1]-a[1][1]);
  const top5    = sorted.slice(0,5);
  const bot5    = sorted.slice(-5).reverse();

  const row = ([,[nome,val]],i) => `
    <div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
      <span style="font-size:0.68rem;color:rgba(255,255,255,0.22);width:14px;text-align:right;font-family:'DM Mono',monospace">${i+1}</span>
      <div style="flex:1;background:rgba(255,255,255,0.07);border-radius:4px;height:5px;overflow:hidden">
        <div style="width:${val}%;height:100%;background:${getCorIndice(val)};border-radius:4px"></div>
      </div>
      <span style="color:rgba(255,255,255,0.72);font-size:0.82rem;min-width:125px">${nome}</span>
      <span style="font-size:0.8rem;font-weight:700;color:${getCorIndice(val)};font-family:'DM Mono',monospace;min-width:26px;text-align:right">${val}</span>
    </div>`;

  el.innerHTML = `
    <div>
      <div style="color:rgba(255,255,255,0.3);font-size:0.67rem;letter-spacing:.09em;text-transform:uppercase;margin-bottom:12px">🏆 Melhores índices</div>
      ${top5.map(row).join('')}
    </div>
    <div>
      <div style="color:rgba(255,255,255,0.3);font-size:0.67rem;letter-spacing:.09em;text-transform:uppercase;margin-bottom:12px">⚠ Piores índices</div>
      ${bot5.map(row).join('')}
    </div>
  `;
}

// Controles externos (chamados pelos botões HTML)
function mapaZoomIn()  { _mapaSvg?.transition().duration(350).call(_mapaZoom.scaleBy, 1.7); }
function mapaZoomOut() { _mapaSvg?.transition().duration(350).call(_mapaZoom.scaleBy, 0.6); }
function mapaReset()   {
  _mapaSvg?.transition().duration(550).call(_mapaZoom.transform, d3.zoomIdentity);
}

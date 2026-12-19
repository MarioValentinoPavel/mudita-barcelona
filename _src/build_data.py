# Genera js/data.js a partir de las fichas publicadas en mudita.barcelona (leídas el 19-12-2026).
# Cada fila: slug, título tal cual en su web, municipio, zona, tipo, precio (None = a consultar), precio "desde",
# m² construidos, m² parcela, dormitorios, baños, estado, aviso de imagen.
# Tipos: casa · finca (fincas y masías) · obra (obra nueva) · piso · terreno · edificio
# Estados: seg (segunda mano), ref (a reformar / actualizar), nue (renovada / reformada), ter (obra nueva terminada),
#          con (obra nueva en construcción), pro (proyecto / pendiente de licencia), sue (suelo sin edificar)
# Aviso de imagen: ia = «Algunas imágenes pueden incluir ajustes con IA» (lo dice su ficha);
#                  ed = «Fotografías editadas para optimizar luz, color y perspectiva»; render = imagen de proyecto.
import json, os

ROWS = [
 ('masia-contemporanea-esplugues', 'Masía contemporánea en Esplugues', 'Esplugues de Llobregat', 'baix-llobregat', 'obra', 7500000, False, 960, 1265, None, None, 'pro', 'render'),
 ('apartamento-en-sant-pol-de-mar', 'Apartamento en Sant Pol de Mar: la vida continúa en la terraza', 'Sant Pol de Mar', 'maresme', 'piso', 425000, False, 118, None, 3, 2, 'seg', None),
 ('conjunto-residencial-premia-de-mar', 'Conjunto residencial en Premià de Mar', 'Premià de Mar', 'maresme', 'obra', 2200000, False, 341.5, 410, None, None, 'con', 'render'),
 ('casa-con-piscina-ametlla-del-valles', "Casa con piscina en Can Camp, l’Ametlla del Vallès", "L'Ametlla del Vallès", 'valles-oriental', 'casa', 915000, False, 750, 3124, 5, None, 'ref', None),
 ('finca-residencial-en-seva-montseny', 'Finca residencial en Seva · Una casa que invita a quedarse', 'Seva', 'osona', 'finca', 1300000, False, 1220, 4742, None, None, 'seg', None),
 ('casa-venta-llica-amunt-jardin-piscina', "Casa con jardín y piscina en Lliçà d’Amunt", "Lliçà d'Amunt", 'valles-oriental', 'casa', 885000, False, 708, 4056, 6, None, 'ref', None),
 ('villa-de-vidrio-teia', 'Villa de vidrio en Teià', 'Teià', 'maresme', 'obra', 4600000, False, 611.5, 764, None, None, 'ter', None),
 ('atico-terraza-ametlla-del-valles', "Ático con terraza y piscina comunitaria en l’Ametlla del Vallès", "L'Ametlla del Vallès", 'valles-oriental', 'piso', 470000, False, 128, None, 2, 2, 'seg', 'ia'),
 ('villa-elevada-premia-de-dalt', 'Villa elevada en Premià de Dalt', 'Premià de Dalt', 'maresme', 'obra', 4500000, False, 600, 1009, 5, 6, None, 'render'),
 ('apartamento-terraza-torello', 'Apartamento con terraza en Torelló', 'Torelló', 'osona', 'piso', 199000, False, 144, None, 3, 1, 'seg', 'ia'),
 ('can-sau-masia-jardin-piscina-ametlla-del-valles', "Can Sau · Masía con jardín y piscina en l’Ametlla del Vallès", "L'Ametlla del Vallès", 'valles-oriental', 'finca', 725000, False, 368, 2050, 4, None, 'nue', 'ia'),
 ('casa-sin-prisa-teia', 'Casa para quedarse en Teià', 'Teià', 'maresme', 'obra', 4500000, False, 589, 758, None, None, 'con', 'render'),
 ('casa-jardin-les-ginesteres-argentona', 'Casa con jardín y terraza en Les Ginesteres, Argentona', 'Argentona', 'maresme', 'casa', 433000, False, 181, 958, 4, 2, 'seg', 'ia'),
 ('casa-en-riells-i-viabrea-piscina-can-plana', 'Casa en Riells i Viabrea con jardín y piscina · Can Plana', 'Riells i Viabrea', 'girona', 'casa', 690000, False, None, None, 5, 3, 'seg', None),
 ('casa-caputxins-vic-jardin', 'Donde la vida encuentra su lugar', 'Vic', 'osona', 'casa', 690000, False, 251, 288, 4, 3, 'seg', None),
 ('nave-industrial-vivienda-roda-de-ter', 'Nave industrial con vivienda y jardín en Roda de Ter', 'Roda de Ter', 'osona', 'edificio', 890000, False, 1261, 2034, 3, None, 'seg', 'ia'),
 ('obra-nueva-en-tiana', 'Cuatro casas de obra nueva en Tiana', 'Tiana', 'maresme', 'obra', 815000, True, 161.89, None, 3, 3, 'pro', 'render'),
 ('casa-en-venta-lametlla-del-valles-jardin-privado', 'La casa que guarda su propio silencio', "L'Ametlla del Vallès", 'valles-oriental', 'casa', 1150000, False, 534, 2204, 5, 3, 'nue', None),
 ('casa-modernista-en-sant-fost-jardin-piscina', 'Casa modernista con jardín y piscina en Sant Fost de Campsentelles', 'Sant Fost de Campsentelles', 'valles-oriental', 'casa', 1294000, False, 608, 1846, 6, 4, 'seg', 'ed'),
 ('torre-gras-torello', 'Torre Gras | Donde la historia abre la puerta al futuro', 'Torelló', 'osona', 'edificio', 450000, False, 880, 854, 20, 4, 'ref', None),
 ('casa-historica-en-venta-en-el-masnou', 'Casa histórica en venta en El Masnou frente al mar', 'El Masnou', 'maresme', 'casa', 980000, False, 476, 223, None, None, 'ref', None),
 ('casa-venta-sant-julia-vilatorta-jardin-piscina', 'Casa con jardín y piscina en Sant Julià de Vilatorta', 'Sant Julià de Vilatorta', 'osona', 'casa', 1350000, False, 467, 1053, 3, 3, 'seg', None),
 ('edificio-modernista-inversion-manlleu', 'Casa Dot, Manlleu . Una inversión con valor intangible', 'Manlleu', 'osona', 'edificio', 240000, False, 808, None, None, None, None, None),
 ('casa-en-venta-roda-de-bera', 'Un refugio mediterráneo a un paseo del Roc de Sant Gaietà', 'Roda de Berà', 'costa-daurada', 'casa', 1148000, False, 564, 2069, None, None, 'nue', None),
 ('can-montclus-hotel-termal-montseny', 'Can Montclús • Una finca con identidad propia en el corazón del Montseny', 'Sant Esteve de Palautordera', 'valles-oriental', 'finca', 3500000, False, 1970, 145036, None, None, None, None),
 ('casa-en-boscos-del-montnegre-sant-celoni', 'Casa en Boscos del Montnegre: donde el bosque entra por las ventanas', 'Sant Celoni', 'valles-oriental', 'casa', 670000, False, 763.78, 4515, None, None, 'seg', None),
 ('mas-gomis-finca-modernista-avinyo', 'Mas Gomis – Donde la historia se transforma en propósito', 'Avinyó', 'bages', 'finca', 990000, False, 1774, 830000, 20, 3, None, None),
 ('casa-modernista-gualba-patio-torre', 'Una casa modernista de 1900 con patio y torre en el corazón de Gualba', 'Gualba', 'valles-oriental', 'casa', 612000, False, 309, 354, 9, 3, 'seg', None),
 ('obra-nueva-vistas-mar-en-lloret-de-mar', 'Obra nueva de autor con vistas al mar en Lloret de Mar', 'Lloret de Mar', 'girona', 'obra', 869500, False, 280, None, 4, 4, 'con', 'render'),
 ('casa-en-sant-carles-llinars-del-valles', 'Una casa entre madera y bosque en Sant Carles, Llinars del Vallès', 'Llinars del Vallès', 'valles-oriental', 'casa', 525000, False, 500, 1448, None, None, 'seg', None),
 ('can-vila-masia-en-venta-sant-pere-de-vilamajor', 'Donde la historia se convierte en hogar, y la idea en negocio.', 'Sant Pere de Vilamajor', 'valles-oriental', 'finca', 998000, False, 1080, 1251, 7, 4, None, None),
 ('vivienda-en-venta-el-born-barcelona', 'Vivienda con carácter en El Born, Barcelona', 'Barcelona · El Born', 'barcelona', 'piso', 239000, False, 61, None, 1, 1, 'seg', None),
 ('casa-con-alma-cim-daro-castell-daro', "Casa con carácter en Castell d’Aro", "Castell-Platja d'Aro", 'girona', 'casa', 795000, False, 344, 705, 3, None, 'seg', None),
 ('casa-independiente-jardin-sant-celoni', 'Una casa que encuentra su forma en el terreno', 'Sant Celoni', 'valles-oriental', 'casa', 360000, False, 252, 924, 3, 2, 'seg', None),
 ('villa-luz-y-sombra-teia', 'Villa de luz y sombra en Teià', 'Teià', 'maresme', 'obra', None, False, 479, None, None, None, None, 'render'),
 ('casa-con-vistas-al-mar-en-lestartit', 'Casa Mediterrània', "L'Estartit", 'girona', 'casa', 595000, False, 434, 740, None, None, 'ref', None),
 ('terreno-urbano-sant-pere-de-vilamajor', 'Tierra para imaginar una casa propia', 'Sant Pere de Vilamajor', 'valles-oriental', 'terreno', 160000, False, None, 996, None, None, 'sue', None),
 ('terreno-urbano-venta-sant-pere-vilamajor-mdt25042', 'Terreno urbano en venta en Sant Pere de Vilamajor · Can Derrocada', 'Sant Pere de Vilamajor', 'valles-oriental', 'terreno', 140000, False, None, 1202, None, None, 'sue', None),
 ('terreno-urbano-venta-manlleu-mdt25040', 'Terreno urbano en venta en Manlleu · Les Hortes', 'Manlleu', 'osona', 'terreno', 54900, False, None, 105, None, None, 'sue', None),
 ('parcela-urbana-proyecto-visado-cunit-cunidor-mdt26127', 'Parcela urbana con proyecto visado en Cunit · Cunidor', 'Cunit', 'costa-daurada', 'terreno', 135000, False, None, 519, None, None, 'sue', None),
 ('terreno-urbano-campins-valles-oriental', 'Terreno urbano en Campins, junto al Montseny', 'Campins', 'valles-oriental', 'terreno', 150000, False, None, 648, None, None, 'sue', None),
 ('terreno-urbano-campins-montseny', 'Terreno urbano en Campins con vistas al Montseny', 'Campins', 'valles-oriental', 'terreno', 135000, False, None, 604, None, None, 'sue', None),
 ('terreno-les-ginesteres-argentona', 'Terreno residencial en Les Ginesteres, Argentona', 'Argentona', 'maresme', 'terreno', 150000, False, None, 970, None, None, 'sue', None),
]

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
gal_dir = os.path.join(ROOT, 'assets', 'img', 'g')
out = []
for i, r in enumerate(ROWS):
    slug, title, muni, zone, typ, price, desde, built, plot, beds, baths, state, note = r
    g = sorted(f[:-5] for f in os.listdir(gal_dir) if f.startswith(slug + '-') and f[len(slug) + 1:-5].isdigit())
    g.sort(key=lambda s: int(s.rsplit('-', 1)[1]))
    d = {'id': slug, 'o': i, 't': title, 'm': muni, 'z': zone, 'k': typ}
    if price is not None: d['p'] = price
    if desde: d['from'] = 1
    if built: d['b'] = built
    if plot: d['pl'] = plot
    if beds: d['d'] = beds
    if baths: d['ba'] = baths
    if state: d['s'] = state
    if note: d['n'] = note
    if slug.startswith('mas-gomis'): d['plus'] = ['pl', 'd']  # «más de 83 ha» y «más de 20 habitaciones»
    d['g'] = len(g)
    out.append(d)

js = '// Cartera publicada en mudita.barcelona (fichas leídas el 19-12-2026). Generado por _src/build_data.py.\n'
js += '// p = precio en €, from = «desde», b = m² construidos, pl = m² de parcela, d = dormitorios, ba = baños,\n'
js += '// s = estado, n = aviso de imagen que da su ficha (ia / ed / render), g = fotos de galería en assets/img/g.\n'
js += 'window.PROPS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')).replace('},{', '},\n{') + ';\n'
open(os.path.join(ROOT, 'js', 'data.js'), 'w', encoding='utf-8').write(js)
print(len(out), 'propiedades')

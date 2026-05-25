// Product catalogue + categorical metadata for filters

const TONES = {
  'Sage olive':   { dark: '#3a4a2a', light: '#5a6a3e' },
  'Rifle green':  { dark: '#1f2a1c', light: '#2f3d2a' },
  'Tobacco':      { dark: '#3a2818', light: '#5a3a22' },
  'Bracken':      { dark: '#4a2818', light: '#6a4a2a' },
  'Navy':         { dark: '#181f2a', light: '#2a3a4a' },
  'Olive':        { dark: '#2a3a1a', light: '#4a5a32' },
  'Bronze':       { dark: '#4a3a18', light: '#7a5a32' },
};

const JACKETS = [
  { id:'L01', lot:'01', name:'The Hartwood',  cut:'Beaufort', year:1989, decade:'1980s', size:'C42', sizeEU:'EU52', cond:'good',
    price:235, orig:460, tone:'Sage olive', tag:'Re-waxed', reserved:0, sold:false,
    provenance:'Estate of E. Hartwood, North Yorkshire',
    story:'Worn every shoot for thirty-one seasons. Initials EH still inside the collar in cotton thread.',
    fabric:'Sylkoil 6oz · cotton outer, re-waxed October 2026', lining:'Tartán Northumberland original, intacto',
    repairs:'Bolsillo izquierdo reparado a mano (hilo encerado)', favorite:true },
  { id:'L02', lot:'02', name:'The Pennine',   cut:'Beaufort', year:1994, decade:'1990s', size:'C40', sizeEU:'EU50', cond:'good',
    price:189, orig:420, tone:'Sage olive', tag:'Re-waxed', reserved:0, sold:false,
    provenance:'Auction, Galashiels',
    story:'Subastada en una venta de finca en los Borders. Llegó con tres cartuchos en el bolsillo.',
    fabric:'Sylkoil 6oz · re-encerado nov 2026', lining:'Tartán original', repairs:'Ninguna' },
  { id:'L03', lot:'03', name:'The Moorland',  cut:'Bedale',   year:1994, decade:'1990s', size:'C44', sizeEU:'EU54', cond:'excellent', 
    price:235, orig:460, tone:'Rifle green', tag:'Reproofed', reserved:0, sold:false,
    provenance:'Private, Madrid', story:'Vendida por un guía de caza español tras retirarse a Asturias.',
    fabric:'Thornproof 8oz · re-encerado', lining:'Tartán original, prístino', repairs:'Ninguna' },
  { id:'L04', lot:'04', name:'The Border',    cut:'Border',   year:2002, decade:'2000s', size:'C38', sizeEU:'EU48', cond:'good',
    price:95, orig:220, tone:'Navy', tag:'Hand-mended', reserved:0, sold:false,
    provenance:'Bring-in, gamekeeper retirado',
    story:'Forro recambiado por nosotros en octubre. Pinta nueva.', fabric:'Sylkoil 6oz', lining:'Forro recambiado (cuadros nuevos)', repairs:'Forro completo' },
  { id:'L05', lot:'05', name:'The Gamekeeper',cut:'Stalker',  year:1982, decade:'1980s', size:'C42', sizeEU:'EU52', cond:'worn',
    price:175, orig:440, tone:'Bracken', tag:'Patina', reserved:0, sold:false,
    provenance:'Estate, Lancashire',
    story:'Pátina seria. Color marrón muy gastado, sigue oliendo a hoguera.', fabric:'Original wax intacto', lining:'Tartán original', repairs:'Costura de hombro reforzada' },
  { id:'L06', lot:'06', name:'The Estate',    cut:'Field',    year:1998, decade:'1990s', size:'C40', sizeEU:'EU50', cond:'excellent',
    price:265, orig:480, tone:'Olive', tag:'Re-waxed', reserved:0, sold:false,
    provenance:'Auction, Penrith',
    story:'Como nueva. Probablemente colgada en un armario, sin usar, dos décadas.', fabric:'Sylkoil 6oz · re-encerado', lining:'Tartán original', repairs:'Ninguna' },
  { id:'L07', lot:'07', name:'The Sylkoil',   cut:'Beaufort', year:2005, decade:'2000s', size:'C42', sizeEU:'EU52', cond:'good',
    price:155, orig:340, tone:'Sage olive', tag:'Original', reserved:0, sold:false,
    provenance:'Private, Pamplona',
    story:'Capucha original incluida (con cordón).', fabric:'Sylkoil 6oz · sin re-encerar', lining:'Tartán original', repairs:'Ninguna' },
  { id:'L08', lot:'08', name:'The Beater',    cut:'Bushman',  year:1985, decade:'1980s', size:'C38', sizeEU:'EU48', cond:'worn',
    price:120, orig:300, tone:'Bronze', tag:'Patina', reserved:0, sold:false,
    provenance:'Bring-in, dog beater',
    story:'Hand-mended dos veces. Las manchas en bolsillo son de tabaco de pipa.', fabric:'Original wax', lining:'Tartán original, parche en interior', repairs:'Dos parches manuales' },
  { id:'L09', lot:'09', name:'The Stockman',  cut:'Stockman', year:1976, decade:'1970s', size:'C40', sizeEU:'EU50', cond:'worn',
    price:145, orig:380, tone:'Tobacco', tag:'Vintage', reserved:0, sold:true,
    provenance:'Estate, Wensleydale',
    story:'La pieza más antigua del catálogo. Cuero del cuello casi negro de uso.', fabric:'Original wax, sin tocar', lining:'Tartán original', repairs:'Ninguna intencionada' },
  { id:'L10', lot:'10', name:'The Stalker',   cut:'Stalker',  year:1991, decade:'1990s', size:'C44', sizeEU:'EU54', cond:'excellent',
    price:245, orig:450, tone:'Rifle green', tag:'Re-waxed', reserved:0, sold:false,
    provenance:'Estate, Highlands',
    story:'Comprada nueva en Inverness, usada para stalking de ciervos.', fabric:'Thornproof 8oz · re-encerado', lining:'Tartán original', repairs:'Ninguna' },
  { id:'L11', lot:'11', name:'The Bedale',    cut:'Bedale',   year:1996, decade:'1990s', size:'C42', sizeEU:'EU52', cond:'good',
    price:210, orig:420, tone:'Rifle green', tag:'Re-waxed', reserved:0, sold:false,
    provenance:'Private, Madrid',
    story:'Corte corto, ideal para caballo o moto.', fabric:'Sylkoil 6oz · re-encerado', lining:'Tartán original', repairs:'Cremallera revisada' },
  { id:'L12', lot:'12', name:'The Ranger',    cut:'Field',    year:2008, decade:'2000s', size:'C40', sizeEU:'EU50', cond:'good',
    price:175, orig:360, tone:'Olive', tag:'Re-waxed', reserved:0, sold:false,
    provenance:'Bring-in',
    story:'La compró un guarda forestal, casi sin uso.', fabric:'Sylkoil 6oz · re-encerado', lining:'Tartán original', repairs:'Ninguna' },
];

// Filter facets (built from data, with category counts)
const FACETS = {
  cut:       ['Beaufort', 'Bedale', 'Border', 'Stockman', 'Stalker', 'Bushman', 'Field'],
  size:      ['C38','C40','C42','C44','C46'],
  cond:      ['excellent','good','worn'],
  treatment: ['Re-waxed','Reproofed','Hand-mended','Original','Vintage','Patina'],
  tone:      Object.keys(TONES),
  decade:    ['1970s','1980s','1990s','2000s'],
};

const CONDITION_LABEL = { excellent: 'Excellent', good: 'Good', worn: 'Worn-in' };

Object.assign(window, { TONES, JACKETS, FACETS, CONDITION_LABEL });

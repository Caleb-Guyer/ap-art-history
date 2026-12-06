// Source pages are one-based PDF pages in the College Board Course and Exam Description.
export const BAROQUE_SOURCE = 'https://apcentral.collegeboard.org/media/pdf/ap-art-history-course-and-exam-description.pdf';

const oilOnCanvas = { material: 'Oil on canvas', parts: [['oil', 'oil paint'], ['canvas']] };

function artwork({ id, name, shortName = name, material, parts, date, years, artist, aliases = [],
  sources, views = [name], visual, cue = material, ...details }) {
  return {
    id, name, shortName, material, materialParts: parts, materialLabels: parts.map(group => group[0]),
    date, dateRanges: [years], dateNumbers: [years], sortDate: -years[0],
    artist: artist || 'Unrecorded', artistKnown: Boolean(artist), artistAliases: aliases,
    location: '', locationTerms: [], culture: '', period: '', omittedFields: ['culture'],
    nameAliases: [], patron: '', function: '', facts: [], notes: [], goTo: artist || date, visual, cue,
    sourceDocument: 'College Board AP Art History Course and Exam Description',
    sourceUrl: BAROQUE_SOURCE, sources,
    links: [{ title: 'Official College Board curriculum', url: BAROQUE_SOURCE + '#page=' + sources[0] }],
    images: views.map((view, index) => {
      const [label, extension = 'jpg'] = Array.isArray(view) ? view : [view];
      return { src: `images/work-${id}-${index + 1}.${extension}`, label, quiz: label !== 'Floor plan' };
    }),
    ...details
  };
}

export const BAROQUE_WORKS = [
  artwork({
    id: 81, name: 'Frontispiece of the Codex Mendoza', nameAliases: ['Codex Mendoza frontispiece', 'Codex Mendoza'],
    material: 'Ink and color on paper', parts: [['ink'], ['color', 'colour', 'pigment', 'pigments'], ['paper']],
    date: 'c. 1541–1542 CE', years: [1541, 1542], location: 'Viceroyalty of New Spain',
    locationTerms: [['new spain', 'nueva españa']], sources: [123],
    visual: 'Blue waterways divide the page around a central eagle on a cactus. A border of glyphs encloses the scene.'
  }),
  artwork({
    id: 85, name: 'Calling of Saint Matthew', nameAliases: ['Calling of St Matthew'],
    ...oilOnCanvas, date: 'c. 1597–1601 CE', years: [1597, 1601], artist: 'Caravaggio',
    sources: [126], visual: 'A shaft of light crosses the room toward the group seated at a table.'
  }),
  artwork({
    id: 86, name: 'Henri IV Receives the Portrait of Marie de’ Medici, from the Marie de’ Medici Cycle',
    shortName: 'Henri IV Receives the Portrait of Marie de’ Medici',
    nameAliases: ['Henry IV Receives the Portrait of Marie de Medici', 'Henri IV Receives the Portrait of Marie de Medici'],
    ...oilOnCanvas, date: '1621–1625 CE', years: [1621, 1625], artist: 'Peter Paul Rubens', aliases: ['Rubens'],
    sources: [126], visual: 'An armored king looks up at a portrait held by winged figures.'
  }),
  artwork({
    id: 87, name: 'Self-Portrait with Saskia', material: 'Etching', parts: [['etching', 'etched print']],
    date: '1636 CE', years: [1636, 1636], artist: 'Rembrandt van Rijn', aliases: ['Rembrandt', 'van Rijn'],
    sources: [126], visual: 'A man in a brimmed hat holds a drawing tool with a woman seated behind him.'
  }),
  artwork({
    id: 88, name: 'San Carlo alle Quattro Fontane', nameAliases: ['San Carlo', 'San Carlo alle Quatro Fontane'],
    material: 'Stone and stucco', parts: [['stone'], ['stucco']],
    date: '1638–1646 CE', years: [1638, 1646], artist: 'Francesco Borromini', aliases: ['Borromini'],
    location: 'Rome, Italy', locationTerms: [['rome', 'roma'], ['italy']],
    sources: [127], views: ['Exterior', 'Interior', ['Floor plan', 'png']],
    visual: 'The facade curves inward and outward. Inside, patterned coffers cover an oval dome.'
  }),
  artwork({
    id: 89, name: 'Ecstasy of Saint Teresa', nameAliases: ['Ecstasy of St Teresa', 'Ecstasy of Saint Theresa', 'Ecstasy of St Theresa'],
    material: 'Marble, stucco, and gilt bronze',
    parts: [['marble'], ['stucco'], ['gilt bronze', 'gilded bronze', 'gold plated bronze']],
    date: 'c. 1647–1652 CE', years: [1647, 1652], artist: 'Gian Lorenzo Bernini', aliases: ['Bernini'],
    location: 'Cornaro Chapel, Church of Santa Maria della Vittoria, Rome, Italy',
    locationTerms: [['rome', 'roma', 'cornaro chapel', 'santa maria della vittoria'], ['italy']],
    cue: 'The sculpture is marble. The chapel adds stucco and gilt bronze.',
    sources: [128], views: ['Church exterior', 'Cornaro Chapel', 'Ecstasy of Saint Teresa'],
    visual: 'A marble angel stands beside a reclining saint beneath a fan of golden rays.'
  }),
  artwork({
    id: 90, name: 'Angel with Arquebus, Asiel Timor Dei', shortName: 'Angel with Arquebus',
    nameAliases: ['Angel with an Arquebus', 'Asiel Timor Dei'],
    ...oilOnCanvas, date: 'c. 17th century CE', years: [1601, 1700],
    artist: 'Master of Calamarca (La Paz School)', aliases: ['Master of Calamarca'],
    sources: [129], visual: 'A winged figure in richly patterned clothing and a broad hat holds a long gun.'
  }),
  artwork({
    id: 91, name: 'Las Meninas', ...oilOnCanvas, date: 'c. 1656 CE', years: [1656, 1656],
    artist: 'Diego Velázquez', aliases: ['Velázquez'], sources: [129],
    visual: 'A girl in a wide pale dress stands among attendants. A large canvas fills the left side.'
  }),
  artwork({
    id: 92, name: 'Woman Holding a Balance', ...oilOnCanvas, date: 'c. 1664 CE', years: [1664, 1664],
    artist: 'Johannes Vermeer', aliases: ['Vermeer'], sources: [129],
    visual: 'A woman holds a small balance before a painting. A window lights the table from the left.'
  }),
  artwork({
    id: 93, name: 'The Palace at Versailles', shortName: 'Palace at Versailles',
    nameAliases: ['Palace of Versailles', 'Château de Versailles', 'Versailles'],
    material: 'Masonry, stone, wood, iron, gold leaf, marble, bronze, and gardens',
    parts: [['masonry'], ['stone'], ['wood'], ['iron'], ['gold leaf'], ['marble'], ['bronze'], ['gardens', 'garden']],
    date: 'Begun 1669 CE', years: [1669, 1669], artist: 'Louis Le Vau and Jules Hardouin-Mansart',
    aliases: ['Louis Le Vau', 'Le Vau', 'Jules Hardouin-Mansart', 'Hardouin-Mansart'],
    location: 'Versailles, France', locationTerms: [['versailles'], ['france']],
    sources: [130, 131], views: ['Aerial view', 'Palace exterior', 'Courtyard', 'Hall of Mirrors', 'Gardens'],
    cue: 'Architecture uses masonry, stone, wood, iron, and gold leaf. Add marble and bronze sculpture, then gardens.',
    visual: 'The long palace faces formal gardens. The Hall of Mirrors has chandeliers and a painted ceiling.'
  }),
  artwork({
    id: 94, name: 'Screen with the Siege of Belgrade and hunting scene',
    shortName: 'Screen with the Siege of Belgrade and Hunting Scene',
    nameAliases: ['Siege of Belgrade and hunting scene', 'Screen with the Siege of Belgrade', 'Siege of Belgrade screen'],
    material: 'Tempera and resin on wood with shell inlay',
    parts: [['tempera'], ['resin'], ['wood', 'wooden panel'], ['shell', 'shells', 'mother of pearl'], ['inlay', 'inlaid']],
    date: 'c. 1697–1701 CE', years: [1697, 1701], artist: 'Circle of the González Family', aliases: ['González family'],
    sources: [131], views: ['Siege of Belgrade (front)', 'Hunting scene (reverse)'],
    visual: 'A folding screen shows a crowded battle on one side and a hunt on the other.'
  }),
  artwork({
    id: 95, name: 'The Virgin of Guadalupe (Virgen de Guadalupe)', shortName: 'Virgin of Guadalupe',
    nameAliases: ['Virgen de Guadalupe', 'La Virgen de Guadalupe'],
    material: 'Oil on canvas on wood with mother-of-pearl inlay',
    parts: [['oil', 'oil paint'], ['canvas'], ['wood', 'wooden panel'], ['mother of pearl', 'nacre'], ['inlay', 'inlaid']],
    date: 'c. 1698 CE', years: [1698, 1698], artist: 'Miguel González', aliases: ['González'],
    sources: [132], notes: ['The sixteenth-century image at the Basilica of Guadalupe in Mexico City is the model for González’s painting.'],
    visual: 'The Virgin stands with joined hands inside a pointed oval of rays, surrounded by smaller scenes.'
  }),
  artwork({
    id: 96, name: 'Fruit and Insects', material: 'Oil on wood', parts: [['oil', 'oil paint'], ['wood', 'wooden panel', 'panel']],
    date: '1711 CE', years: [1711, 1711], artist: 'Rachel Ruysch', aliases: ['Ruysch'], sources: [132],
    visual: 'Grapes, peaches, insects, and a bird’s nest stand out against a dark background.'
  }),
  artwork({
    id: 97, name: 'Spaniard and Indian Produce a Mestizo',
    nameAliases: ['Spaniard and Indian Produce Mestizo', 'De español y de india produce mestizo', 'De español y india produce mestizo'],
    ...oilOnCanvas, date: 'c. 1715 CE', years: [1715, 1715],
    artist: 'Attributed to Juan Rodríguez Juárez', aliases: ['Juan Rodríguez Juárez', 'Rodríguez Juárez', 'Juárez'],
    sources: [132], visual: 'A man and woman appear with a child beneath a painted inscription.'
  }),
  artwork({
    id: 99, name: 'Portrait of Sor Juana Inés de la Cruz',
    nameAliases: ['Sor Juana Inés de la Cruz', 'Portrait of Sor Juana', 'Sor Juana'],
    ...oilOnCanvas, date: 'c. 1750 CE', years: [1750, 1750], artist: 'Miguel Cabrera', aliases: ['Cabrera'],
    sources: [146], visual: 'A seated nun with a large circular badge rests a hand on an open book before rows of books.'
  })
];

export const BAROQUE_RECOMMENDATIONS = {
  81: { field: 'location', answer: 'New Spain' },
  85: { field: 'date', answer: '1600 CE' },
  86: { field: 'location', answer: 'Rubens' },
  87: { field: 'location', answer: 'Rembrandt' },
  88: { field: 'location', answer: 'Rome, Italy' },
  89: { field: 'location', answer: 'Rome, Italy' },
  90: { field: 'date', answer: '1650 CE' },
  91: { field: 'location', answer: 'Velázquez' },
  92: { field: 'location', answer: 'Vermeer' },
  93: { field: 'location', answer: 'Versailles, France' },
  94: { field: 'date', answer: '1700 CE' },
  95: { field: 'date', answer: '1698 CE' },
  96: { field: 'date', answer: '1711 CE' },
  97: { field: 'date', answer: '1715 CE' },
  99: { field: 'date', answer: '1750 CE' }
};

export const BAROQUE_CONFUSIONS = [
  { title: 'Oil on canvas or wood?', items: [
    'Calling of Saint Matthew, Henri IV, Las Meninas, and Woman Holding a Balance use oil on canvas.',
    'Fruit and Insects uses oil on wood.'
  ] },
  { title: 'Three works in Rome', items: [
    'Il Gesù uses brick, marble, fresco, and stucco.',
    'San Carlo alle Quattro Fontane uses stone and stucco.',
    'Ecstasy of Saint Teresa combines marble sculpture with stucco and gilt bronze in the chapel.'
  ] },
  { title: 'Shell inlay', items: [
    'The Siege of Belgrade screen uses tempera and resin on wood with shell inlay.',
    'The Virgin of Guadalupe uses oil on canvas on wood with mother-of-pearl inlay.'
  ] }
];

export const BAROQUE_VOCAB = [
  ['Etching', 'The medium of Rembrandt’s self-portrait.', 'Self-Portrait with Saskia · 87'],
  ['Gilt bronze', 'Listed with stucco for the chapel around Bernini’s marble sculpture.', 'Ecstasy of Saint Teresa · 89'],
  ['Gold leaf', 'One of the architectural materials at Versailles.', 'The Palace at Versailles · 93']
];

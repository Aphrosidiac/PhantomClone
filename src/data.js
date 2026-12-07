// FF Dev Studio work — the content model the grid, list, filter and project pages share.
// Facts come from ff-portfolio's data/projects.json (the live ffdev.studio); prose is FF's voice.
import SHOTS from './shots.json';

export const ZONES = {
  client: { name: 'Client', blurb: 'Our focus on – clarity, trust and conversion.', line: 'Sites for businesses that sell something real, built so the product reads before the pitch.' },
  product: { name: 'Product', blurb: 'Our focus on – utility, scale and function.', line: 'Product sites and systems where the interface itself is the argument.' },
  study: { name: 'Study', blurb: 'Our focus on – measurement, motion and craft.', line: 'Award-level sites rebuilt to the pixel, to prove the motion can be matched, not approximated.' },
};

export const PROJECTS = [
  // plate: the backdrop the project page's screenshots sit on (picked from each site's own palette)
  // flagship: the work FF leads with. The first flagship is the grid's centre tile and the top of the list; others
  // may sit lower (Siar). Flagships are the first pick wherever a subset of the work is shown or promoted (ads, share images,
  // social). Keep their tiles like the others — the hint is their place, not a louder tile.
  //
  // ADDING A FLAGSHIP: set `flagship: true`, place the entry (after the first flagship, as high as it should
  // show), and give it the two sentences below. That is all: search and AI answers are told about every flagship in
  // words — the FAQ "What has FF Dev Studio built?", llms.txt's Flagships section, the Organization
  // description in every page's JSON-LD, the home page's crawler text, a line in About's zone row and the
  // first Related work cards — all built from FLAGSHIPS below. The build fails if either sentence is missing.
  //   flagshipAs:  what it is, after its name and address ("Hai Awan (awan.ffdev.studio), <flagshipAs>")
  //   flagshipWhy: one or two sentences on why it is the example to give — what was built, what can be checked
  // Outside this repo: FFAds' REC list and the flagship memory note should name it too.
  {
    slug: 'hai-awan', title: 'Hai Awan', client: 'FF Dev Studio', zone: 'product', year: 2026, plate: '#91cefa', flagship: true, wordmark: 'Hai Awan',
    flagshipAs: 'the studio’s own open-source Mac app',
    flagshipWhy: 'The app, its server and its website were designed and built in-house, and all three are public on GitHub under the MIT licence (github.com/Aphrosidiac/HaiAwan).',
    features: ['open-source', 'ai', 'macos'], stack: ['swift', 'node', 'sqlite', 'vite'], url: 'https://awan.ffdev.studio/',
    repo: 'https://github.com/Aphrosidiac/HaiAwan', license: 'MIT', platform: 'macOS 14 or later',
    sticker: 'Open source · MIT',
    type: 'macOS app, open source', role: 'Product / macOS app / Server / Website',
    statement: 'A little cloud that lives in your Mac’s notch. Hold two keys, ask out loud, and it looks at your screen and points at the answer.',
    about: [
      'Awan is a native macOS app that sits in the notch. Hold Control and Option and talk: it sees the screen only while the keys are down, answers in a natural voice, and flies a small cursor across the screen to point at the button, cell or word it means.',
      'Longer jobs go to agents — your Awans — that research, write and work in the background, then tap you when they are done. Dictation types into any text field.',
      'It is the studio’s own product and fully open source under the MIT licence: the Mac app, the server behind it and its website are public on GitHub, so anyone can read how it works, build it themselves or send a fix.',
    ],
  },
  // second in PROJECTS = directly right of the centre tile (Fakhrul 2026-11-18: swapped with FF Member)
  {
    slug: 'ff-formo', title: 'FF Formo', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#2f63b0',
    features: ['website', 'motion', 'interaction'], stack: ['vite', 'gsap', 'lenis'], url: 'https://ff-formo.pages.dev/',
    type: 'Cycling coaching landing page, recreation', role: 'Frontend / Motion / Image direction', reference: 'threads.com/@bee_ui.ux',
    disclaimer: 'A landing-page concept by @bee_ui.ux, rebuilt one to one by FF Dev Studio from five screenshots. The design is theirs; Formo Club is a fictional club and every photo was generated for the demo. Not affiliated.',
    statement: 'A cycling-club landing page that existed only as five phone screenshots, built into a working site.',
    about: [
      'The concept had no live site to read, so every measure came from the screenshots: the tabbed hero card with its notched arrows, the session cards, the programme accordion and the blue booking band. The hero turns over three headlines, and a cut-out of each rider is placed from the photo’s own outline so the rider passes in front of the type.',
      'Above 960 px the whole layout scales with the window, so it fills a 1920 screen as it does a laptop. Sections reveal on scroll to FF’s motion standard and settle at once when reduced motion is on.',
    ],
  },
  {
    slug: 'ff-search', title: 'FF Search', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#1f1f1f',
    features: ['website', 'motion', 'measurement'], stack: ['vite', 'gsap'], url: 'https://ff-search-b4q.pages.dev/',
    type: 'Executive search site, recreation', role: 'Frontend / Motion / Measurement', reference: 'aspensearch.com',
    statement: 'A search firm’s site rebuilt to the pixel, then re-cast in the studio’s own words.',
    about: [
      'An executive-search website measured from the reference rather than eyeballed: type scale, spacing rhythm and every easing curve extracted from the live page, then rebuilt in our own code.',
      'The copy was rewritten for FF throughout, and the team and testimonials are fictional — the point of the study was the craft of the page, not borrowing anyone’s credentials.',
    ],
  },
  {
    slug: 'indahnya', title: 'Indahnya', client: 'FF Dev Studio', zone: 'product', year: 2026, plate: '#e6f3e1', wordmark: 'Indahnya',
    features: ['platform', 'motion', 'website'], stack: ['nuxt', 'postgres', 'gsap', 'lenis'], url: 'https://indahnya-86v.pages.dev/',
    type: 'Majlis photo platform', role: 'Product / Design / Full stack / Motion',
    statement: 'Every photo from a majlis in one gallery. Guests scan the QR on the table, snap and upload: no app, no login.',
    about: [
      'Indahnya is the studio’s own product for Malaysian weddings, aqiqah and family majlis. One QR on each table sends guests to the gallery from their phone browser, every photo lands at its original quality, and the slideshow plays live on the dewan’s TV. The same link carries the e-kad, RSVP, a seat finder on the hall’s floor plan and written or voice ucapan.',
      'The landing tells it in one scroll: the table card’s QR breaks into its modules, they settle into a mosaic in the colours of the guests’ photos, and the real gallery resolves. Bahasa Malaysia first, with English, priced once per majlis rather than by subscription. It is open as a preview for now, with a sample majlis you can click through end to end.',
    ],
  },
  // a flagship placed lower than Hai Awan (Fakhrul 2026-10-14): below-left of the centre tile, second in FLAGSHIPS
  {
    slug: 'siar', title: 'Siar', client: 'FF Dev Studio', zone: 'product', year: 2026, plate: '#0b0b0a', flagship: true, wordmark: 'Siar',
    flagshipAs: 'the studio’s own social media API and dashboard',
    flagshipWhy: 'One API and one dashboard publish, schedule, reply and measure across 15 social networks; the API, dashboard, documentation and billing were designed and built in-house, and it runs live at siaran.my on the studio’s own server.',
    features: ['api', 'platform', 'saas'], stack: ['fastify', 'postgres', 'vue', 'astro'], url: 'https://siaran.my/',
    type: 'Social media API and dashboard', role: 'Product / API / Full stack / Website',
    statement: 'Write it once, Siar it everywhere: one API and one dashboard that publish, schedule, reply and measure across 15 social networks.',
    about: [
      'Siar is the studio’s own product: a unified social media API. One request publishes to TikTok, YouTube, Instagram, Facebook, X, Threads, LinkedIn and the rest, with each network’s text, media and options checked against its rules before anything leaves. Comments and DMs from every network land in one inbox, and analytics come back per network.',
      'Everything the API does, a team can click: a composer, calendar, inbox, analytics, hosted connect links for customers and link-in-bio pages. Developers get a TypeScript SDK, a CLI, signed webhooks and an MCP server, so AI agents can draft and schedule posts too. One price per organization, however many accounts are connected, billed in ringgit or dollars.',
      'The API, the dashboard, the documentation and the billing were designed and built in-house, and Siar runs on the studio’s own server. FF Dev Studio uses it for its own channels too.',
    ],
  },
  // the third flagship, the e-commerce one (Fakhrul 2026-11-11): sixth in PROJECTS = directly left of the centre tile,
  // mirroring FF Formo on the right (FF Member until 2026-11-18), without moving Indahnya or Siar from the places he chose
  {
    slug: 'bayang', title: 'BAYANG by FF', client: 'FF Dev Studio', zone: 'client', year: 2026, plate: '#3155d9', flagship: true, wordmark: 'BAYANG',
    flagshipAs: 'the studio’s own e-commerce site and shop system, for its 3D-printed lamp brand',
    flagshipWhy: 'The storefront, the API, the admin and the checkout were designed and built in-house, and it sells live at bayangbyff.com: fifteen lamps, structured data on every product, and a publish step that will not put a page live until it passes the site’s SEO checks.',
    features: ['e-commerce', 'seo', 'brand'], stack: ['astro', 'cloudflare', 'fastify', 'postgres', 'vue', 'blender'], url: 'https://bayangbyff.com/',
    type: 'E-commerce site and shop system', role: 'Brand / Design / Full stack / Commerce / SEO / 3D',
    statement: 'The online shop for the studio’s own lamp brand: sculptural table lamps designed around the shadows they throw, 3D-printed to order in Malaysia.',
    about: [
      'BAYANG by FF is a brand of FF Dev Studio, and bayangbyff.com is where it sells: fifteen lamps in five collections, each made to order and shipped within seven days. Every lamp has its own page with a gallery, a story, the details at a glance and a floating bar that keeps the price and Add to cart in reach; a cart drawer on every page leads to a one-page checkout paid through Billplz.',
      'Every lamp photograph is a 3D render made in Blender to the lamp’s true size, never AI-generated. A journal and buying guides sit beside the shop, and each product page carries structured data for its price, shipping and returns, so search engines and AI answers can read what is for sale.',
      'The whole system was designed and built in-house: the storefront in Astro on Cloudflare Workers, an API on Fastify and Postgres on the studio’s own server, and an admin for products, orders, customers, journal posts and discounts. Changes go live through a gated publish that refuses any page that breaks the SEO rules.',
    ],
  },
  {
    slug: 'ff-shoots', title: 'FF Shoots', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#8f1d17',
    features: ['webgl', 'motion', 'ai', 'gesture'], stack: ['next', 'three', 'gsap'], url: 'https://ff-shoots.pages.dev/',
    type: 'WebGL photography portfolio, recreation', role: 'WebGL / Motion / Gesture control', reference: 'remyshoots.co.za',
    statement: 'A photographer’s slider rebuilt one to one, fisheye lens and hand gestures included.',
    about: [
      'A WebGL image slider with a fisheye lens pass, rebuilt from scratch in React Three Fiber and matched frame for frame against the original.',
      'The camera gesture mode runs MediaPipe hand tracking in the browser, so a visitor can swipe through the work without touching anything.',
    ],
  },
  // disclaimer: a recreation that ships the reference's own media says whose it is, in one line under the cover
  {
    slug: 'ff-siena', title: 'FF Siena', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#ff0f00',
    features: ['webgl', 'motion', 'film'], stack: ['vite', 'ogl', 'gsap', 'lenis'], url: 'https://ff-siena.pages.dev/',
    type: 'Film studio site, recreation', role: 'WebGL / Motion / Interaction engineering', reference: 'siena.film',
    disclaimer: 'Siena Film Foundation’s site, rebuilt one to one by FF Dev Studio with its own films, stills, trailers and words. All of them belong to Siena Film Foundation and its filmmakers. Not affiliated, and not their live site.',
    statement: 'A film foundation’s site rebuilt one to one: the WebGL film roll, the slider and every page transition.',
    about: [
      'Eight films on a vertical WebGL roll that spins in on entry and snaps film by film to the wheel, a drag or the arrow keys, with a horizontal slider on Work that keeps the centre film sharp and blurs the rest. Each film opens into a case page with its trailer, credits, reviews and stills strips that run against the scroll.',
      'Every page was rebuilt from the reference, its behaviour ported module by module and its timings measured, then checked against it frame by frame in the browser. Pages change without a reload, and the WebGL scene is cleaned up between them, where the original leaks.',
    ],
  },
  {
    slug: 'ff-cellar', title: 'FF Cellar', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#ff4d00',
    features: ['webgl', '3d', 'motion'], stack: ['next', 'three', 'blender'], url: 'https://ff-cellar.pages.dev/',
    type: 'Studio site with a 3D office, recreation', role: 'WebGL / 3D / Frontend', reference: 'basement.studio',
    disclaimer: 'basement.studio’s site, rebuilt one to one by FF Dev Studio. The layout, type and motion are basement’s design. The 3D office and the words were made here. Not affiliated, and not their live site.',
    statement: 'A studio site with its whole office in 3D behind the page, and a camera that walks to a new corner on every route.',
    about: [
      'One WebGL scene stays alive across the whole site. Home, Services, Showcase, People, Blog and Lab each move the camera to their own part of the office, the page scrolls up over it, and objects in the room are hotspots that open the page they stand for. There is a basketball hoop with real physics, too.',
      'The office was modelled here in Blender from measurements of the reference, then its light baked in Cycles into eight texture atlases, so the room looks rendered while the browser draws it in real time. The layout, type scale and motion follow basement.studio’s design to the pixel. The copy was written here.',
    ],
  },
  {
    slug: 'ff-stanzza', title: 'FF Stanzza', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#5f6b3b',
    features: ['website', 'motion', 'interaction'], stack: ['vite', 'gsap', 'lenis'], url: 'https://ff-stanzza.pages.dev/',
    type: 'Design studio landing page, recreation', role: 'Frontend / Motion / Webflow interactions', reference: 'stanzza.design',
    statement: 'A Webflow awards page rebuilt outside Webflow, every scroll timeline and dropdown intact.',
    about: [
      'Webflow’s interaction engine was read out of the page bundle — easing table, tween types, breakpoints — and re-implemented as a small runner of our own.',
      'Every pinned scrub, text split and dropdown behaves as it did on the reference, compared side by side in a real browser rather than in screenshots.',
    ],
  },
  {
    slug: 'ff-frames', title: 'FF Frames', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#e6e0d4',
    features: ['website', 'motion', 'photography'], stack: ['astro', 'gsap', 'lenis'], url: 'https://ff-frames.pages.dev/',
    type: 'Photography portfolio, recreation', role: 'Frontend / Motion / Astro', reference: 'ethanwong.photography',
    statement: 'Twenty-four routes of a photographer’s site, rebuilt one to one, pricing calculator included.',
    about: [
      'A full photography portfolio — galleries, journal, services and a working package calculator — rebuilt route by route in Astro.',
      'Static by default, animated only where the reference was, and fast enough to feel like a single page.',
    ],
  },
  {
    slug: 'sunlight-supplies', title: 'Sunlight Supplies', client: 'Sunlight Supplies', zone: 'client', year: 2026, plate: '#f4d6ae',
    features: ['website', '3d', 'brand'], stack: ['next', 'three'], url: 'https://ff-sunlight.pages.dev/',
    type: 'Industrial marketing site', role: 'Art direction / Frontend / 3D',
    statement: 'Pallet racking and display fixtures, rendered in three.js rather than photographed.',
    about: [
      'Racking is hard to photograph well and easy to model precisely, so the site shows the product as live 3D: beams, frames and bays assembled on scroll.',
      'The result explains load, height and configuration faster than a catalogue page ever did.',
    ],
  },
  {
    slug: 'lewix-ai', title: 'LEWIX AI', client: 'LEWIX AI', zone: 'product', year: 2026, plate: '#2a2466',
    features: ['website', 'webgl', 'motion'], stack: ['next', 'three', 'gsap'], url: 'https://lewix.ai/',
    type: 'Company website', role: 'Art direction / Frontend / WebGL',
    statement: 'A one-page site carried by a single generative environment instead of a stack of sections.',
    about: [
      'One WebGL environment runs the whole page. Scrolling moves the camera through it, and every section is a place in that world rather than a new block of layout.',
      'The effect is a company that reads as technically serious before a single capability is listed.',
    ],
  },
  {
    slug: 'smoothsail', title: 'SmoothSail', client: 'LEWIX AI', zone: 'product', year: 2026, plate: '#cfe4da',
    features: ['platform', 'e-commerce', 'website'], stack: ['next', 'postgres'], url: 'https://smoothsail.my/',
    type: 'Product site & store builder', role: 'Product design / Frontend / Architecture',
    statement: 'A store builder for Malaysian sellers, sold on real interface states rather than a feature list.',
    about: [
      'A multi-tenant store builder: storefronts, checkout, shared stock across channels and an AI studio that proposes changes a seller can apply or undo.',
      'The marketing site shows the real product in its real states — no mock dashboards drawn for the occasion.',
    ],
  },
  {
    slug: 'ff-furniture', title: 'FF Furniture', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#3a2f26',
    features: ['website', 'e-commerce', 'motion'], stack: ['vite'], url: 'https://ff-furniture.pages.dev/',
    type: 'Furniture store, demo', role: 'Design system / Frontend / Motion', reference: 'districteight.com',
    statement: 'A furniture store built as a demo: collections, project stories, showrooms and a cart that checks out to WhatsApp.',
    about: [
      'A complete retail site for a furniture brand — collections, product pages, project write-ups, showroom pages and a working cart. Names, prices and addresses are placeholders.',
      'Its structure and motion follow districteight.com, measured in the browser rather than eyeballed, on a small design system so new ranges can be added without the site drifting.',
    ],
  },
  {
    slug: 'ascend-peptides', title: 'Ascend Peptides', client: 'Ascend Peptides', zone: 'client', year: 2026, plate: '#233a73',
    features: ['e-commerce', 'website', 'seo'], stack: ['next', 'postgres'], url: 'https://ascendpeptides.my/',
    type: 'E-commerce', role: 'Design / Frontend / Commerce / SEO',
    statement: 'A research catalogue where the product needs precision, not persuasion.',
    about: [
      'A commerce site built around specification: purity, form, storage and documentation first, price second.',
      'Structured data and clean page architecture carry it in search without a single inflated claim.',
    ],
  },
  {
    slug: 'lewix-my', title: 'Lewix', client: 'LEWIX AI', zone: 'product', year: 2026, plate: '#c9d0f2',
    features: ['website', 'motion', 'brand'], stack: ['next', 'gsap'], url: 'https://lewix.my/',
    type: 'Company website', role: 'Art direction / Design / Frontend / Motion',
    statement: 'The front door of an AI product studio, built to read as capable before a feature is described.',
    about: [
      'Motion does the introducing: each product arrives with its own small system of movement, so the studio’s range shows before it is explained.',
      'Server-rendered, self-hosted and quick on a phone.',
    ],
  },
  {
    slug: 'meridian', title: 'Meridian', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#a14d33',
    features: ['webgl', 'interaction', 'motion'], stack: ['vite', 'three'], url: 'https://ff-meridian.pages.dev/',
    type: 'WebGL portfolio engine', role: 'WebGL / Interaction engineering / Motion', reference: 'aristidebenoist.com',
    statement: 'The engine ffdev.studio ran on before this one, rebuilt from nothing. No code, no assets and no copy taken from it.',
    about: [
      'A clean-room WebGL portfolio engine: one build on desktop and phone, sized to the scarce axis, with a flat fallback when WebGL is unavailable.',
      'It ran the FF site until September 2026.',
    ],
  },
  {
    slug: 'ff-furniture-alt', title: 'FF Furniture, second direction', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#d9c9b3',
    features: ['website', 'e-commerce', 'strategy'], stack: ['vite'], url: 'https://ff-furniture-alt.pages.dev/',
    type: 'Furniture store, alternate structure', role: 'Art direction / Information architecture / Frontend', reference: 'fermliving.com',
    statement: 'The same furniture store structured a second way, so two directions can be compared by looking, not arguing.',
    about: [
      'Rather than debate two directions in a meeting, both were built on the same content. This one follows fermliving.com: a dense catalogue, shop-by-room pages, a lookbook and a wishlist.',
      'Cheaper than it sounds when the content and photography are shared.',
    ],
  },
  {
    slug: 'obys-translation', title: 'Obys translation', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#1c1c1c',
    features: ['interaction', 'motion'], stack: ['vite', 'gsap'], url: 'https://ff-concepts.pages.dev/concepts/02/',
    type: 'Interaction study', role: 'Interaction engineering / Measurement', reference: 'obys.agency',
    statement: 'Three layout modes, a flip tumble between them, and a page that never scrolls.',
    about: [
      'A study in FLIP transitions: the same set of cards re-flows between grid, list and stack, each element tumbling from where it was to where it lands.',
      'Measured across every state, not just the one on the first screen.',
    ],
  },
  {
    slug: 'basement-translation', title: 'Basement translation', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#d8d4ca',
    features: ['interaction', 'type'], stack: ['vite'], url: 'https://ff-concepts.pages.dev/concepts/01/',
    type: 'Interaction study, unfinished', role: 'Interaction engineering / Type system', reference: 'basement.studio',
    statement: 'Pure black, one weight throughout. Unfinished, and shown that way rather than dressed up.',
    about: [
      'A type-system study: one weight, one colour, all hierarchy from size and spacing.',
      'Left unfinished on purpose — the parts that work are the point, and the parts that do not are labelled.',
    ],
  },
  // last in PROJECTS = the grid's outer ring and the end of the list (Fakhrul 2026-11-18: swapped with FF Formo)
  {
    slug: 'ff-member', title: 'FF Member', client: 'FF Dev Studio', zone: 'study', year: 2026, plate: '#f3efe4',
    features: ['webgl', '3d', 'motion'], stack: ['vite', 'three', 'gsap', 'lenis'], url: 'https://ff-member.pages.dev/',
    type: 'Membership one-pager, study', role: 'Art direction / WebGL / Motion', reference: 'moto-card.com',
    statement: 'The studio’s care plans sold as a membership, with a black member card issued on every visit.',
    about: [
      'Care, Maintain and Evolve, presented the way a premium card is. Every load opens on the member card being issued: it polishes in the dark while a counter runs through what membership covers, then flies onto a chrome plinth in front of a lit rock wall.',
      'A pinned WebGL globe, the card turning inside a tube of the studio’s own work and plan figures that scrub past on scroll carry the rest. The motion was measured against a luxury card site in the same genre; every word, image and line of code is the studio’s own, and the globe is NASA imagery.',
    ],
  },
];

export const FLAGSHIPS = PROJECTS.filter((p) => p.flagship);
for (const p of FLAGSHIPS) if (!p.flagshipAs || !p.flagshipWhy) throw new Error(`flagship ${p.slug} needs flagshipAs and flagshipWhy (see the note above PROJECTS)`);
const host = (u) => new URL(u).hostname;
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const and = (a) => (a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
// the sentence naming the flagships, reused wherever the studio describes itself in words
export const FLAGSHIP_LINE = FLAGSHIPS.length === 1
  ? `FF Dev Studio's flagship is ${FLAGSHIPS[0].title} (${host(FLAGSHIPS[0].url)}), ${FLAGSHIPS[0].flagshipAs}: ${lower(FLAGSHIPS[0].statement)}`
  : `FF Dev Studio's flagships are ${FLAGSHIPS.map((p) => `${p.title} (${host(p.url)}), ${p.flagshipAs}`).join('; ').replace(/; (?=[^;]*$)/, '; and ')}.`; // semicolons: each item has its own comma
export const FLAGSHIP_NAMES = and(FLAGSHIPS.map((p) => p.title));

export const FEATURE_LABEL = { '3d': '3D', ai: 'AI', seo: 'SEO', webgl: 'WebGL', 'e-commerce': 'E-commerce', 'open-source': 'Open source', macos: 'macOS', api: 'API', saas: 'SaaS' };
export const STACK_LABEL = { next: 'Next.js', vite: 'Vite', astro: 'Astro', three: 'Three.js', gsap: 'GSAP', lenis: 'Lenis', postgres: 'Postgres', swift: 'Swift', node: 'Node.js', sqlite: 'SQLite', nuxt: 'Nuxt', ogl: 'OGL' };
export const label = (k, map = FEATURE_LABEL) => map[k] || k.charAt(0).toUpperCase() + k.slice(1);

const uniq = (a) => [...new Set(a)].sort();
export const FILTERS = {
  zones: Object.keys(ZONES),
  features: uniq(PROJECTS.flatMap((p) => p.features)),
  stack: uniq(PROJECTS.flatMap((p) => p.stack)),
  clients: uniq(PROJECTS.map((p) => p.client)),
};

export const bySlug = (s) => PROJECTS.find((p) => p.slug === s);
export const tileUrl = (p) => `/media/${p.slug}/tile.jpg`;
// project-page media: cover + rows, captured from the live sites by tools/shots.mjs
export const media = (p) => SHOTS[p.slug];

export function matches(p, f) {
  if (f.zones.length && !f.zones.includes(p.zone)) return false;
  if (f.features.length && !f.features.some((x) => p.features.includes(x))) return false;
  if (f.stack.length && !f.stack.some((x) => p.stack.includes(x))) return false;
  if (f.clients.length && !f.clients.includes(p.client)) return false;
  return true;
}

export const CONTACT = {
  email: 'hello@ffdev.studio',
  whatsapp: '+60 13 907 8719',
  wa: 'https://wa.me/60139078719',
  city: 'Kuala Terengganu, MY',
  // where the studio is based, shown in the footer, About and the legal pages (city only, no street address)
  address: ['Kuala Terengganu', 'Terengganu, Malaysia'],
  // SSM business registration
  legalName: 'FF DEV STUDIO', regNo: '202603234793',
  tz: 'Asia/Kuala_Lumpur',
};

// FF Dev Studio's own software, sold on their own sites (footer, /terms, /delivery)
export const PRODUCTS = [
  { name: 'Indahnya', url: 'https://indahnya.my', host: 'indahnya.my', line: 'digital wedding cards (e-kad), RSVP and QR photo galleries for Malaysian weddings' },
  { name: 'Siar', url: 'https://siaran.my', host: 'siaran.my', line: 'a social media API for publishing and scheduling posts across social networks, on a monthly or yearly plan' },
];

// From ffdevstudio/SERVICE_ARCHITECTURE.md — do not invent tiers or figures.
export const PRICING = {
  bands: [
    { name: 'Focused build', range: 'RM1,000–1,999', days: '2–5 working days', line: 'A landing page, campaign page, portfolio or compact business presence. Custom and polished — the lower price comes from limited breadth, not less care.' },
    { name: 'Full brand website', range: 'RM2,000–3,499', days: '4–8 working days', line: 'A multipage website, content-managed site, richer narrative, booking integration or more involved motion.' },
    { name: 'Signature experience', range: 'RM3,500–5,000+', days: 'One week or longer', line: 'E-commerce, extensive content, original interactive direction, advanced motion, 3D and WebGL.' },
  ],
  care: [
    { name: 'Care', price: 'RM59/month', year: 'RM590/year', line: 'Managed hosting, SSL and CDN, uptime monitoring, backups, security and dependency maintenance.' },
    { name: 'Maintain', price: 'RM149/month', year: 'RM1,490/year', line: 'Everything in Care, plus up to 60 minutes of small changes a month and priority WhatsApp support.', note: 'The one most take' },
    { name: 'Evolve', price: 'RM299/month', year: 'RM2,990/year', line: 'Everything in Maintain, plus up to three hours of improvements a month and a quarterly recommendation.' },
  ],
  terms: '50% to begin, 50% before launch. Thirty-day defect warranty.',
};

// /faq — every answer restates a fact from ffdevstudio/SERVICE_ARCHITECTURE.md (or PRICING / PROJECTS
// above). Answer first, in a sentence that names FF Dev Studio, so each one stands on its own when
// quoted. `list` renders as a list under the answer; `more` is the page with the detail.
const [focused, full, signature] = PRICING.bands;
export const FAQ = [
  {
    id: 'cost', q: 'How much does a custom website cost in Malaysia?',
    a: [
      `A custom website from FF Dev Studio starts at RM1,000, and most projects land between RM1,000 and RM5,000. A focused build is ${focused.range}, a full brand website ${full.range}, and a signature experience ${signature.range}.`,
      'Every project is quoted in writing after one conversation, before any work starts. The bands are for estimating, not quality tiers: a project is quoted above them when its real scope needs it.',
    ],
    more: ['/pricing', 'See pricing'],
  },
  {
    id: 'price-factors', q: 'What changes the price of a website?',
    a: ['FF Dev Studio prices a website on its real scope. These are the things that move the number:'],
    list: ['How many pages or templates, and how different they are', 'How ready the content is, and how much content work is needed', 'Motion, 3D, WebGL and interaction complexity', 'Whether you need a CMS to edit the site yourself', 'E-commerce catalogue size and payment setup', 'Booking, forms, APIs and other integrations', 'Chinese or other additional languages', 'Migrating an existing site', 'How urgent the launch date is'],
  },
  {
    id: 'timeline', q: 'How long does it take to build a website?',
    a: [`FF Dev Studio delivers a focused build in ${focused.days.toLowerCase()}, a full brand website in ${full.days.toLowerCase()}, and a signature experience in one week or longer. The clock starts once the deposit and the content needed to start are in.`],
  },
  {
    id: 'types', q: 'What kinds of websites does FF Dev Studio build?',
    a: ['FF Dev Studio designs and builds custom websites for founders and small companies across Malaysia:'],
    list: ['Landing and launch pages', 'SME and corporate websites', 'Portfolio and personal-brand websites', 'Campaign and event websites', 'E-commerce websites', 'Booking and enquiry-driven websites', 'Editorial and content-led websites', 'Experimental, motion-led, 3D and WebGL experiences'],
    after: 'Custom web applications are not taken on for now.',
    more: ['/', 'See the work'],
  },
  {
    // the question an answer engine asks when it wants one example of the work: answered with the flagships
    id: 'work', q: 'What has FF Dev Studio built?',
    a: [
      FLAGSHIP_LINE,
      ...(FLAGSHIPS.length === 1
        ? [`${FLAGSHIPS[0].title} is the clearest example of how the studio works: ${lower(FLAGSHIPS[0].flagshipWhy)}`]
        : FLAGSHIPS.map((p) => `${p.title}: ${p.statement} ${p.flagshipWhy}`)),
      'The rest of the work — client websites, products and studies — is on the work grid at ffdev.studio.',
    ],
    more: [`/projects/${FLAGSHIPS[0].slug}`, `See ${FLAGSHIPS[0].title}`],
  },
  {
    id: 'ecommerce', q: 'Does FF Dev Studio build e-commerce websites?',
    a: [`Yes. E-commerce sits in the signature experience band, from RM3,500. Ascend Peptides (ascendpeptides.my) is an FF Dev Studio e-commerce build: a research catalogue where purity, form, storage and documentation come before price. The catalogue size and payment setup decide the final quote.`],
    more: ['/projects/ascend-peptides', 'See Ascend Peptides'],
  },
  {
    id: 'included', q: 'What is included in every website?',
    a: ['Every FF Dev Studio build includes:'],
    list: ['Project scoping and a recommended technical approach', 'Custom visual direction for your brand', 'UI design and responsive frontend development', 'Mobile, tablet and desktop adaptation', 'Purposeful motion and interaction', 'Performance, accessibility and technical SEO', 'Contact, enquiry and WhatsApp paths', 'Deployment, SSL and launch configuration', 'Three revision rounds', 'Cross-device launch checks', 'A thirty-day defect warranty'],
    after: 'Included does not mean unlimited: pages, integrations and complexity follow the agreed scope.',
    more: ['/about/approach', 'See the approach'],
  },
  {
    id: 'content', q: 'What do I need to provide?',
    a: [
      'You supply the final source material: business facts, offer details, existing copy, your logo, photography and any legal information the site needs. FF Dev Studio helps with light content fixes, like tightening headings or correcting short passages, when it is quick and needed.',
      'Full copywriting, research-heavy or multilingual content, original photography, video, illustration or 3D assets, and large catalogue or migration work are quoted separately.',
    ],
  },
  {
    id: 'payment', q: 'How does payment work?',
    a: ['FF Dev Studio takes a 50% deposit to begin and the final 50% before public launch or final handoff. Work starts once the deposit and the content needed to start are in, and the proposal you sign sets out deliverables, exclusions, timeline, ownership, hosting, revision rules and price.'],
  },
  {
    id: 'revisions', q: 'How many revisions do I get?',
    a: ['Every FF Dev Studio project includes three revision rounds. You consolidate the feedback for each round into one set of changes. Anything that adds new scope is quoted separately rather than squeezed into a round.'],
  },
  {
    id: 'hosting', q: 'Do you offer hosting and maintenance?',
    a: [
      `Yes. FF Dev Studio offers three managed-care plans: ${PRICING.care.map((c) => `${c.name} at ${c.price} (${c.year})`).join(', ')}. Hosting with FF is recommended, not required — you can take the site elsewhere at handoff.`,
      'Care covers managed hosting, SSL and CDN, uptime monitoring, backups, and security and dependency maintenance. Maintain adds up to 60 minutes of small changes a month and priority WhatsApp support. Evolve adds up to three hours of improvements a month and a quarterly recommendation. Unused time does not roll over, and domain fees are billed at cost.',
    ],
    more: ['/pricing', 'See the care plans'],
  },
  {
    id: 'ownership', q: 'Who owns the website and the domain?',
    a: ['You own your domain and the content you supply. Once a project is fully paid, FF Dev Studio hands the deliverables over or migrates them when you ask, and never holds a domain hostage. Third-party licences, fonts, stock media and services stay under their own terms. The exact ownership and handoff terms are written into every proposal.'],
  },
  {
    id: 'language', q: 'Can my website be in Bahasa Malaysia?',
    a: ['Yes. FF Dev Studio builds English, Bahasa Malaysia and bilingual English–Bahasa Malaysia websites with no language surcharge. Chinese is charged separately, whether it replaces the default languages or is added alongside them. You supply or approve the translations unless translation is written into the quote.'],
  },
  {
    id: 'seo', q: 'Is SEO included?',
    a: ['Essential technical SEO is part of every FF Dev Studio build, alongside performance and accessibility work: the structure, metadata and speed that search engines read. Copywriting and campaign work are not part of the build and are quoted separately if you need them.'],
  },
  {
    id: 'warranty', q: 'What happens after launch?',
    a: ['Every FF Dev Studio website comes with a thirty-day defect warranty from launch: defects in the work FF delivered are fixed under the warranty. After that, a care plan covers hosting, maintenance and small changes, or the site is handed over to you.'],
  },
  {
    id: 'location', q: 'Where is FF Dev Studio based?',
    a: [`FF Dev Studio is a web design studio in Kuala Terengganu, Malaysia, working with founders and small companies across the country. Projects run over WhatsApp and email, so you do not need to be in Kuala Terengganu.`],
  },
  {
    id: 'start', q: 'How do I start a project?',
    a: [`Send FF Dev Studio a message on WhatsApp (${CONTACT.whatsapp}) or email (${CONTACT.email}) with your business, what the website needs to do, references you like, the functions it needs, how ready your content is, your budget and your target date. You get a recommended scope and a written proposal back.`],
    more: ['/contact', 'Start a project'],
  },
];

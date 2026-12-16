// =====================================================================
//  SITE DATA: edit this file to update business details & page copy.
//  Anything in [SQUARE BRACKETS] is a placeholder that needs real data.
// =====================================================================

const site = {
  name: 'Ph Plumbing & Heating Services Ltd',
  shortName: 'Ph Plumbing & Heating',
  url: 'https://www.phplumbingandheating.co.uk', // [CONFIRM live domain]
  phoneDisplay: '07989 910252',
  phoneTel: '+447989910252',
  whatsapp: 'https://wa.me/447989910252?text=' + encodeURIComponent('Hi Ph Plumbing & Heating, I need some help with '),
  email: 'phutchins07@gmail.com',
  street: 'Orchard Hill',
  locality: 'Yealmpton',
  town: 'Plymouth',
  county: 'Devon',
  postcode: '[CONFIRM POSTCODE]', // e.g. PL8 2xx, must match Google Business Profile exactly
  geo: { lat: 50.3555558, lng: -3.9752576 },
  hoursText: 'Mon–Fri 9:00am–7:00pm',
  hours: [
    ['Monday', '9:00am – 7:00pm'], ['Tuesday', '9:00am – 7:00pm'], ['Wednesday', '9:00am – 7:00pm'],
    ['Thursday', '9:00am – 7:00pm'], ['Friday', '9:00am – 7:00pm'], ['Saturday', 'Closed'], ['Sunday', 'Closed'],
  ],
  companyNumber: '[CONFIRM COMPANY NUMBER]',
  gasSafe: '[CONFIRM Gas Safe Reg No.]',
  yearsTrading: '[CONFIRM YEARS TRADING]',
  googleRating: '[ADD GOOGLE ★ RATING]',
  googleReviewsUrl: '#', // [ADD Google Business Profile review link]
  ownerName: '[ADD OWNER NAME]',

  // ---- Feature toggles ----
  showTopBanner: true, // "Leak or no heating? Call now" banner. Set false to switch off.
  showPlaceholders: true, // highlights [PLACEHOLDERS] in yellow. Set false before launch.
};

// Shown in footer / schema / "areas" lists
const allAreas = ['Yealmpton', 'Plymouth', 'Plympton', 'Plymstock', 'Ivybridge', 'Newton Ferrers', 'Noss Mayo', 'Brixton', 'Wembury', 'Modbury', 'South Hams'];

// ---------------------------------------------------------------------
//  SERVICES (each becomes /services/<slug>/)
// ---------------------------------------------------------------------
const services = [
  {
    slug: 'leak-detection',
    name: 'Leak Detection',
    icon: 'search',
    card: 'Hidden leak? We trace it to the source without ripping up your floors.',
    title: 'Leak Detection Plymouth & Yealmpton | Ph Plumbing & Heating',
    meta: 'Hidden leak, damp patch or rising water bill? Accurate leak detection in Plymouth, Yealmpton & the South Hams. Found and fixed with minimal disruption. Free quotes.',
    h1: 'Leak Detection in Plymouth & Yealmpton',
    lead: 'A damp patch, a hissing pipe or a water bill that keeps creeping up usually means a hidden leak. We track it down to the source and fix it properly, without pulling your home apart to find it.',
    problems: [
      'Damp patches or staining on walls, ceilings or floors',
      'Water meter still moving when every tap is off',
      'Boiler pressure that keeps dropping',
      'Musty smells, mould or lifting flooring',
      'Warm spots on the floor (a possible heating pipe leak)',
      'Sound of running water when nothing is on',
    ],
    approach: [
      ['Listen & assess', 'We ask the right questions, check your meter and system pressure, and narrow down where the water is going.'],
      ['Trace the source', 'Using professional-grade detection equipment, we pinpoint the leak so we only open up what is needed.'],
      ['Fix it properly', 'We repair the leak with quality parts and test the system, so it stays fixed.'],
      ['Leave it tidy', 'We clean up after ourselves and talk you through what we found and anything to keep an eye on.'],
    ],
    benefits: ['Far less damage than “trial and error” digging', 'Clear explanation of what caused it', 'Repair and testing in the same visit wherever possible', 'Fully insured work'],
    faqs: [
      ['How do I know if I have a hidden leak?', 'Turn off every tap and appliance, then check your water meter. If it is still moving, water is escaping somewhere. Dropping boiler pressure, damp patches and unexplained high bills are other common signs.'],
      ['Will you have to lift my floors?', 'Our aim is to locate the leak precisely before anything is opened up, so any access needed is kept as small as possible.'],
      ['Can you help with an insurance claim?', 'We can give you a clear written description of what we found and what we repaired, which your insurer may ask for. [CONFIRM: do you provide formal trace & access reports?]'],
    ],
    photo: 'Engineer using leak detection equipment on a wall or floor',
  },
  {
    slug: 'blocked-pipes-drains',
    name: 'Blocked Pipes & Drains',
    icon: 'drain',
    card: 'Slow sinks, gurgling plugholes or a blocked toilet, cleared fast and cleanly.',
    title: 'Blocked Drains & Pipes Plymouth | Ph Plumbing & Heating',
    meta: 'Blocked sink, toilet, shower or drain in Plymouth or Yealmpton? We clear blockages quickly and cleanly and find out what caused them. Free, no-obligation quotes.',
    h1: 'Blocked Pipes & Drains Cleared in Plymouth',
    lead: 'Water that won’t drain away is more than annoying; left alone, it can lead to leaks, smells and damage. We clear the blockage, find out why it happened, and help stop it coming back.',
    problems: [
      'Sinks, baths or showers draining slowly',
      'Toilet that won’t flush or keeps backing up',
      'Gurgling noises from plugholes',
      'Bad smells from drains or waste pipes',
      'Water pooling around outside gullies',
      'Recurring blockages that keep returning',
    ],
    approach: [
      ['Find the blockage', 'We work out exactly where the problem is, whether it is a single trap or further down the run.'],
      ['Clear it cleanly', 'Using the right tools for the job, we clear the pipe without making a mess of your home.'],
      ['Check the cause', 'Grease, wipes, limescale or a poorly laid pipe? We tell you what caused it.'],
      ['Prevent a repeat', 'Where needed we repair or adjust pipework so the same blockage does not come back.'],
    ],
    benefits: ['Quick, clean clearance', 'Honest advice on what caused it', 'Repairs to faulty pipework where needed', 'Domestic and commercial drains'],
    faqs: [
      ['Should I use chemical drain cleaner first?', 'We would avoid it. Harsh chemicals can damage older pipes and seals and are hazardous if we then need to open the pipe. Give us a call instead.'],
      ['Do you clear outside drains?', 'Yes, we can deal with blocked gullies and waste pipes around your property. [CONFIRM: depth/type of external drain work you take on]'],
      ['Why does my sink keep blocking?', 'Repeat blockages usually point to a build-up of grease or limescale, or a pipe without enough fall. We will find the cause rather than just clearing it again.'],
    ],
    photo: 'Clearing a blocked kitchen sink or outside drain',
  },
  {
    slug: 'emergency-plumbing',
    name: 'Emergency & Urgent Plumbing',
    icon: 'zap',
    card: 'Burst pipe or water where it shouldn’t be? Call and we’ll get it under control.',
    title: 'Emergency Plumber Plymouth & Yealmpton | Ph Plumbing & Heating',
    meta: 'Burst pipe, major leak or no water? Urgent plumbing help across Plymouth, Yealmpton & the South Hams. Call 07989 910252 for fast, reliable help.',
    h1: 'Urgent & Emergency Plumbing in Plymouth',
    lead: 'A burst pipe or a leak coming through the ceiling needs sorting now, not next week. Call us and we’ll talk you through making it safe, then get there as quickly as we can to fix it properly.',
    problems: [
      'Burst or split pipes',
      'Water coming through a ceiling or light fitting',
      'Leaking tank, cylinder or radiator',
      'No water at all',
      'Overflowing toilet or cistern that won’t stop',
      'Stopcock or isolation valve that won’t turn off',
    ],
    approach: [
      ['Call us first', 'Ring 07989 910252. If water is escaping, we’ll talk you through turning it off at the stopcock.'],
      ['Make it safe', 'We stop the leak and protect your home from further damage.'],
      ['Permanent repair', 'No temporary bodge: we fix the cause properly with quality parts.'],
      ['Peace of mind', 'We test everything and leave it clean, with honest advice on anything else we spot.'],
    ],
    benefits: ['Calm, practical help on the phone', 'Proper repair, not a patch job', 'Clear price before work starts', 'Fully insured'],
    faqs: [
      ['What should I do while I wait?', 'Turn off the water at your stopcock (often under the kitchen sink or where the pipe enters the house). If water is near electrics, switch off the electricity at the consumer unit if it is safe to do so.'],
      ['Do you offer out-of-hours callouts?', '[CONFIRM: emergency / out-of-hours availability and any callout charges.] Our normal hours are Monday to Friday, 9am to 7pm.'],
      ['How quickly can you get to me?', 'It depends on where you are and how busy we are. Call us and we’ll give you an honest time, not a vague promise.'],
    ],
    photo: 'Engineer repairing a burst or leaking pipe',
    urgentNote: true,
  },
  {
    slug: 'central-heating',
    name: 'Central Heating & Radiators',
    icon: 'flame',
    card: 'Cold radiators, noisy pipes or heating that won’t come on? Back to warm, fast.',
    title: 'Central Heating Repairs Plymouth | Ph Plumbing & Heating',
    meta: 'Central heating repairs, radiators, powerflushing and system upgrades in Plymouth, Yealmpton & the South Hams. Honest prices and free quotes.',
    h1: 'Central Heating Repairs in Plymouth & Yealmpton',
    lead: 'When the heating plays up it’s usually at the worst possible time. We diagnose the real fault, fix it properly and get your home warm again, with no guesswork and no surprise bills.',
    problems: [
      'Radiators cold at the top or bottom',
      'Some rooms warm, others freezing',
      'Banging, gurgling or kettling noises',
      'Leaking radiator valves',
      'Heating that won’t switch on or off',
      'Wanting new radiators, valves or controls',
    ],
    approach: [
      ['Diagnose properly', 'We test the system to find the actual cause, rather than swapping parts and hoping.'],
      ['Explain & price', 'You get a clear explanation and a price before any work starts.'],
      ['Repair or upgrade', 'From bleeding and balancing to replacing radiators, valves and pumps.'],
      ['Test & tidy', 'We check every room heats properly and leave your home as we found it.'],
    ],
    benefits: ['Radiator supply, fitting and moving', 'Valves, pumps and controls', 'Balancing for even heat throughout', 'Advice on running costs'],
    faqs: [
      ['Why is my radiator cold at the top?', 'That is usually trapped air, and bleeding the radiator often fixes it. If it keeps happening, there may be an underlying issue we should look at.'],
      ['Why is my radiator cold at the bottom?', 'This often points to sludge build-up in the system. A system clean can restore performance. [CONFIRM: do you offer powerflushing?]'],
      ['Can you move or add radiators?', 'Yes, we can add, replace or reposition radiators as part of a refurbishment or to improve comfort.'],
    ],
    photo: 'Fitting or bleeding a radiator in a customer’s home',
  },
  {
    slug: 'boiler-servicing-repair',
    name: 'Boiler Servicing & Repair',
    icon: 'boiler',
    card: 'Annual servicing and repairs to keep your boiler safe, efficient and reliable.',
    title: 'Boiler Servicing & Repair Plymouth | Ph Plumbing & Heating',
    meta: 'Boiler servicing and boiler repairs in Plymouth, Yealmpton & the South Hams. Keep your boiler safe, efficient and under warranty. Free quotes.',
    h1: 'Boiler Servicing & Repair in Plymouth',
    lead: 'A regular service keeps your boiler running safely and efficiently, and helps catch small problems before they become a cold-house emergency. If it has already broken down, we’ll find the fault and get it going again.',
    problems: [
      'Boiler not firing or showing a fault code',
      'No hot water, or water not getting hot enough',
      'Pressure dropping or too high',
      'Strange noises from the boiler',
      'Annual service due (often needed for the warranty)',
      'Pilot light or ignition problems',
    ],
    approach: [
      ['Book a visit', 'Call or send a quote request with your boiler make and model if you have it.'],
      ['Inspect & test', 'We check the boiler’s safety and performance and look for wear before it fails.'],
      ['Repair or service', 'Faults are diagnosed and repaired with quality parts, with a clear price agreed first.'],
      ['Clear report', 'We tell you exactly what we did and anything to keep an eye on.'],
    ],
    benefits: ['Helps keep your manufacturer warranty valid', 'Catches small faults early', 'Safer, more efficient running', 'Honest advice: repair vs replace'],
    faqs: [
      ['How often should my boiler be serviced?', 'Once a year is recommended by manufacturers, and it is usually a condition of the warranty.'],
      ['Are your engineers Gas Safe registered?', '[CONFIRM: Gas Safe registration number and which gas work you carry out. All gas work must be done by a Gas Safe registered engineer.]'],
      ['Which boiler brands do you work on?', '[CONFIRM: brands / manufacturer approvals, e.g. Worcester Bosch, Vaillant, Ideal, Baxi]'],
    ],
    photo: 'Engineer servicing a boiler',
    gasNote: true,
  },
  {
    slug: 'bathrooms-taps-toilets',
    name: 'Taps, Toilets & Showers',
    icon: 'shower',
    card: 'Dripping taps, running toilets and weak showers fixed properly, first time.',
    title: 'Tap, Toilet & Shower Repairs Plymouth | Ph Plumbing & Heating',
    meta: 'Dripping taps, running toilets, leaking showers and bathroom plumbing in Plymouth & Yealmpton. Quality repairs and installations. Free quotes.',
    h1: 'Taps, Toilets & Shower Repairs in Plymouth',
    lead: 'A dripping tap or a toilet that won’t stop running wastes water and money. We fix everyday bathroom and kitchen plumbing quickly and neatly, and we can fit new taps, toilets and showers too.',
    problems: [
      'Dripping or stiff taps',
      'Toilet that keeps running or won’t flush',
      'Leaking around the base of the toilet',
      'Weak or temperamental shower',
      'Leaking shower tray, valve or seals',
      'New taps, toilet, basin or shower to fit',
    ],
    approach: [
      ['Tell us the problem', 'Send a photo via WhatsApp or the quote form. It often helps us bring the right part.'],
      ['Clear price', 'We confirm the fix and price before starting.'],
      ['Neat repair or install', 'Quality parts, fitted properly, sealed and tested.'],
      ['Spotless finish', 'We leave your bathroom or kitchen clean and ready to use.'],
    ],
    benefits: ['Repairs and new installations', 'Kitchen and bathroom plumbing', 'Quality parts that last', 'Tidy, respectful engineers'],
    faqs: [
      ['Is a dripping tap worth fixing?', 'Yes. A steady drip can waste a surprising amount of water over a year, and it is usually a quick, inexpensive repair.'],
      ['Do you fit full bathrooms?', '[CONFIRM: do you carry out full bathroom installations, or plumbing only?]'],
      ['Can you supply the taps or toilet?', 'We can supply quality fittings or fit ones you have already bought, whichever you prefer.'],
    ],
    photo: 'Newly fitted tap, toilet or shower in a finished bathroom',
  },
  {
    slug: 'commercial-plumbing',
    name: 'Commercial Plumbing',
    icon: 'building',
    card: 'Reliable plumbing for offices, shops and landlords, with minimal disruption.',
    title: 'Commercial Plumber Plymouth | Offices, Shops & Landlords | Ph Plumbing',
    meta: 'Commercial plumbing and heating for offices, shops, hospitality and landlords in Plymouth & the South Hams. Reliable, insured, minimal disruption. Free quotes.',
    h1: 'Commercial Plumbing in Plymouth & the South Hams',
    lead: 'When something goes wrong at work, it costs you time and money. We keep offices, shops, hospitality venues and rental properties running, with clear communication, tidy work and as little disruption as possible.',
    problems: [
      'Washroom and toilet repairs',
      'Leaks and burst pipes on business premises',
      'Blocked sinks, urinals and waste pipes',
      'Kitchen and staff-room plumbing',
      'Heating and hot water problems',
      'Plumbing for refits and landlord properties',
    ],
    approach: [
      ['Quick response', 'Call or send the details. We’ll arrange a time that suits your business.'],
      ['Clear quote', 'A written price before work starts, so there are no surprises for your accounts.'],
      ['Minimal disruption', 'We work around your opening hours where possible and keep areas safe.'],
      ['Job sheet & invoice', 'Clear paperwork and card payments accepted.'],
    ],
    benefits: ['Offices, shops & hospitality', 'Landlords & letting agents', 'Fully insured', 'Card payments accepted'],
    faqs: [
      ['Do you work with landlords and letting agents?', 'Yes, we’re happy to work with landlords and agents on repairs and maintenance in rental properties.'],
      ['Can you work outside opening hours?', '[CONFIRM: availability for early/late or weekend commercial work.]'],
      ['Do you offer maintenance contracts?', '[CONFIRM: planned maintenance agreements for commercial clients?]'],
    ],
    photo: 'Engineer working in an office washroom or commercial kitchen',
  },
];

// Extra services shown on cards (no own page), link to closest page
const extraServiceCards = [
  { name: 'Burst & Leaking Pipes', icon: 'droplet', card: 'Stop the water, limit the damage and repair it properly, not with tape.', link: '/services/emergency-plumbing/' },
  { name: 'General Plumbing Repairs', icon: 'wrench', card: 'All the small jobs you’ve been putting off, done neatly by one reliable plumber.', link: '/services/' },
];

// ---------------------------------------------------------------------
//  AREAS (each becomes /areas/<slug>/)
// ---------------------------------------------------------------------
const areas = [
  {
    slug: 'yealmpton', name: 'Yealmpton',
    title: 'Plumber in Yealmpton | Local Plumbing & Heating | Ph Plumbing',
    meta: 'Your local plumber in Yealmpton. Leaks, blockages, heating and boiler repairs from a Yealmpton-based firm. Fully insured. Free quotes. Call 07989 910252.',
    h1: 'Your Local Plumber in Yealmpton',
    intro: 'Yealmpton is home. We’re based at Orchard Hill, so when you call us you’re calling a neighbour, not a national call centre. That means quicker visits, genuine local knowledge and a reputation we care about protecting.',
    local: 'From cottages in the village centre to newer homes on the edges, we know the kinds of properties around Yealmpton and the plumbing and heating quirks that come with them. Being on your doorstep, we can often fit in smaller jobs other firms won’t travel for.',
    nearby: ['Brixton', 'Newton Ferrers', 'Noss Mayo', 'Plymstock', 'Modbury'],
  },
  {
    slug: 'plymouth', name: 'Plymouth',
    title: 'Plumber in Plymouth | Plumbing & Heating Services | Ph Plumbing',
    meta: 'Reliable plumber in Plymouth for leaks, blocked drains, central heating, boiler repairs & commercial plumbing. Fully insured. Free quotes. Call 07989 910252.',
    h1: 'Trusted Plumber in Plymouth',
    intro: 'Need a plumber in Plymouth you can actually rely on? We cover homes and businesses across the city with the same promise: turn up when we say, fix it properly first time, and leave the place tidy.',
    local: 'Plymouth has everything from Victorian terraces to modern flats and busy commercial premises, and each brings its own plumbing challenges. Whether it’s a hidden leak, a blocked drain or a heating system that has seen better days, we’ve got the experience and equipment to sort it.',
    nearby: ['Plympton', 'Plymstock', 'Yealmpton', 'Ivybridge', 'Wembury'],
  },
  {
    slug: 'plympton', name: 'Plympton',
    title: 'Plumber in Plympton | Leaks, Heating & Boilers | Ph Plumbing',
    meta: 'Local plumber covering Plympton for leak detection, blocked pipes, heating and boiler work. Honest prices, fully insured, free quotes. Call 07989 910252.',
    h1: 'Local Plumber in Plympton',
    intro: 'We’re a short drive from Plympton and work in homes and businesses across the area. Whatever the problem, from a dripping tap to a heating system that won’t behave, you’ll get a clear price and a proper repair.',
    local: 'Plympton is a mix of older homes and big modern estates, and we work on both. Many problems we see, like radiators cold at the bottom or dropping boiler pressure, are quick to fix once they’re properly diagnosed.',
    nearby: ['Plymouth', 'Plymstock', 'Ivybridge', 'Yealmpton'],
  },
  {
    slug: 'plymstock', name: 'Plymstock',
    title: 'Plumber in Plymstock | Plumbing & Heating Repairs | Ph Plumbing',
    meta: 'Plumber in Plymstock for leaks, blockages, central heating and boiler repairs. Local, fully insured and free, no-obligation quotes. Call 07989 910252.',
    h1: 'Plumbing & Heating in Plymstock',
    intro: 'Plymstock is just along the road from our base in Yealmpton, so we’re never far away. Homeowners and businesses here call us for leaks, blocked drains, heating faults and the small jobs that need doing right.',
    local: 'Because we’re close by, we can usually get to Plymstock quickly and keep travel costs out of your bill. You’ll deal with the same friendly, experienced team from first call to finished job.',
    nearby: ['Plymouth', 'Plympton', 'Yealmpton', 'Wembury', 'Brixton'],
  },
  {
    slug: 'ivybridge', name: 'Ivybridge',
    title: 'Plumber in Ivybridge | Local Plumbing & Heating | Ph Plumbing',
    meta: 'Reliable plumber in Ivybridge for leak detection, blocked drains, heating and boiler repairs. Fully insured, honest prices, free quotes. Call 07989 910252.',
    h1: 'Reliable Plumber in Ivybridge',
    intro: 'We look after homes and businesses in Ivybridge with honest, reliable plumbing and heating. Call us for a leak, a blockage, a cold radiator or a boiler that needs attention, and we’ll get it sorted properly.',
    local: 'Ivybridge has grown fast, with lots of newer homes alongside the older town centre. Newer doesn’t always mean trouble-free, and we regularly fix issues with modern heating systems, showers and concealed pipework.',
    nearby: ['Plympton', 'Modbury', 'Yealmpton', 'Plymouth'],
  },
  {
    slug: 'newton-ferrers', name: 'Newton Ferrers',
    title: 'Plumber in Newton Ferrers & Noss Mayo | Ph Plumbing & Heating',
    meta: 'Local plumber for Newton Ferrers and Noss Mayo. Leaks, heating, boiler servicing and plumbing repairs from a nearby Yealmpton firm. Free quotes. Call 07989 910252.',
    h1: 'Plumber in Newton Ferrers & Noss Mayo',
    intro: 'Newton Ferrers and Noss Mayo are just down the road from us in Yealmpton. We look after homes, holiday lets and businesses on both sides of the creek, with work you can trust and a team that actually picks up the phone.',
    local: 'Waterside homes, older properties and holiday lets all need a plumber who’s reliable and nearby. We can help with everything from leak detection and heating repairs to getting a holiday let ready for guests.',
    nearby: ['Noss Mayo', 'Yealmpton', 'Brixton', 'Wembury'],
  },
];

// ---------------------------------------------------------------------
//  HOME FAQs (also output as FAQPage schema)
// ---------------------------------------------------------------------
const homeFaqs = [
  ['Do you charge for quotes?', 'No. Consultations and quotes are completely free and there’s no obligation. You’ll know the price before any work starts.'],
  ['What areas do you cover?', 'We’re based in Yealmpton and cover Plymouth, Plympton, Plymstock, Ivybridge, Newton Ferrers, Noss Mayo, Brixton, Wembury, Modbury and across the South Hams. If you’re nearby and not sure, just ask.'],
  ['Do you do commercial work?', 'Yes. We work for offices, shops, hospitality businesses, landlords and letting agents as well as homeowners.'],
  ['How do I pay?', 'We accept debit and credit cards, so paying is quick and easy.'],
  ['Are you insured?', 'Yes, we’re fully insured for complete peace of mind.'],
  ['What are your hours?', 'Monday to Friday, 9:00am to 7:00pm. We’re closed at weekends.'],
  ['Do you offer emergency callouts?', 'For urgent problems like a burst pipe or major leak, call us on 07989 910252 and we’ll do everything we can to help. [CONFIRM: out-of-hours / emergency callout availability]'],
];

module.exports = { site, services, extraServiceCards, areas, allAreas, homeFaqs };

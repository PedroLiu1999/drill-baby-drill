/**
 * Drill Baby Drill - Central Site Configuration
 * Edit your Crew names, local postcode area, phone, email, and rates here.
 */
const DBD_CONFIG = {
  businessName: "Drill Baby Drill",
  tagline: "Local two-mate handyman crew",
  serviceArea: "Durham and nearby County Durham postcodes",
  phoneDisplay: "07700 900123",
  phoneHref: "+447700900123",
  email: "hello@drillbabydrill.example.co.uk",

  // Paste a Formspree or Web3Forms endpoint URL here when ready.
  // Leave blank ("") to use the built-in mailto: fallback.
  formEndpoint: "",

  hours: "Mon to Fri 18:00 to 21:00, Sat and Sun 08:30 to 18:00",
  payments: ["Cash", "Bank transfer", "Monzo"],
  callOutMinimum: "£50",
  hourlyGuideRate: "£45/hr",
  hitCounterSeed: 427,
  lastUpdated: "December 2026",

  services: [
    {
      name: "TV, projector and AV setup",
      examples: "Wall mounting large flat panel TVs, fitting and aligning projectors and screens, and setting up AV systems",
      guidePrice: "£65 to £180"
    },
    {
      name: "Smart switches and external lights",
      examples: "Fitting smart light switches and wiring external porch or security lights",
      guidePrice: "From £55"
    },
    {
      name: "Radiator repiping and balancing",
      examples: "Repiping radiators, balancing cold radiators across the house, and bleeding systems",
      guidePrice: "From £60"
    },
    {
      name: "Loft boarding and garage roof repairs",
      examples: "Raised loft boarding for storage, and refelting or repairing flat garage roofs",
      guidePrice: "From £120"
    },
    {
      name: "Car servicing and panel dent repair",
      examples: "Oil and filter changes, spark plug changes, and pulling or tapping out minor car panel dents",
      guidePrice: "From £60"
    },
    {
      name: "General household odd jobs",
      examples: "Flat-pack furniture, shelves, sticky doors, plasterboard patching, and garden repairs",
      guidePrice: "£45/hr"
    }
  ],

  weDo: [
    "Wall mounting large flat panel TVs, fitting and aligning projectors and screens, and setting up AV systems",
    "Fitting smart light switches and wiring external lights",
    "Repiping radiators and balancing heating systems",
    "Raised loft boarding for storage, and refelting or repairing garage roofs",
    "Car oil and filter changes, spark plug changes, and minor panel dent repair",
    "Household repairs, flat-pack assembly, and free quotes from a job request with texted photos"
  ],

  weDontDo: [
    "Gas Safe work on boilers, gas hobs, or gas pipework",
    "Part P notifiable electrical work such as new circuits, consumer units, or full rewires",
    "High-level house roofing, chimney work, or multi-storey scaffolding",
    "Structural knock-throughs or load-bearing walls"
  ],

  crew: [
    {
      name: "Peter Liu",
      role: "Manual work, electrical, and AV",
      bio: "Peter handles manual jobs, electrical work, and AV setups. He mounts large flat panel TVs, aligns projectors and screens, fits smart light switches, wires external lights, boards lofts, and repairs garage roofs.",
      favouriteTool: "18V SDS combi drill"
    },
    {
      name: "Luke Chin",
      role: "Plumbing and car repair",
      bio: "Luke handles plumbing and car maintenance. He repipes and balances radiators, fixes household leaks, pulls car panel dents, and does spark plug, oil, and filter changes.",
      favouriteTool: "Socket set and pipe cutter"
    }
  ],

  pastJobs: [
    {
      title: "Wall mounted 65-inch flat panel TV",
      area: "DH1, Gilesgate",
      ballpark: "£85, 1.5 hrs",
      summary: "Fixed a heavy tilt bracket into brick behind plasterboard and tidied the HDMI leads into trunking.",
      icon: "tv"
    },
    {
      title: "Projector, screen alignment and AV system setup",
      area: "DH1, Framwellgate Moor",
      ballpark: "£160, 3 hrs",
      summary: "Ceiling mounted the projector above a 100-inch pull-down screen. Squared the throw geometry and wired the 5.1 AV receiver.",
      icon: "projector"
    },
    {
      title: "External security light wiring and smart light switches",
      area: "DH1, Nevilles Cross",
      ballpark: "£95, 2 hrs",
      summary: "Wired a PIR floodlight above the back door and swapped three hallway switches for smart dimmers.",
      icon: "light"
    },
    {
      title: "Radiator repiping and full house radiator balancing",
      area: "DH1, Belmont",
      ballpark: "£110, 2.5 hrs",
      summary: "Replaced two weeping copper radiator tails. Balanced the lockshield valves so the upstairs bedrooms heat evenly.",
      icon: "radiator"
    },
    {
      title: "Raised loft boarding for storage",
      area: "DH1, Newton Hall",
      ballpark: "£220, 4 hrs",
      summary: "Fitted 175mm loft legs over the existing insulation and screwed down tongue-and-groove boards across the centre joists.",
      icon: "loft"
    },
    {
      title: "Car panel dent repair",
      area: "DH1, Pity Me",
      ballpark: "£70, 1 hr",
      summary: "Pulled and tapped out a shallow parking crease on a rear quarter panel without cracking the paint.",
      icon: "car"
    },
    {
      title: "Garage roof refelt and repair",
      area: "DH1, Shincliffe",
      ballpark: "£240, 4 hrs",
      summary: "Stripped perished felt off a single-storey brick garage, patched the decking, and laid new mineral felt.",
      icon: "roof"
    },
    {
      title: "Oil, filter and spark plug service",
      area: "DH7, Langley Moor",
      ballpark: "£65, 1 hr",
      summary: "Drained the old engine oil and fitted a new filter on the driveway. Replaced all four spark plugs and topped up fluids.",
      icon: "car"
    }
  ],

  guestbook: [
    {
      author: "Claire T.",
      area: "Gilesgate",
      date: "November 2026",
      quote: "Peter mounted our 65-inch TV, aligned the projector and screen, and wired up the AV amp in one afternoon."
    },
    {
      author: "Rajesh P.",
      area: "Framwellgate Moor",
      date: "October 2026",
      quote: "Luke repiped a leaking bedroom radiator and balanced the house. Every room warms up properly now."
    },
    {
      author: "Mags & Kev",
      area: "Belmont",
      date: "September 2026",
      quote: "Boarded our loft over the insulation and fitted smart switches downstairs for the exact price they quoted from our photos."
    }
  ]
};

if (typeof window !== "undefined") {
  window.DBD_CONFIG = DBD_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DBD_CONFIG;
}

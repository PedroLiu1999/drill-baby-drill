/**
 * Drill Baby Drill - Central Site Configuration
 * Edit your Crew names, local postcode area, phone, email, and rates here.
 */
const DBD_CONFIG = {
  businessName: "Drill Baby Drill",
  tagline: "Local two-mate handyman crew",
  serviceArea: "Greater Manchester & Surrounds (Edit Postcode Area)",
  phoneDisplay: "07700 900123",
  phoneHref: "+447700900123",
  email: "hello@drillbabydrill.example.co.uk",

  // Paste a Formspree or Web3Forms endpoint URL here when ready.
  // Leave blank ("") to use the built-in mailto: fallback.
  formEndpoint: "",

  hours: "Mon to Fri evenings (18:00 to 21:00), Sat and Sun (08:30 to 18:00)",
  payments: ["Cash", "Bank Transfer (Faster Payments)", "Monzo"],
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
      name: "Loft boarding",
      examples: "Fitting raised loft legs over insulation and laying storage boards",
      guidePrice: "From £120"
    },
    {
      name: "Car panel dent repair",
      examples: "Pulling and tapping out minor car panel dents",
      guidePrice: "From £65"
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
    "Raised loft boarding for storage",
    "Minor car panel dent repair",
    "Household repairs, flat-pack assembly, and free quotes from a job request with texted photos"
  ],

  weDontDo: [
    "Gas Safe work (boilers, gas hobs, and gas pipework)",
    "Part P notifiable electrical work (consumer units, new circuits, or full rewires)",
    "Roofing, chimney work, or multi-storey scaffolding",
    "Structural knock-throughs or load-bearing walls"
  ],

  crew: [
    {
      name: "Sam (Edit Name)",
      role: "Co-founder, TV/AV, projectors and smart switches",
      bio: "Handles large flat panel TV wall mounts, projector and screen alignment, AV receiver setup, smart light switches, and external light wiring.",
      favouriteTool: "18V SDS Combi Drill"
    },
    {
      name: "Dan (Edit Name)",
      role: "Co-founder, radiators, loft boarding and panel repairs",
      bio: "Takes care of radiator repiping and balancing, raised loft boarding, minor car panel dent repairs, and general household fixes.",
      favouriteTool: "Pipe Cutter and Laser Level"
    }
  ],

  pastJobs: [
    {
      title: "Wall mounted 65-inch flat panel TV",
      area: "M20, Didsbury",
      ballpark: "£85, 1.5 hrs",
      summary: "Fixed a heavy tilt bracket into brick behind plasterboard, hid the HDMI runs in trunking, and levelled the screen.",
      icon: "tv"
    },
    {
      title: "Projector, screen alignment and AV system setup",
      area: "M21, Chorlton",
      ballpark: "£160, 3 hrs",
      summary: "Ceiling mounted the projector, hung a 100-inch pull-down screen, aligned the throw geometry, and wired the 5.1 AV receiver.",
      icon: "projector"
    },
    {
      title: "External security light wiring and smart light switches",
      area: "SK4, Heaton Moor",
      ballpark: "£95, 2 hrs",
      summary: "Wired a PIR floodlight above the back door and swapped three hallway switches for neutral-free smart dimmers.",
      icon: "light"
    },
    {
      title: "Radiator repiping and full house radiator balancing",
      area: "M33, Sale",
      ballpark: "£110, 2.5 hrs",
      summary: "Replaced two weeping radiator tails in copper, fitted new TRVs, and balanced lockshield valves so upstairs bedrooms heat evenly.",
      icon: "radiator"
    },
    {
      title: "Raised loft boarding for storage",
      area: "M19, Levenshulme",
      ballpark: "£220, 4 hrs",
      summary: "Fitted 175mm loft legs over existing mineral wool and screwed down tongue-and-groove chipboard across the centre joists.",
      icon: "loft"
    },
    {
      title: "Car panel dent repair",
      area: "M22, Northenden",
      ballpark: "£70, 1 hr",
      summary: "Pulled and tapped out a shallow parking crease on a rear quarter panel without cracking the paint.",
      icon: "car"
    }
  ],

  guestbook: [
    {
      author: "Claire T.",
      area: "Didsbury",
      date: "November 2026",
      quote: "They mounted our 65-inch TV, aligned the living room projector and screen, and set up the AV amp in one afternoon."
    },
    {
      author: "Rajesh P.",
      area: "Chorlton",
      date: "October 2026",
      quote: "Repiped a leaking bedroom radiator and balanced the whole house. Every room warms up properly now."
    },
    {
      author: "Mags & Kev",
      area: "Heaton Moor",
      date: "September 2026",
      quote: "Boarded our loft over the insulation and fitted smart switches downstairs. Quoted from two texted photos and charged what they said."
    }
  ]
};

if (typeof window !== "undefined") {
  window.DBD_CONFIG = DBD_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DBD_CONFIG;
}

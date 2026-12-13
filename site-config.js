/**
 * Drill Baby Drill — Central Site Configuration
 * Edit your Crew names, local postcode area, phone, email, and rates here.
 */
const DBD_CONFIG = {
  businessName: "Drill Baby Drill",
  tagline: "Two Mates With Proper Tools — Local Handyman Crew",
  serviceArea: "Greater Manchester & Surrounds (Edit Postcode Area)",
  phoneDisplay: "07700 900123",
  phoneHref: "+447700900123",
  email: "hello@drillbabydrill.example.co.uk",

  // Paste a Formspree or Web3Forms endpoint URL here when ready.
  // Leave blank ("") to use the built-in mailto: fallback + confirmation preview.
  formEndpoint: "",

  hours: "Mon–Fri Evenings (18:00–21:00) & Sat–Sun (08:30–18:00)",
  payments: ["Cash", "Bank Transfer (Faster Payments)", "Monzo"],
  callOutMinimum: "£50",
  hourlyGuideRate: "£45/hr",
  hitCounterSeed: 427,
  lastUpdated: "December 2026",

  services: [
    {
      name: "Flat-Pack Furniture Assembly",
      examples: "Wardrobes, IKEA/Argos beds, bookcases, desks & wall-anchoring",
      guidePrice: "From £50"
    },
    {
      name: "TV & Shelf Mounting",
      examples: "Brick, dot-and-dab or stud-wall brackets, floating shelves, mirrors, blinds",
      guidePrice: "£55 – £95"
    },
    {
      name: "Plasterboard Patching & Painting",
      examples: "Door-knob holes, crack filling, caulking, snagging & touch-up coats",
      guidePrice: "£45/hr"
    },
    {
      name: "Skirting Boards & Doors",
      examples: "Easing sticky internal doors, latches, handles, draught-proofing & skirting",
      guidePrice: "From £55"
    },
    {
      name: "Plumbing Odd Jobs",
      examples: "Dripping tap washers, siliconing baths/sinks, toilet seats & radiator bleeding",
      guidePrice: "From £50"
    },
    {
      name: "Garden & Outdoor Odd Jobs",
      examples: "Fence panel swaps, shed felt/assembly, gate latches, pressure-washing patios",
      guidePrice: "£45/hr"
    }
  ],

  weDo: [
    "Small household repairs & snagging lists you've put off for months",
    "Drilling into brick, concrete, tile & plasterboard with proper anchors",
    "Flat-pack builds, heavy mirrors, curtain poles & blinds",
    "Re-siliconing bathrooms, easing doors & replacing locks/latches",
    "Tidying up after ourselves (we bring a dustpan & vacuum)",
    "Free no-obligation Quotes from your Job Request & texted photos"
  ],

  weDontDo: [
    "Gas Safe work (boilers, gas hobs, flues or central heating pipework)",
    "Part P notifiable electrical work (consumer units, new circuits or rewires)",
    "Roofing, chimney work or multi-storey scaffolding jobs",
    "Structural knock-throughs or load-bearing wall alterations"
  ],

  crew: [
    {
      name: "Sam (Edit Name)",
      role: "Co-Founder · Joinery & Mounting",
      bio: "Handy with a laser level, SDS hammer drill, and a spirit level. Loves turning a pile of flat-pack cardboard into a solid wardrobe.",
      favouriteTool: "18V SDS Combi Drill"
    },
    {
      name: "Dan (Edit Name)",
      role: "Co-Founder · Patching, Plumbing & Garden",
      bio: "Detail-focused fixer for plasterboard repairs, crisp silicone lines, sticky doors, and outdoor odd jobs. Always brings extra rawlplugs.",
      favouriteTool: "Oscillating Multi-Tool"
    }
  ],

  pastJobs: [
    {
      title: "65-inch TV & Soundbar on Dot-and-Dab Wall",
      area: "M20 · Didsbury",
      ballpark: "£85 · 1.5 hrs",
      summary: "Corefix heavy-duty anchors into masonry behind plasterboard, tidy cable trunking, and spirit-level check.",
      icon: "tv"
    },
    {
      title: "Double PAX Wardrobe & Alcove Shelving",
      area: "M21 · Chorlton",
      ballpark: "£140 · 3 hrs",
      summary: "Built two wardrobes, scribed around Victorian skirting, and secured both units to the wall.",
      icon: "shelf"
    },
    {
      title: "3 Sticky Internal Doors + Bathroom Re-Silicone",
      area: "SK4 · Heaton Moor",
      ballpark: "£95 · 2 hrs",
      summary: "Planed swollen edges, adjusted keeps, stripped mouldy sealant and laid a fresh anti-mould bead.",
      icon: "door"
    },
    {
      title: "Two Blown Fence Panels & Side Gate Latch",
      area: "M33 · Sale",
      ballpark: "£110 · 2.5 hrs",
      summary: "Cleared storm-damaged slats, slotted new lap panels into concrete posts, and fitted a heavy Brenton bolt.",
      icon: "garden"
    }
  ],

  guestbook: [
    {
      author: "Claire T.",
      area: "Didsbury",
      date: "November 2026",
      quote: "Mounted two heavy mirrors and fixed a sagging kitchen cupboard in under two hours. Turned up on time and left zero dust."
    },
    {
      author: "Rajesh P.",
      area: "Chorlton",
      date: "October 2026",
      quote: "Gave me a clear Quote from two WhatsApp photos, arrived Saturday morning, and sorted my whole snagging list."
    },
    {
      author: "Mags & Kev",
      area: "Heaton Moor",
      date: "September 2026",
      quote: "Proper friendly Crew — no nonsense, fair Guide Prices, and paid easily by Monzo once we checked everything over."
    }
  ]
};

if (typeof window !== "undefined") {
  window.DBD_CONFIG = DBD_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DBD_CONFIG;
}

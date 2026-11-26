// LD-77 Horus Mobile Mechanic Auto Repairs - Master Content Data

export const BRAND = {
  name: "LD-77 Horus Mobile Mechanic Auto Repairs",
  shortName: "LD-77 Horus Auto Repairs",
  phone: "(919) 637-8833",
  phoneRaw: "9196378833",
  emergencyPhone: "(919) 637-8833",
  tagline: "Don’t Pay $150 for a Tow Truck. We Bring the Repair Shop to You!",
  metaTitle: "Emergency Mobile Mechanic Durham | LD-77 Horus Auto Repairs",
  metaDescription: "Stuck on the road or at the office? Save the $150 tow truck fee. LD-77 Horus Mobile Mechanic brings expert auto repairs straight to you in Durham, RTP, and Chapel Hill. Call (919) 637-8833 for 1-tap dispatch.",
  email: "dispatch@durhammobileautorepair.com",
  domains: ["durhammobileautorepair.com", "horusmobilemechanic.com"],
  hours: "24/7 Roadside Emergency Breakdown Service • 7:00 AM – 9:00 PM Daily Scheduled Repairs",
  warranty: "12-Month / 12,000-Mile Parts & Labor Warranty",
  primaryLocations: ["Durham, NC", "Research Triangle Park (RTP)", "Chapel Hill, NC"],
};

export const CORE_SERVICES = [
  {
    id: "diagnostics",
    title: "Mobile Diagnostics & Computer Scan",
    badge: "Most Popular",
    iconName: "Cpu",
    tagline: "Check Engine Light & No-Start Troubleshooting",
    overview: "Flat call-out fee to travel to your exact location, run full computerized system scans, isolate the precise failure, and provide an exact repair quote.",
    symptoms: [
      "Check engine light glowing or flashing",
      "Strange clicking or electrical glitches",
      "Mysterious stalling or rough idling",
      "Transmission or ABS warning indicators"
    ],
    pricing: "Transparent Flat Call-Out Fee + System Scan Included",
    estimatedTime: "30 - 45 Mins On-Site",
    features: [
      "OEM-grade OBD2 and CAN-bus bidirectional scanner",
      "Live sensor data & freeze-frame reading",
      "Printed / emailed diagnostic report on the spot",
      "Diagnostic fee applied toward repair if performed same day"
    ]
  },
  {
    id: "alternators",
    title: "Alternators & Charging Systems",
    badge: "Emergency Roadside",
    iconName: "Zap",
    tagline: "Dead Battery Light & Car Stalling On Highway",
    overview: "On-site replacement of failing alternators if your vehicle dies while driving, stalls out, or displays a battery dashboard warning.",
    symptoms: [
      "Battery warning light illuminated on instrument cluster",
      "Headlights dimming or flickering while driving",
      "Car dies abruptly while at a stoplight or idling",
      "Burning rubber smell or whining noise under hood"
    ],
    pricing: "Upfront parts & labor quote before installation",
    estimatedTime: "1 - 2 Hours On-Site",
    features: [
      "Complete electrical load test on alternator & battery",
      "Brand-new OEM or premium aftermarket alternators",
      "Serpentine belt inspection and proper re-tensioning",
      "Full post-repair charging output verification"
    ]
  },
  {
    id: "starters",
    title: "Starters & Ignition Repairs",
    badge: "Rapid Replacement",
    iconName: "Key",
    tagline: "Single Click or Refusal to Turn Over",
    overview: "Rapid mechanical replacement for vehicles that click or refuse to turn over while sitting at your residence or employee parking lot.",
    symptoms: [
      "Single loud click or rapid clicking when turning the key",
      "Dashboard lights turn on, but engine refuses to crank",
      "Intermittent starting failure (starts fine cold, fails when warm)",
      "Smoke or burnt electrical odor near the starter"
    ],
    pricing: "Flat mechanical labor rate + transparent part pricing",
    estimatedTime: "1 - 1.5 Hours On-Site",
    features: [
      "Ignition switch, solenoid & relay circuit test",
      "Removal & replacement of faulty starter motor unit",
      "Clean & treat heavy-gauge battery cables and grounding points",
      "Tested right in your parking spot or home driveway"
    ]
  },
  {
    id: "brakes-ac",
    title: "Brakes & AC Compressors",
    badge: "Driveway Service",
    iconName: "Wrench",
    tagline: "Squeaking Brakes & Warm Air in 90° NC Heat",
    overview: "Full pad, rotor, caliper replacement right in your driveway, along with complete compressor swaps and AC system recharges to keep you cool.",
    symptoms: [
      "High-pitched screeching, metallic grinding, or soft pedal",
      "Vibration through the steering wheel when braking",
      "AC blowing lukewarm air on hot summer days",
      "AC compressor clutch rattling or refusing to engage"
    ],
    pricing: "Complete axle pad & rotor packages with zero tow fee",
    estimatedTime: "1.5 - 2.5 Hours On-Site",
    features: [
      "Ceramic brake pads & precision-balanced coated rotors",
      "Brake fluid bleed & hardware pin lubrication",
      "AC system vacuum leak check & precision refrigerant recharge",
      "Driveway clean-up with zero stains or mess left behind"
    ]
  },
  {
    id: "batteries",
    title: "Battery Delivery & On-Site Installation",
    badge: "Quick Dispatch",
    iconName: "BatteryCharging",
    tagline: "Mobile Delivery Straight To Your Hood",
    overview: "We bring fresh high-cranking AGM or standard lead-acid batteries directly to your location, install them, clean terminals, and recycle the old core.",
    symptoms: [
      "Engine cranks very slowly before starting",
      "Battery over 3 years old failing in cold or humid weather",
      "Corrosion or white powder built up on terminal posts",
      "Car completely dead after sitting overnight"
    ],
    pricing: "Battery cost + flat mobile installation fee",
    estimatedTime: "25 - 40 Mins On-Site",
    features: [
      "High-grade Interstate/Duralast Gold batteries",
      "Terminal corrosion cleaning & anti-corrosion spray",
      "Free environmental disposal of your old battery",
      "Computer memory saver used during swap"
    ]
  },
  {
    id: "cooling-leaks",
    title: "Cooling Systems & Fluid Leaks",
    badge: "Prevent Engine Damage",
    iconName: "Droplet",
    tagline: "Radiator, Hoses, Water Pumps & Thermostats",
    overview: "Overheating can destroy an engine in minutes. We come to you to pinpoint radiator leaks, burst hoses, faulty water pumps, and failed thermostats.",
    symptoms: [
      "Steam or sweet coolant smell from front of vehicle",
      "Temperature gauge spiking into the red zone",
      "Puddle of green, orange, or pink fluid under car",
      "Heater blowing cold air even after engine is warm"
    ],
    pricing: "Full pressure test & diagnostic quote upfront",
    estimatedTime: "1.5 - 3 Hours On-Site",
    features: [
      "Cooling system pressure test up to 20 PSI",
      "Direct replacement of split hoses and cracked radiators",
      "Thermostat replacement & vacuum air-bleed coolant refill",
      "Protective ground tarps to prevent driveway fluid staining"
    ]
  }
];

export const SERVICE_AREAS = [
  {
    region: "Durham, NC",
    tag: "Central Operations & Local Dispatch Hub",
    description: "Central operations, downtown Durham, Southpoint, Duke University campuses, North Durham, and all local residential neighborhoods.",
    response: "30 - 45 Mins Average Dispatch",
    popularLocations: [
      "Downtown Durham & American Tobacco Campus",
      "Duke University & Duke Hospital Complex",
      "Southpoint Mall & South Durham Corridors",
      "North Durham & Eno River Neighborhoods",
      "Hope Valley & Woodcroft Subdivisions"
    ],
    zipCodes: ["27701", "27702", "27703", "27704", "27705", "27707", "27708", "27712", "27713"]
  },
  {
    region: "Research Triangle Park (RTP)",
    tag: "Corporate Campus & Highway Dispatches",
    description: "Corporate campus dispatches, employee parking decks, business parks, and roadside assistance along I-40, NC-147, and NC-54.",
    response: "35 - 50 Mins Average Dispatch",
    popularLocations: [
      "RTP Headquarters & Corporate Parks (Cisco, IBM, Lenovo, Biogen)",
      "I-40 Highway Corridor & NC-147 Triangle Expressway",
      "RTP Tech Center & Frontier RTP Innovation Campuses",
      "Highway 54 & Highway 55 Intersections",
      "Park Road & Davis Drive Business Centers"
    ],
    zipCodes: ["27709", "27560", "27703", "27519"]
  },
  {
    region: "Chapel Hill, NC",
    tag: "University & Residential Dispatches",
    description: "University locations, UNC-Chapel Hill campus, Franklin Street, residential areas, Meadowmont, Southern Village, and Carrboro.",
    response: "35 - 50 Mins Average Dispatch",
    popularLocations: [
      "UNC Chapel Hill Campus & Kenan Stadium Area",
      "Franklin Street & Downtown Chapel Hill",
      "Meadowmont Village & East 54 Complex",
      "Southern Village & Culbreth Neighborhoods",
      "Carrboro & Highway 54 West Corridor"
    ],
    zipCodes: ["27514", "27515", "27516", "27517", "27510"]
  }
];

export const REVIEWS = [
  {
    id: 1,
    name: "Marcus T.",
    location: "Durham / RTP Campus",
    rating: 5,
    date: "Verified Google Review • 2 weeks ago",
    service: "Alternator Replacement",
    text: "My car alternator died right as I was trying to leave work in RTP. Horus came straight out to my office parking lot, changed the alternator right there, and saved me a massive towing bill. Highly recommend!",
    vehicle: "2016 Nissan Altima",
    savings: "Saved $165 Tow Fee + 2 Days Shop Backlog"
  },
  {
    id: 2,
    name: "Sarah L.",
    location: "Chapel Hill, NC",
    rating: 5,
    date: "Verified Google Review • 1 month ago",
    service: "Brake Pads & Rotors",
    text: "Incredibly convenient service. They replaced my front brakes and rotors right in my own driveway while I stayed inside with my kids. Super professional, transparent pricing, and fast work.",
    vehicle: "2019 Toyota Highlander",
    savings: "Zero Time Lost from Work & Family"
  },
  {
    id: 3,
    name: "David K.",
    location: "Durham, NC",
    rating: 5,
    date: "Verified Google Review • 3 weeks ago",
    service: "Starter Motor Replacement",
    text: "Car wouldn't start Sunday morning—just a clicking noise. Called Horus, they arrived within an hour, verified it was a dead starter motor, and fixed it on the spot. Absolute lifesaver.",
    vehicle: "2015 Honda Accord",
    savings: "Fixed on Sunday Without Waiting For Monday Garage"
  },
  {
    id: 4,
    name: "Elena R.",
    location: "Durham (Duke Medical Center)",
    rating: 5,
    date: "Verified Google Review • 2 months ago",
    service: "AC Compressor & Recharge",
    text: "AC went out right during a 95-degree heatwave. Traditional shops told me it would take 4 days just to look at it. LD-77 Horus diagnosed the locked compressor in my driveway and replaced it the same afternoon. Ice cold air again!",
    vehicle: "2017 Hyundai Sonata",
    savings: "Same-Day Relief Without Garage Markup"
  },
  {
    id: 5,
    name: "Tyrone B.",
    location: "Research Triangle Park, NC",
    rating: 5,
    date: "Verified Google Review • 1 month ago",
    service: "Mobile Computer Diagnostic",
    text: "The check engine light started blinking and the engine shook badly. Horus plugged in his diagnostic tablet, found cylinder 3 misfiring from a bad coil pack, and had the replacement installed in 40 minutes. Honest and fair.",
    vehicle: "2018 Ford F-150",
    savings: "Honest Diagnostics with Zero Upselling"
  }
];

export const FAQS = [
  {
    q: "How fast can an LD-77 Horus mobile mechanic arrive at my location?",
    a: "Our mobile repair vans patrol the Durham, RTP, and Chapel Hill areas daily. Depending on traffic and your exact location, our typical emergency response dispatch time is between 30 to 50 minutes. You will receive live SMS updates and direct mechanic phone contact."
  },
  {
    q: "Do I really save money compared to taking my car to a traditional garage?",
    a: "Yes! A typical tow truck in Durham or RTP charges $120 to $175 just to hook up your vehicle and tow it to a shop. Plus, traditional brick-and-mortar garages carry huge facility overheads, which they pass onto you through high labor markups. With LD-77 Horus, we come directly to you, eliminating the tow fee entirely while offering competitive, transparent labor rates."
  },
  {
    q: "Can you fix my car in an office parking lot or residential driveway?",
    a: "Absolutely. In fact, over 80% of our daily calls are completed in residential driveways, apartment parking spots, and corporate office parks throughout RTP and Durham. Our vans carry mobile jacks, low-profile lifts, pneumatic tools, and diagnostic scanners designed for self-contained, clean mobile operations."
  },
  {
    q: "What warranty do you provide on parts and labor?",
    a: "We stand behind our workmanship 100%. Every repair performed by LD-77 Horus Mobile Mechanic is backed by our 12-Month / 12,000-Mile Parts & Labor Warranty. If anything fails due to part defect or installation, we return to your location to make it right at no cost."
  },
  {
    q: "What if the car needs heavy engine or transmission overhaul?",
    a: "If our initial computerized diagnostics discover catastrophic internal failure requiring a heavy engine teardown that cannot safely be performed on-site, we will explain the exact failure in plain English, provide a diagnostic printout, and advise you on the most cost-effective path forward without charging you for needless parts."
  }
];

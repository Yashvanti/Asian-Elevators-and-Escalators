/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  imageUrl: string;
  specs: Record<string, string>;
}

export interface StatisticsCard {
  value: string;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface SpecificationCategory {
  id: string;
  label: string;
  headers: string[];
  rows: Array<{
    parameter: string;
    value: string;
    note?: string;
  }>;
}

export interface DownloadItem {
  id: string;
  title: string;
  type: string;
  size: string;
  iconType: "pdf" | "datasheet" | "guide";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Residential Projects" | "Commercial Buildings" | "Shopping Complexes" | "Corporate Offices" | "Industrial Installations";
  location: string;
  imageUrl: string;
  year: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  company: string;
  comment: string;
  rating: number;
}

export const STATISTICS_DATA: StatisticsCard[] = [
  { value: "500", suffix: "+", label: "Smart Installations", sublabel: "Delivered throughout major metropolitan corporate and residential hubs" },
  { value: "100", suffix: "+", label: "Enterprise Clients", sublabel: "Leading builders, real estate developers, and infrastructure partners" },
  { value: "99", suffix: "%", label: "System Reliability", sublabel: "Engineered with dual-piston hydraulics & safety latch redundancy" },
  { value: "24", suffix: "/7", label: "Critical Support", sublabel: "On-site and remote engineers deployed around-the-clock for response" }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: "hydraulic-stack",
    title: "Hydraulic Stack Parking System",
    shortDesc: "Automated two-level stacked car lifts utilizing fluid hydraulics for safe, immediate space doubling.",
    longDesc: "Our flagship double-tier mechanical car stacker uses heavy-duty, commercial-grade hydraulic cylinders to safely elevate one vehicle, creating a fully accessible ground parking stall beneath it. Engineered for low ceilings and tight footprints.",
    features: [
      "No post sharing: Each unit operates independently.",
      "Dual mechanical safety locks with auto-engagement.",
      "100% hot-dip galvanized platforms for high corrosion protection.",
      "Hydraulic velocity fuses stop platform descent instantly in case of pressure drop.",
      "Super silent powerpack under 60dB operating noise."
    ],
    imageUrl: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800",
    specs: {
      "Lifting Capacity": "2,000 kg to 2,700 kg",
      "Lifting Height": "1,700 mm to 2,100 mm usable",
      "Platform Width": "2,100 mm to 2,400 mm",
      "Operation Drive": "Hydraulic cylinder + steel chains pulley",
      "Locking Mechanism": "Multi-stage mechanical lock, pneumatic/solenoid release",
      "Required Ceiling": "From 3,200 mm depending on vehicle height"
    }
  },
  {
    id: "mechanical-parking",
    title: "Mechanical Car Parking Solutions",
    shortDesc: "Multi-level puzzle, rotary, and pit-type automated car parking garages maximizing spatial yield.",
    longDesc: "Engineered for high-density corporate complexes and residential high-risers. Includes sliding puzzle systems (horizontal & vertical coordinate shifts) and mechanical tower parkers that transport vehicles automatically.",
    features: [
      "Optimized for up to 15 vertical stack levels.",
      "Advanced PLC controller interface with RFID/Touchpad credentials.",
      "Automatic vehicle dimension verification (photoelectric sensors).",
      "Energy recovery inverters during lift cycles.",
      "Integrated ground-level safety barrier gates."
    ],
    imageUrl: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800",
    specs: {
      "System Depth": "Configurable from 2 to 30 grids",
      "Average Retrieve Time": "45 seconds per vehicle",
      "Safety Features": "Anti-fall chain lock, vehicle position sensors",
      "Control System": "Siemens PLC with HMI color touchscreen",
      "Power Grid": "380V-415V, 3-Phase, 50Hz"
    }
  },
  {
    id: "passenger-elevators",
    title: "Passenger Elevators",
    shortDesc: "Premium machine-room-less (MRL) gearless lifts offering ultra-smooth acoustic rides and custom architecture.",
    longDesc: "Designed to merge state-of-the-art Schindler-level mechanical ride smoothness with luxury interiors. Best suited for modern hotels, premium office suites, and high-frequency residential complexes.",
    features: [
      "Permanent Magnet Synchronous (PMSM) energy-saving gearless traction machine.",
      "Vibration-isolated car structure resulting in < 45dB peak noise.",
      "Intelligent landing allocation system (destination control ready).",
      "Regenerative drive feeds up to 30% of power back to the grid.",
      "Stunning hand-crafted cabin choices (Mirror Stainless Steel, Wood Panels)."
    ],
    imageUrl: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800",
    specs: {
      "Travel Speed": "1.0 m/s up to 4.0 m/s",
      "Passenger Capacity": "450 kg to 1,600 kg (6 to 21 passengers)",
      "Max Travel Height": "Up to 150 meters (45 landings)",
      "Drive System": "VVVF variable speed inverter controls",
      "Door Operators": "Premium permanent magnet direct-drive VVVF doors"
    }
  },
  {
    id: "freight-elevators",
    title: "Heavy-Duty Freight Elevators",
    shortDesc: "Indestructible vertical transport for industrial plants, logistics hubs, and massive cargo weights.",
    longDesc: "Tough mechanical cargo lifts constructed with reinforced steel floors, resilient impact thresholds, and dual side sliding doors designed to handle forklifts, heavy equipment palettes, and material transport cycles.",
    features: [
      "Checker-plate thick steel floor with forklift load-rating index.",
      "Anti-skid crash bumpers along cabin side walls.",
      "Extra wide door clearance utilizing multi-panel telescopic doors.",
      "Heavy load cell indicators prevent operation when overloaded.",
      "Micro-leveling accuracy under +/- 3mm."
    ],
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800",
    specs: {
      "Capacity Class": "2,000 kg up to 10,000 kg heavy freight",
      "Speed Range": "0.25 m/s to 1.0 m/s",
      "Door Opening": "Vertical bi-parting or horizontal center-opening doors",
      "Cab Protection": "Thick impact bumper rails, wire mesh / solid steel panels"
    }
  },
  {
    id: "commercial-escalators",
    title: "Commercial Escalators",
    shortDesc: "High-throughput escalators design focused on modular engineering, visual glass panels, and absolute safety.",
    longDesc: "Heavy transit vertical mobility structures customized for transit stations, commercial glass malls, and major corporate headquarters. Engineered utilizing smart sensors to run at slow standby speeds, conserving power.",
    features: [
      "Visual perimeter LED safety lighting under handrails.",
      "Micro-machined double-chain steps for absolute squeak-free motion.",
      "Smart radar sensors trigger automatic speed ramp-up on passenger approach.",
      "Multiple emergency e-stop plates inside top and bottom deck panels.",
      "Skirt deflector brushes prevent entrapment."
    ],
    imageUrl: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=800",
    specs: {
      "Inclination Angle": "30° or 35° options",
      "Nominal Step Width": "600 mm, 800 mm, or 1000 mm",
      "Operation Speed": "0.5 m/s, with smart standby speed of 0.1 m/s",
      "Drive Unit": "High efficiency worm gear or helical gear reducer",
      "Truss Structure": "Thick hollow structural steel dampening trusses"
    }
  },
  {
    id: "industrial-lifts",
    title: "Industrial Lifting Systems",
    shortDesc: "Custom hydraulic scissors, goods lifts, and wall-mounted guide rail elevators for industrial factories.",
    longDesc: "Heavy industrial-grade elevators tailored specifically for factory processes, raw material feed towers, assembly line platforms, and mezzanine connections where structural shafts aren't available.",
    features: [
      "Rigid single or double scissor hydraulic frameworks.",
      "No deep lift pit or overhead machine rooms needed.",
      "Wall-mounted option using sturdy guide columns.",
      "Explosion-proof classification available for hazardous chemical settings.",
      "Mechanical dead-man control panels with emergency block valves."
    ],
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800",
    specs: {
      "Loading Range": "500 kg to 15,000 kg",
      "Cylinder System": "Hard-honed steel rods with high-durability polymer seals",
      "Stroke Height": "Up to 12 meters",
      "Operation Drive": "Italian heavy-duty hydraulic power units",
      "Emergency Fallback": "Mechanical drop locks and rupture valves"
    }
  }
];

export const TECHNICAL_SPECS_DATA: SpecificationCategory[] = [
  {
    id: "stack-parking",
    label: "Hydraulic Custom Stacker Specs",
    headers: ["Technical Variable", "Standard Metric Value", "Notes / Tolerances"],
    rows: [
      { parameter: "Load Capacity Index", value: "2,200 kg to 2,700 kg", note: "Permits executive SUVs on elevated trays" },
      { parameter: "Platform Width (Clear)", value: "2,150 mm standard", note: "Custom fabricated up to 2,400 mm" },
      { parameter: "Lifting Stroke Travel", value: "2,100 mm", note: "Suited for ground height clearance up to 2.0m" },
      { parameter: "Ceiling Clear Height Requirements", value: "3,300 mm minimum", note: "Allows standard sedan on upper deck + SUV below" },
      { parameter: "Lifting / Lowering Speed", value: "45 seconds / 35 seconds", note: "Smooth acceleration curves via flow valves" },
      { parameter: "Hydraulic Pump Power", value: "2.2 kW High Torque", note: "Single phase 220V or 3-phase 380V available" },
      { parameter: "Finish Materials Layer", value: "Hot-dip galvanized, powder-coated", note: "Wave-shape platforms prevents tire slipping" }
    ]
  },
  {
    id: "elevators-mrl",
    label: "Passenger Lift (MRL) Specs",
    headers: ["Specification Variable", "MRL Enterprise Limits", "Standards Confirmed"],
    rows: [
      { parameter: "Rated Load Limits", value: "450 kg to 1,600 kg", note: "Equivalent to 6 - 21 adult passengers" },
      { parameter: "Rated Speed Velocity", value: "1.0 m/s - 2.5 m/s", note: "Advanced destination selection dynamic speed controllers" },
      { parameter: "Cabin Structural Standard", value: "Hairline Stainless Steel, LED spots", note: "Optional premium wood panel finishes" },
      { parameter: "Door Operation Frame", value: "Centre Opening, VVVF drive", note: "Full width infrared safety light curtain (94 beams)" },
      { parameter: "Suspension High Strength", value: "High-flex polyurethene coated steel belts", note: "Higher friction traction coefficient vs steel cables" },
      { parameter: "Rescue Automatic System", value: "ARDS (Automatic Rescue Device)", note: "Releases passengers to nearest deck on power failure" },
      { parameter: "Guides Noise Isolation", value: "Active spring rollers", note: "Skins ride noise to absolute nil" }
    ]
  },
  {
    id: "escalator-heavy",
    label: "Heavy-Transit Escalator Specs",
    headers: ["Parameter Detail", "Commercial Rated Spec", "Safety Norms Supported"],
    rows: [
      { parameter: "Operating Inclines", value: "30 degrees and 35 degrees", note: "Meets international EN115 transit rules" },
      { parameter: "Step Width Options", value: "1,000 mm standard visual", note: "Permits side-by-side standing passengers" },
      { parameter: "Structural Truss Material", value: "Heavy structural hollow profile tubes", note: "Surcharged to limit deflection below 1/750" },
      { parameter: "Emergency Step Chain Protection", value: "Automatic mechanical dual brake block", note: "Stops movement in case of chain elongation or stress" },
      { parameter: "Power Saver Sensor", value: "Photocell entry sensors + VVVF inverters", note: "Slows escalators to a crawl during low traffic times" }
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Altmount Heights Hydraulic Clustered Stacker",
    category: "Residential Projects",
    location: "Koregaon Park, Pune",
    imageUrl: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800",
    year: "2025"
  },
  {
    id: "proj-2",
    title: "Centropolis Corporate Transit Escalators",
    category: "Corporate Offices",
    location: "Kalyani Nagar, Pune",
    imageUrl: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=800",
    year: "2024"
  },
  {
    id: "proj-3",
    title: "Imperia Mall Panoramic Premium Elevators",
    category: "Shopping Complexes",
    location: "Bund Garden, Pune",
    imageUrl: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800",
    year: "2025"
  },
  {
    id: "proj-4",
    title: "Automated Puzzle Parking Multi-Tier Wing",
    category: "Commercial Buildings",
    location: "Senapati Bapat Road, Pune",
    imageUrl: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800",
    year: "2024"
  },
  {
    id: "proj-5",
    title: "MIDC Heavy Assembly 10-Ton Goods Lift",
    category: "Industrial Installations",
    location: "Chakan Industrial Area, Pune",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800",
    year: "2025"
  },
  {
    id: "proj-6",
    title: "Prestige Solitaire Pit-Type Multi-stacker",
    category: "Residential Projects",
    location: "Bavdhan, Pune",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800",
    year: "2024"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Rajesh K. Shrivastav",
    designation: "Managing Director",
    company: "Vardhman Builders & Developers",
    comment: "The hydraulic stack parking systems installed by Asian Elevators & Escalators have doubled our project's parking yield without requiring expensive excavation. Their space optimization engineering team is top-tier and supportive during approvals.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Architect Ananya Deshmukh",
    designation: "Principal Architect",
    company: "Deshmukh & Associates Co.",
    comment: "For our premium commercial complexes, vertical mobility reliability is paramount. Asian's Gearless MRL elevators offer an incredibly silent and smooth ride that perfectly complements our aesthetic vision.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Vikrant G. Patil",
    designation: "Chief Infrastructure Officer",
    company: "Mega City Retail Complexes",
    comment: "Highly efficient team. We deployed 8 escalators and 4 heavy-duty panoramic lifts at our new shopping terminal. The sensor-driven slower standby speed has saved us over 26% in electrical energy monthly.",
    rating: 5
  },
  {
    id: "test-4",
    name: "Nikhil Joshi",
    designation: "Head of Project Operations",
    company: "Standard Tech-Parks Pune",
    comment: "Exceptional safety standards. During the third-party safety testing of the heavy industrial freight elevators and stacker lifts, all hydraulic fall-arrest valves and overload locks responded flawlessly inside milliseconds.",
    rating: 5
  }
];

export const DOWNLOADS_DATA: DownloadItem[] = [
  { id: "dl-1", title: "Asian Elevators & Escalators Corporate Brochure", type: "PDF Document", size: "8.4 MB", iconType: "pdf" },
  { id: "dl-2", title: "Hydraulic Stacking Parking Manual & Operating Guide", type: "PDF Safety Manual", size: "4.2 MB", iconType: "guide" },
  { id: "dl-3", title: "Vertical Mobility Technical Datasheets (MRL, Freight, Scissors)", type: "XLS Technical Sheet", size: "3.1 MB", iconType: "datasheet" },
  { id: "dl-4", title: "Pre-Installation Civil Structure Preparation Guide", type: "PDF Site Guide", size: "5.8 MB", iconType: "guide" }
];

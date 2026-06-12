import solOr from "@/assets/solution-or.jpg";
import solIcu from "@/assets/solution-icu.jpg";
import solLab from "@/assets/solution-lab.jpg";
import solDialysis from "@/assets/solution-dialysis.jpg";
import solBiomed from "@/assets/solution-biomed.jpg";
import solMaternity from "@/assets/solution-maternity.jpg";
import solCardiology from "@/assets/solution-cardiology.jpg";
import solDental from "@/assets/solution-dental.jpg";
import solOphtha from "@/assets/solution-ophthalmology.jpg";
import solRehab from "@/assets/solution-rehab.jpg";
import solFurniture from "@/assets/solution-furniture.jpg";
import solMedgas from "@/assets/solution-medgas.jpg";
import solIt from "@/assets/solution-it.jpg";
import heroRad from "@/assets/hero-radiology.jpg";

export type Solution = {
  slug: string;
  title: string;
  short: string;
  image: string;
  overview: string;
  capabilities: string[];
  equipment: string[];
  outcomes: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "diagnostic-imaging",
    title: "Diagnostic Imaging & Radiology",
    short: "Turnkey CT, MRI, X-Ray, Ultrasound and PACS deployments.",
    image: heroRad,
    overview:
      "End-to-end planning, supply, installation, shielding, calibration and lifecycle support for imaging suites in public and private hospitals.",
    capabilities: [
      "Radiology room shielding and architectural design",
      "PACS / RIS integration and DICOM workflows",
      "Operator training and radiation safety compliance",
      "Annual preventive maintenance contracts",
    ],
    equipment: ["CT Scanners", "MRI Systems", "Digital X-Ray", "Mobile C-Arm", "Ultrasound", "Mammography"],
    outcomes: [
      "Reduced patient referral leakage",
      "Faster diagnostic turnaround",
      "Higher imaging revenue capture",
    ],
  },
  {
    slug: "operating-theatre",
    title: "Operating Theatre Solutions",
    short: "Modular OR build-outs, anesthesia, surgical lighting and HVAC.",
    image: solOr,
    overview:
      "Complete operating theatre projects including modular wall systems, laminar airflow, surgical pendants, OR tables, electrosurgery and anesthesia workstations.",
    capabilities: [
      "Modular OR walls and ceilings",
      "Laminar airflow and HEPA filtration",
      "Surgical lights and ceiling pendants",
      "Anesthesia and patient monitoring",
    ],
    equipment: ["OR Tables", "Surgical Lights", "Anesthesia Machines", "Electrosurgery Units", "Pendants", "Autoclaves"],
    outcomes: ["ISO-classified OR environments", "Lower surgical site infection rates", "Faster theatre throughput"],
  },
  {
    slug: "icu-ccu",
    title: "ICU, HDU & Critical Care",
    short: "Ventilators, monitors, infusion and ICU bed systems.",
    image: solIcu,
    overview:
      "Critical care infrastructure including ICU ventilators, multi-parameter monitors, central monitoring stations, infusion systems and ICU beds for adult, pediatric and neonatal units.",
    capabilities: [
      "Central monitoring stations",
      "Closed-loop ventilation",
      "Medical gas and electrical room readiness",
      "24/7 biomedical response",
    ],
    equipment: ["ICU Ventilators", "Patient Monitors", "Defibrillators", "Syringe Pumps", "ICU Beds", "Crash Carts"],
    outcomes: ["Higher critical care bed availability", "Improved survival outcomes", "Standardised clinical workflows"],
  },
  {
    slug: "laboratory",
    title: "Clinical Laboratory Systems",
    short: "Chemistry, hematology, immunoassay and microbiology platforms.",
    image: solLab,
    overview:
      "Fully equipped diagnostic laboratories with analyzers, LIS integration, cold storage and reagent supply continuity programs.",
    capabilities: [
      "Lab layout and bench design",
      "LIS integration",
      "Reagent rental and cost-per-test models",
      "Quality control and accreditation support",
    ],
    equipment: ["Chemistry Analyzers", "Hematology", "Immunoassay", "Microbiology", "Centrifuges", "Cold Chain"],
    outcomes: ["Faster sample-to-result times", "ISO 15189 readiness", "Reduced reagent stock-outs"],
  },
  {
    slug: "dialysis",
    title: "Renal & Dialysis Units",
    short: "Hemodialysis machines, RO water and full dialysis center build-outs.",
    image: solDialysis,
    overview:
      "End-to-end renal care units including hemodialysis machines, dialysis chairs, RO water treatment plants and reuse systems.",
    capabilities: [
      "RO plant design and installation",
      "Dialyzer reprocessing systems",
      "Infection-control loop design",
      "Nephrology team training",
    ],
    equipment: ["Hemodialysis Machines", "RO Plants", "Dialysis Chairs", "Water Loop Systems"],
    outcomes: ["Expanded county-level renal care", "Lower per-session operating cost", "Compliant water quality"],
  },
  {
    slug: "maternity-neonatal",
    title: "Maternity & Neonatal Care",
    short: "Labour beds, neonatal incubators, infant warmers and phototherapy.",
    image: solMaternity,
    overview:
      "Maternity wards, labour-delivery-recovery (LDR) rooms and Newborn Units equipped with incubators, radiant warmers, CPAP and resuscitation systems.",
    capabilities: [
      "LDR room planning",
      "NBU and SCBU equipment supply",
      "Neonatal resuscitation training",
      "Cold chain for vaccines",
    ],
    equipment: ["Incubators", "Radiant Warmers", "Phototherapy", "Fetal Monitors", "Labour Beds", "CPAP"],
    outcomes: ["Reduced neonatal mortality", "Higher safe-delivery rates", "Better thermoregulation"],
  },
  {
    slug: "cardiology",
    title: "Cardiology & Cath Lab",
    short: "ECG, echo, stress test and catheterization laboratories.",
    image: solCardiology,
    overview:
      "Cardiology departments and cath labs including ECG, echocardiography, stress test systems and full angiography suites with radiation shielding.",
    capabilities: [
      "Cath lab shielding and design",
      "Echo and ECG workflow integration",
      "Hemodynamic monitoring",
      "Cardiologist tele-reporting setup",
    ],
    equipment: ["ECG Machines", "Echo Systems", "Stress Test", "Cath Lab", "Holter", "Defibrillators"],
    outcomes: ["Earlier cardiac diagnosis", "In-country interventional capacity", "Reduced overseas referrals"],
  },
  {
    slug: "dental",
    title: "Dental Clinics",
    short: "Dental chairs, X-ray, autoclaves and complete clinic fit-outs.",
    image: solDental,
    overview:
      "Complete dental clinic packages including treatment chairs, intra-oral imaging, sterilization and surgery instruments.",
    capabilities: [
      "Dental operatory planning",
      "Intra-oral and panoramic imaging",
      "Sterilization workflow design",
      "Consumables supply contracts",
    ],
    equipment: ["Dental Chairs", "Intra-Oral X-Ray", "Panoramic X-Ray", "Autoclaves", "Compressors", "Instruments"],
    outcomes: ["Higher patient throughput", "Standardised infection control", "Reliable consumables pipeline"],
  },
  {
    slug: "ophthalmology",
    title: "Ophthalmology",
    short: "Slit lamps, OCT, phaco and full eye clinic equipment.",
    image: solOphtha,
    overview:
      "Eye care centers, screening camps and ophthalmic surgical theatres equipped with diagnostic and operative ophthalmology systems.",
    capabilities: [
      "Eye clinic design",
      "Cataract surgery suite setup",
      "Refraction workflow",
      "Outreach camp equipment kits",
    ],
    equipment: ["Slit Lamps", "OCT", "Phacoemulsification", "Autorefractors", "Tonometers", "Operating Microscopes"],
    outcomes: ["Expanded cataract surgery capacity", "Earlier glaucoma detection", "Outreach screening reach"],
  },
  {
    slug: "rehabilitation",
    title: "Rehabilitation & Physiotherapy",
    short: "Physio, ortho rehab and assistive technology rooms.",
    image: solRehab,
    overview:
      "Physiotherapy and rehabilitation departments with electrotherapy, exercise systems, parallel bars and mobility solutions.",
    capabilities: [
      "Physio room design",
      "Hydrotherapy planning",
      "Orthotics and assistive devices",
      "Therapist training",
    ],
    equipment: ["Electrotherapy", "Ultrasound Therapy", "Parallel Bars", "Exercise Bikes", "Tilt Tables"],
    outcomes: ["Faster post-surgical recovery", "Better mobility outcomes", "Sustainable rehab programs"],
  },
  {
    slug: "hospital-furniture",
    title: "Hospital Furniture & Wards",
    short: "Electric beds, trolleys, cabinets and complete ward fit-outs.",
    image: solFurniture,
    overview:
      "Inpatient ward equipment including electric and manual beds, bedside lockers, examination couches, stretcher trolleys and waiting area furniture.",
    capabilities: [
      "Ward layout planning",
      "Custom nurse-station fabrication",
      "Patient-flow furniture design",
    ],
    equipment: ["ICU Beds", "Ward Beds", "Bedside Cabinets", "Stretchers", "Examination Couches", "Drug Trolleys"],
    outcomes: ["Higher patient comfort", "Better nursing ergonomics", "Standardised ward design"],
  },
  {
    slug: "medical-gas",
    title: "Medical Gas & Hospital Infrastructure",
    short: "Oxygen, vacuum, compressed air and CSSD systems.",
    image: solMedgas,
    overview:
      "Central medical gas pipeline systems, oxygen plants, vacuum, compressed air and CSSD/sterilization departments.",
    capabilities: [
      "Medical gas pipeline design and installation",
      "On-site PSA oxygen plants",
      "CSSD planning and equipment",
      "Compliance with HTM and ISO standards",
    ],
    equipment: ["Oxygen Plants", "Manifolds", "Vacuum Systems", "Air Compressors", "Autoclaves", "Washer Disinfectors"],
    outcomes: ["Oxygen self-sufficiency", "Compliant sterilization", "Lower infection rates"],
  },
];

export const SOLUTIONS_BY_SLUG: Record<string, Solution> = Object.fromEntries(
  SOLUTIONS.map((s) => [s.slug, s]),
);

// Additional non-detail solution shown in catalog tiles
export const EXTRA_SOLUTIONS = [
  { title: "Biomedical Engineering", image: solBiomed, slug: "biomedical-engineering" },
  { title: "Healthcare IT & PACS", image: solIt, slug: "healthcare-it" },
];

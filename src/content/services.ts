import type { Service } from "./types";
import { routes } from "./site";

export const services: Service[] = [
  {
    "id": "heat-pump",
    "name": "Heat Pump Installation",
    "path": "/heating-heat-pump-installation/",
    "title": "Heat Pump Installation",
    "seoTitle": "Heat Pump Installation in San Jose, CA",
    "summary": "One electric system for year-round heating and cooling.",
    "introduction": "Professional heat pump installation and replacement by Cozy House. We install high-efficiency ducted and ductless systems for reliable year-round heating and cooling.",
    "photo": {
      "src": "/images/heat-pump-installation-hero-960.webp",
      "alt": "Mitsubishi Electric outdoor heat pump installed on a concrete pad beside a home",
      "position": "45% 52%",
      "sizes": [640, 960, 1280]
    },
    "benefits": [
      {
        "title": "Year-Round Comfort",
        "description": "Choose one system sized to heat and cool your home throughout the year."
      },
      {
        "title": "Ducted or Ductless",
        "description": "Review whether existing ducts can serve the new system or whether ductless zones would better fit your home."
      },
      {
        "title": "Upgrade Planning",
        "description": "Review electrical capacity, installation requirements, and potentially available incentives before choosing equipment."
      }
    ],
    "process": [
      {
        "title": "Assess the home",
        "description": "Review insulation, airflow and equipment locations, then size the system for the house."
      },
      {
        "title": "Compare configurations",
        "description": "Discuss ducted, ductless or hybrid options and their installation requirements."
      },
      {
        "title": "Installation & Final Inspection",
        "description": "Install the selected system, test heating and cooling operation, explain thermostat controls, and coordinate applicable final inspections."
      }
    ],
    "faqs": [
      {
        "question": "Can a heat pump use my existing ducts?",
        "answer": "Often, if the ducts are correctly sized and in good condition. We check airflow and leakage first."
      },
      {
        "question": "Will I need a new electrical panel?",
        "answer": "It depends on available capacity and the equipment selected. A load assessment can identify alternatives before an upgrade is proposed."
      },
      {
        "question": "How much does heat pump installation cost?",
        "answer": "Cost depends on the system size and configuration, installation access, and any ductwork or electrical changes. A home assessment helps determine the scope for an estimate."
      },
      {
        "question": "Can a heat pump replace both my furnace and air conditioner?",
        "answer": "Yes. A properly sized heat pump can provide both heating and cooling. The home’s heating load, ductwork, and electrical capacity help determine the right configuration."
      },
      {
        "question": "Are rebates available for heat pump installation?",
        "answer": "Some utility and regional programs may cover eligible installations. Check your ZIP code, utility, and equipment eligibility before purchasing, since requirements and funding can change."
      },
      {
        "question": "How long does heat pump installation take?",
        "answer": "Scheduling depends on the equipment, access, ductwork or electrical changes, and any required permits or inspections. Ask for a project schedule once the scope is clear."
      }
    ],
    "related": [
      "mini-split",
      "ductwork",
      "panel"
    ]
  },
  {
    "id": "mini-split",
    "name": "Ductless Mini Split Installation",
    "path": "/services/mini-splits/",
    "title": "Ductless Mini Split Installation",
    "seoTitle": "Mini Split Installation San Jose, CA",
    "summary": "Individually controlled heating and cooling for rooms or zones.",
    "introduction": "Professional ductless mini split installation for efficient heating and cooling. Cozy House specializes in Mitsubishi Electric single-zone and multi-zone systems.",
    "photo": {
      "src": "/images/mini-split-installation-960.webp",
      "alt": "Ductless mini split indoor unit installed high on a finished room wall",
      "position": "50% 15%",
      "sizes": [640, 960, 1280]
    },
    "benefits": [
      {
        "title": "Room-by-Room Comfort",
        "description": "Plan temperature control based on how each room is used."
      },
      {
        "title": "Flexible Installation Options",
        "description": "Evaluate wall-mounted, ceiling-mounted, and other compatible indoor unit configurations."
      },
      {
        "title": "Proper System Sizing",
        "description": "Review room sizes, heating and cooling requirements, and indoor-to-outdoor unit compatibility."
      }
    ],
    "process": [
      {
        "title": "Plan the zones",
        "description": "Identify room loads, indoor-unit positions and how doors affect airflow."
      },
      {
        "title": "Map the connections",
        "description": "Review outdoor-unit location, line routing, drainage and electrical access."
      },
      {
        "title": "Installation & Final Inspection",
        "description": "Install the selected system, verify operation in each zone, explain the controls and filter maintenance, and coordinate applicable inspections."
      }
    ],
    "faqs": [
      {
        "question": "Can one wall unit heat several closed rooms?",
        "answer": "Usually a wall unit is best at conditioning the room it serves. A multi-zone design can account for frequently closed doors."
      },
      {
        "question": "Can I add a mini split to an existing HVAC system?",
        "answer": "Yes. It can serve one space independently while your main system handles the rest of the house."
      },
      {
        "question": "How many indoor units can connect to one outdoor unit?",
        "answer": "A single-zone system serves one indoor unit. The number of units on a multi-zone system depends on the outdoor model, approved equipment combinations, and the loads of the rooms it serves."
      },
      {
        "question": "Does a mini split need a dedicated electrical circuit?",
        "answer": "Many systems require a dedicated circuit. The selected model’s instructions, existing electrical supply, and local requirements determine what is needed."
      },
      {
        "question": "Are rebates available for ductless mini splits?",
        "answer": "Some programs may cover qualifying ductless heat pumps. Check the utility or program administrator’s requirements for equipment, project type, and application timing."
      },
      {
        "question": "How much does ductless mini split installation cost?",
        "answer": "Cost depends on the number of zones, indoor unit types, line routing, and electrical work. Assessing the layout and equipment choices helps define the estimate."
      }
    ],
    "related": [
      "heat-pump",
      "ac",
      "ductwork"
    ]
  },
  {
    "id": "furnace",
    "name": "Furnace Installation & Replacement",
    "path": "/furnace-replacement/",
    "title": "Furnace Installation & Replacement",
    "seoTitle": "Furnace Installation & Replacement San Jose",
    "summary": "Right-sized replacements for dependable forced-air heating.",
    "introduction": "Professional furnace installation and replacement by Cozy House. We install efficient heating systems and replace outdated equipment to improve home comfort.",
    "photo": {
      "src": "/images/furnace-installation-hero-960.webp",
      "alt": "Residential furnace installation and replacement by Cozy House",
      "position": "48% 55%",
      "sizes": [640, 960, 1280]
    },
    "benefits": [
      {
        "title": "Right-Sized Equipment",
        "description": "Select output based on the home and duct system rather than the old unit’s nameplate alone."
      },
      {
        "title": "Venting Review",
        "description": "Check combustion air, exhaust routing and condensate needs for the proposed model."
      },
      {
        "title": "Cooling Compatibility",
        "description": "Consider how the replacement furnace will work with existing or future cooling."
      }
    ],
    "process": [
      {
        "title": "Inspect the setup",
        "description": "Document the furnace, gas and electrical connections, venting and return air."
      },
      {
        "title": "Review options",
        "description": "Compare suitable equipment, the work required and whether a heat pump is worth considering."
      },
      {
        "title": "Installation & Final Inspection",
        "description": "Install the selected furnace, verify airflow and safety controls, and coordinate applicable permit inspections."
      }
    ],
    "faqs": [
      {
        "question": "Can I replace a furnace without replacing my AC?",
        "answer": "Sometimes. The indoor coil, blower and controls need a compatibility review."
      },
      {
        "question": "How can I compare a furnace with a heat pump?",
        "answer": "Start with installation work, fuel and electric rates, duct needs and whether you also want cooling."
      },
      {
        "question": "How long does furnace replacement take?",
        "answer": "The schedule depends on equipment access and whether venting, ducts, gas piping, or electrical connections need changes. Permit and inspection timing can also affect the overall schedule."
      },
      {
        "question": "Do I need a permit to replace my furnace?",
        "answer": "San Jose requires a mechanical permit for furnace replacement. Requirements depend on where the home is located, so confirm with the local building department before work starts."
      },
      {
        "question": "Can I replace my gas furnace with a heat pump?",
        "answer": "Often, yes. An assessment can determine whether the existing ducts and electrical supply can support a heat pump and whether any changes are needed."
      },
      {
        "question": "How much does furnace installation cost?",
        "answer": "Cost depends on the furnace, access, and any changes to venting, ductwork, or connections. An assessment identifies what the estimate needs to include."
      }
    ],
    "related": [
      "furnace-repair",
      "heat-pump",
      "ductwork"
    ]
  },
  {
    "id": "furnace-repair",
    "name": "Furnace Repair",
    "path": "/services/furnace-repair/",
    "title": "Furnace Repair",
    "heading": "Furnace Repair & Diagnostics",
    "seoTitle": "Furnace Repair San Jose, CA",
    "summary": "Find the cause of no heat, frequent cycling or uneven airflow.",
    "introduction": "Cozy House provides professional furnace diagnostics and repair services to identify heating problems and restore reliable operation.",
    "photo": {
      "src": "/images/furnace-repair-hero-v2-960.webp",
      "alt": "Professional furnace repair and diagnostics by Cozy House",
      "position": "50% 50%",
      "sizes": [640, 960, 1280]
    },
    "benefits": [
      {
        "title": "A Diagnosis First",
        "description": "Identify the underlying fault before replacing parts."
      },
      {
        "title": "Clear Repair Options",
        "description": "Discuss likely repair scope and availability of parts before authorizing work."
      },
      {
        "title": "Recheck After Repair",
        "description": "Confirm the furnace completes a normal heating cycle."
      }
    ],
    "process": [
      {
        "title": "Gather symptoms",
        "description": "Tell us about error codes, unusual sounds or when the problem started."
      },
      {
        "title": "Test the system",
        "description": "Check sequence of operation, controls and airflow to isolate the fault."
      },
      {
        "title": "Explain Findings & Verify Repair",
        "description": "Explain the diagnosis and available options, then verify normal heating operation after approved repair work."
      }
    ],
    "faqs": [
      {
        "question": "What should I note before a visit?",
        "answer": "Write down any error code, which rooms are affected and whether the blower or burners start. Avoid repeatedly resetting the equipment."
      },
      {
        "question": "When is replacement worth discussing?",
        "answer": "Frequent breakdowns, hard-to-source parts or a major repair on older equipment can justify comparing both options."
      },
      {
        "question": "Why is my furnace running but not producing heat?",
        "answer": "The blower can run even if the furnace is not heating. Thermostat settings, ignition problems, or a safety shutdown are possible causes. A diagnostic visit can identify the fault."
      },
      {
        "question": "Why does my furnace keep turning on and off?",
        "answer": "Frequent cycling can come from restricted airflow, a thermostat issue, or a control or safety fault. Note how quickly it shuts off to help with diagnosis."
      },
      {
        "question": "How much does furnace repair cost?",
        "answer": "Cost depends on the cause, parts, and work needed. A diagnosis helps narrow down the repair scope before you approve work."
      },
      {
        "question": "When should I replace my furnace instead of repairing it?",
        "answer": "Compare repair and replacement when an older furnace breaks down repeatedly, parts are hard to obtain, or a major repair offers limited useful life."
      }
    ],
    "related": [
      "furnace",
      "heat-pump",
      "ductwork"
    ]
  },
  {
    "id": "ac",
    "name": "AC Installation & Replacement",
    "path": "/air-conditioner-installations/",
    "title": "AC Installation & Replacement",
    "seoTitle": "AC Installation & Replacement San Jose",
    "summary": "Central cooling sized for your home and its airflow.",
    "introduction": "Professional air conditioning installation and replacement by Cozy House. We install efficient central AC systems and provide residential cooling solutions.",
    "photo": {
      "src": "/images/ac.webp",
      "alt": "Outdoor residential air-conditioning units being serviced"
    },
    "benefits": [
      {
        "title": "Proper System Sizing",
        "description": "Evaluate your home's cooling needs, equipment capacity, and airflow requirements."
      },
      {
        "title": "Equipment Compatibility",
        "description": "Review compatibility with the existing furnace, indoor coil, ductwork, and electrical system."
      },
      {
        "title": "Airflow & Comfort",
        "description": "Plan for balanced air distribution and consistent cooling throughout the home."
      }
    ],
    "process": [
      {
        "title": "Review cooling needs",
        "description": "Check rooms that run warm, current equipment, ducts and outdoor access."
      },
      {
        "title": "Choose the system",
        "description": "Compare compatible equipment and discuss circuit, drain and line-set requirements."
      },
      {
        "title": "Installation & Final Inspection",
        "description": "Install the selected equipment, verify airflow and cooling operation, and coordinate applicable inspections."
      }
    ],
    "faqs": [
      {
        "question": "Should I consider a heat pump instead?",
        "answer": "If you also plan to replace your heating system, a heat pump can cover both needs. Compare project scope and operating costs for your home."
      },
      {
        "question": "Does a larger AC cool better?",
        "answer": "Oversized equipment can cycle too quickly. A sizing assessment helps match capacity to the actual load."
      },
      {
        "question": "How much does a new AC installation cost?",
        "answer": "Cost depends on capacity, equipment, access, and any indoor coil, ductwork, or electrical changes. An assessment identifies the work needed for an estimate."
      },
      {
        "question": "Can I replace my AC without replacing my furnace?",
        "answer": "Sometimes. The existing furnace blower and controls must work with the new AC and its compatible indoor coil. An assessment also checks airflow."
      },
      {
        "question": "How long does AC replacement take?",
        "answer": "The schedule depends on access, equipment, and whether the indoor coil, refrigerant lines, ducts, or electrical connections need changes. Required inspections can affect the overall schedule."
      },
      {
        "question": "Do I need a permit for AC replacement?",
        "answer": "San Jose requires permits for air conditioning installations. Check with the local building department about the permits and inspections for your address and replacement scope."
      }
    ],
    "related": [
      "ac-repair",
      "heat-pump",
      "mini-split"
    ]
  },
  {
    "id": "ac-repair",
    "name": "AC Repair",
    "path": "/services/ac-repair/",
    "title": "AC Repair",
    "heading": "AC Repair & Diagnostics",
    "seoTitle": "AC Repair in San Jose, CA",
    "summary": "Troubleshooting for weak cooling, warm air or a system that won’t start.",
    "introduction": "Professional air conditioning diagnostics and repair services to identify cooling problems and restore reliable system performance.",
    "photo": {
      "src": "/images/ac.webp",
      "alt": "Technician attending residential outdoor cooling equipment"
    },
    "benefits": [
      {
        "title": "Find the Cause",
        "description": "Inspect relevant indoor and outdoor components instead of guessing at the failed part."
      },
      {
        "title": "Understand Your Options",
        "description": "Review repair scope and whether it makes sense for the system’s condition."
      },
      {
        "title": "Verify Cooling",
        "description": "Check that the system runs through a normal cooling cycle."
      }
    ],
    "process": [
      {
        "title": "Describe the problem",
        "description": "Note when it started, where cooling is weak and whether the thermostat shows an error."
      },
      {
        "title": "Test equipment and airflow",
        "description": "Inspect the cooling sequence and identify the conditions causing the symptom."
      },
      {
        "title": "Repair & Verify Operation",
        "description": "Complete approved repairs and test the system to confirm normal cooling operation."
      }
    ],
    "faqs": [
      {
        "question": "Why is my coil icing up?",
        "answer": "Restricted airflow or a refrigerant fault can both contribute. Turn cooling off and arrange a diagnosis."
      },
      {
        "question": "What if only one room is hot?",
        "answer": "Room-specific issues may involve airflow, ducts or solar gain. Describe the pattern when you request service."
      },
      {
        "question": "Why is my AC running but not cooling?",
        "answer": "Possible causes include restricted airflow, a frozen indoor coil, an outdoor unit fault, or a refrigerant problem. A diagnosis can distinguish between them."
      },
      {
        "question": "How much does AC repair cost?",
        "answer": "Cost depends on the fault, required parts, and labor. If the problem is airflow or equipment compatibility, the scope may differ from a component repair."
      },
      {
        "question": "Should I repair or replace my AC?",
        "answer": "Compare the repair scope with the system’s age, condition, repair history, and parts availability. A replacement estimate can help when a major repair is needed."
      },
      {
        "question": "Why does my AC keep turning on and off?",
        "answer": "Short cycling can be caused by thermostat or control problems, restricted airflow, or equipment that is too large for the cooling load. Diagnosis can identify the cause."
      }
    ],
    "related": [
      "ac",
      "ductwork",
      "mini-split"
    ]
  },
  {
    "id": "ductwork",
    "name": "Ductwork",
    "path": "/duotwork-repair/",
    "title": "Air Duct Repair & Replacement",
    "seoTitle": "Air Duct Repair & Replacement San Jose",
    "summary": "Improve how conditioned air reaches the rooms you use.",
    "introduction": "Improve your home’s airflow and HVAC performance with professional air duct repair, replacement, and residential ductwork installation.",
    "photo": {
      "src": "/images/ductwork.webp",
      "alt": "Installer fitting flexible HVAC ductwork to a ceiling opening"
    },
    "benefits": [
      {
        "title": "Proper Airflow",
        "description": "Improve airflow distribution to help maintain consistent comfort throughout your home."
      },
      {
        "title": "Duct Sealing & Insulation",
        "description": "Identify air leaks, damaged insulation, and inefficient duct connections."
      },
      {
        "title": "HVAC System Compatibility",
        "description": "Ensure your ductwork is appropriately sized and configured for the heating and cooling system."
      }
    ],
    "process": [
      {
        "title": "Inspect Existing Ductwork",
        "description": "Evaluate accessible ductwork, airflow restrictions, insulation, and damaged connections."
      },
      {
        "title": "Repair or Replacement Plan",
        "description": "Recommend appropriate repairs, sealing, insulation improvements, or replacement."
      },
      {
        "title": "Installation & Airflow Verification",
        "description": "Complete the approved work, check duct connections, and verify airflow."
      }
    ],
    "faqs": [
      {
        "question": "Can you keep part of my existing ductwork?",
        "answer": "Yes, when those sections are sound and sized for the planned system."
      },
      {
        "question": "What if my home may have asbestos-containing material?",
        "answer": "Tell us before the visit. Leave suspected asbestos-containing materials undisturbed until a qualified asbestos professional has evaluated them."
      },
      {
        "question": "How do I know if my air ducts need replacement?",
        "answer": "An inspection can check for crushed or disconnected ducts, failing insulation, or duct sizes that restrict airflow. Uneven comfort alone does not identify which work is needed."
      },
      {
        "question": "Can you repair ducts without replacing the entire system?",
        "answer": "Yes, when damage is limited and the remaining ducts are sound and sized for the equipment. The repair may involve sealing, reconnecting, or replacing individual sections."
      },
      {
        "question": "How much does air duct replacement cost?",
        "answer": "Cost depends on the number and length of runs, access, materials, and any changes to the duct layout. An inspection defines the work for an estimate."
      },
      {
        "question": "Will new ductwork improve HVAC efficiency?",
        "answer": "It can when the existing ducts leak, lack insulation, or restrict airflow. The result depends on the condition of the original ducts and how well the new layout is sized, sealed, and insulated."
      }
    ],
    "related": [
      "heat-pump",
      "ac",
      "furnace"
    ]
  },
  {
    "id": "water-heater",
    "name": "Heat Pump Water Heater Installation",
    "path": "/water-heater/",
    "title": "Heat Pump Water Heater Installation",
    "seoTitle": "Heat Pump Water Heater Installation San Jose",
    "seoDescription": "Upgrade to an energy-efficient heat pump water heater with professional installation by Cozy House. We specialize in installation and replacement, including Rheem systems, and help homeowners understand available rebates.",
    "summary": "Electric hot water with equipment sized for your household.",
    "introduction": "Upgrade to an energy-efficient heat pump water heater with professional installation by Cozy House. We install and replace qualifying systems, evaluate electrical and plumbing requirements, and help homeowners explore available rebates.",
    "photo": {
      "src": "/images/water-heater.webp",
      "alt": "Heat pump water heater tank with top-mounted heat pump assembly"
    },
    "benefits": [
      {
        "title": "Proper Water Heater Sizing",
        "description": "Select the appropriate tank capacity based on your household's hot water needs."
      },
      {
        "title": "Electrical Requirements",
        "description": "Evaluate the existing electrical supply and determine whether a dedicated circuit or panel upgrade may be needed."
      },
      {
        "title": "Installation Requirements",
        "description": "Review available space, airflow, condensate drainage, and plumbing connections."
      }
    ],
    "process": [
      {
        "title": "In-Home Assessment",
        "description": "Evaluate your existing water heater, household hot water needs, electrical capacity, and installation space."
      },
      {
        "title": "Equipment Selection & Rebate Review",
        "description": "Recommend appropriate equipment and review potentially available rebates and financing programs."
      },
      {
        "title": "Installation & Final Inspection",
        "description": "Install the system, verify operation, and coordinate required permits and inspections."
      }
    ],
    "promotion": {
      "title": "Rebates & Financing May Be Available",
      "description": "Explore local incentives and financing options for qualifying heat pump water heater installations.",
      "href": "/financing-rebates/#zip-lookup",
      "label": "Check Available Programs by ZIP Code"
    },
    "faqs": [
      {
        "question": "Can I replace my gas water heater with a heat pump water heater?",
        "answer": "Yes, if the site can support the chosen equipment. An assessment checks the electrical supply, plumbing, air space, and how to retire the old gas connection."
      },
      {
        "question": "Does a heat pump water heater need a dedicated electrical circuit?",
        "answer": "It depends on the model. Many 240-volt models require a dedicated circuit, while 120-volt models vary. An assessment checks the manufacturer’s requirements against the existing supply."
      },
      {
        "question": "How much space does a heat pump water heater require?",
        "answer": "The equipment needs enough surrounding air, service clearance, and room for drainage. Requirements vary by model and may differ for a vented or ducted installation."
      },
      {
        "question": "Are rebates available for heat pump water heater installation?",
        "answer": "Some programs may cover eligible models and installations. Check available programs by ZIP code and confirm current terms with the administrator before purchasing."
      },
      {
        "question": "How long does installation take?",
        "answer": "Timing depends on access, equipment availability, electrical or plumbing changes, and permits or inspections. An assessment can identify which steps your project needs."
      },
      {
        "question": "Will a heat pump water heater provide enough hot water for my family?",
        "answer": "A properly sized model can meet household demand. Compare the first-hour rating and recovery with your busiest period of hot water use, such as back-to-back showers."
      }
    ],
    "related": [
      "panel",
      "heat-pump",
      "mini-split"
    ]
  },
  {
    "id": "panel",
    "name": "Electrical Panel Upgrades",
    "path": "/services/electrical-panels/",
    "title": "Electrical Panel Upgrades & Replacement",
    "seoTitle": "Electrical Panel Upgrades San Jose, CA",
    "seoDescription": "Professional electrical panel upgrades, replacements, and subpanel installation. Cozy House provides 100A to 200A service upgrades, electrical capacity improvements, and permit coordination.",
    "summary": "Make room for HVAC, hot water and other planned electric loads.",
    "introduction": "Cozy House specializes in residential electrical panel upgrades, replacements, and subpanel installations. From 100A to 200A service upgrades to permit and utility coordination, we help prepare your home for modern electrical needs.",
    "photo": {
      "src": "/images/panel.webp",
      "alt": "Close-up of circuit breakers inside an electrical distribution panel"
    },
    "benefits": [
      {
        "title": "Electrical Load Assessment",
        "description": "Evaluate your home's electrical capacity and requirements for HVAC, EV chargers, and future upgrades."
      },
      {
        "title": "Panel & Service Upgrade Options",
        "description": "Determine whether your home needs a panel replacement, subpanel, or electrical service upgrade."
      },
      {
        "title": "Permits & Utility Coordination",
        "description": "Review city permit requirements, inspections, and PG&E coordination when applicable."
      }
    ],
    "process": [
      {
        "title": "Electrical Assessment",
        "description": "Inspect the existing electrical panel, service capacity, and planned electrical loads."
      },
      {
        "title": "Upgrade Planning & Permits",
        "description": "Determine the appropriate panel or subpanel configuration and coordinate permit and utility requirements."
      },
      {
        "title": "Installation & Final Inspection",
        "description": "Complete the approved electrical work, verify operation, and coordinate required inspections and utility connection when applicable."
      }
    ],
    "promotion": {
      "title": "Rebates & Financing for Electrical Upgrades",
      "description": "Some electrical panel upgrades may qualify for local incentives or financing when completed as part of an eligible home electrification project.",
      "href": "/financing-rebates/",
      "label": "Explore Rebates & Financing"
    },
    "faqs": [
      {
        "question": "Do I need to upgrade my electrical panel from 100A to 200A?",
        "answer": "A load assessment can show whether the existing service can support planned equipment. The condition of the panel, available circuits, and load management options also affect the decision."
      },
      {
        "question": "What's the difference between a panel replacement and a service upgrade?",
        "answer": "A panel replacement changes the equipment that distributes power to your circuits. A service upgrade changes the capacity the utility supplies and can involve the meter or service conductors."
      },
      {
        "question": "Can I install a heat pump without upgrading my electrical panel?",
        "answer": "Often, yes. It depends on the heat pump’s electrical requirements, available capacity, and circuit space. Equipment selection or load management may avoid a larger upgrade."
      },
      {
        "question": "How long does an electrical panel upgrade take?",
        "answer": "Timing depends on the scope, permits, inspections, and any utility disconnect or service change. Utility scheduling can affect the overall timeline."
      },
      {
        "question": "Do electrical panel upgrades require permits and PG&E approval?",
        "answer": "Panel upgrades generally require a local electrical permit and inspection. Projects involving service changes or utility disconnects also require coordination with the serving utility, including PG&E where applicable."
      },
      {
        "question": "Are rebates or financing available for electrical panel upgrades?",
        "answer": "Some programs may support panel work as part of a qualifying electrification project. Check local requirements and financing terms before starting work."
      }
    ],
    "related": [
      "heat-pump",
      "water-heater",
      "mini-split"
    ]
  },
  {
    id: "indoor-air-quality",
    name: "Indoor Air Quality",
    path: routes.indoorAirQuality,
    title: "Indoor Air Quality & Ventilation Installation",
    heading: "Indoor Air Quality & Ventilation",
    seoTitle: "Indoor Air Quality & Ventilation Installation",
    seoDescription: "Cozy House installs whole house fans, bathroom exhaust fans, ERV ventilation systems, and high-efficiency HVAC air filtration in Santa Clara and San Mateo counties.",
    summary: "Plan whole house fans, bathroom exhaust fans, ERV ventilation, and HVAC air filtration.",
    introduction: "Improve your home's ventilation and indoor air quality with professionally installed whole house fans, bathroom exhaust fans, energy recovery ventilators, and high-efficiency HVAC air filtration systems.",
    offerings: [
      {
        id: "whole-house-fan",
        title: "Whole House Fan Installation",
        description: "Cool your home with fresh outdoor air while reducing the need for air conditioning when outdoor conditions are suitable.",
        details: ["Whole house fan installation", "Airflow and sizing evaluation", "Attic ventilation considerations", "Electrical requirements", "Installation and applicable permits"],
      },
      {
        id: "bathroom-exhaust-fan",
        title: "Bathroom Exhaust Fan Installation",
        description: "Improve bathroom ventilation and help remove excess moisture with a properly sized exhaust fan.",
        details: ["New bathroom exhaust fan installation", "Replacement of existing fans", "Ventilation duct installation", "Exterior exhaust termination", "Humidity-sensing fan options"],
      },
      {
        id: "erv",
        title: "ERV Installation",
        subtitle: "Energy Recovery Ventilator",
        description: "Bring controlled fresh air into your home while exhausting stale indoor air with an energy recovery ventilation system.",
        details: ["Whole-home ERV installation", "Fresh air ventilation", "Integration with existing HVAC systems when compatible", "Dedicated ventilation ductwork", "Airflow balancing"],
      },
      {
        id: "hvac-filtration",
        title: "Ultra 99 HVAC Air Filtration",
        description: "High-efficiency whole-home air filtration for compatible ducted HVAC systems.",
        details: ["System compatibility", "Airflow and static pressure evaluation", "Filter accessibility", "Maintenance requirements"],
      },
    ],
    faqs: [
      {
        question: "What is the difference between a whole house fan and an ERV?",
        answer: "A whole house fan pulls cooler outdoor air through open windows to help cool the house. An energy recovery ventilator brings in outdoor air and exhausts indoor air while transferring some heat and moisture between the air streams.",
      },
      {
        question: "Can a whole house fan work with my existing HVAC system?",
        answer: "It can complement an existing system when outdoor air is cooler and suitable for ventilation. An assessment checks attic venting and combustion safety before recommending a fan.",
      },
      {
        question: "Does an ERV provide fresh air without opening windows?",
        answer: "Yes. A properly designed ERV uses dedicated outdoor intake and exhaust connections, so it can exchange indoor and outdoor air with windows closed.",
      },
      {
        question: "Can Ultra 99 filtration be added to my existing ducted HVAC system?",
        answer: "It depends on equipment compatibility, available space, airflow, and static pressure. Filter access and maintenance also matter when selecting a location.",
      },
      {
        question: "How often do high-efficiency HVAC filters need to be replaced?",
        answer: "Follow the filter manufacturer’s guidance. Runtime, pets, dust, and smoke can affect how quickly a filter loads, so check it more often when conditions change.",
      },
      {
        question: "Do bathroom exhaust fans need to vent outside?",
        answer: "Yes. Bathroom exhaust ducts should terminate outdoors so moisture is carried out of the home. The duct route and exterior termination should meet local requirements.",
      },
    ],
    related: ["ductwork", "heat-pump", "ac"],
  }
];

export const inquiryServices = services.map(({ id, name }) => ({ id, name }));

export function getService(id: Service["id"]) {
  const service = services.find(item => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

export function estimatePath(service: Service) {
  return `/contact/?service=${service.id}`;
}

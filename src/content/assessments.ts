import type { AssessmentConfig } from "@/lib/assessment";

/**
 * Rules for the "Is this right for your home?" assessment on each service page, keyed by service id.
 * Question ids match the `fit.items` ids in services.ts. Outcomes are preliminary guidance only: no load
 * calculations, diagnoses, guaranteed savings, eligibility, code compliance or equipment compatibility.
 */
const repairDisclaimer = "Recommendations are preliminary. The cause of the problem is confirmed during an in-home diagnosis.";

export const assessments: Record<string, AssessmentConfig> = {
  "heat-pump": {
    priority: ["aging", "no-ac", "new-system", "reduce-gas", "remodel-solar"],
    single: {
      aging: {
        title: "Consider a Heat Pump Replacement",
        body: "If your existing heating or cooling equipment is approaching the end of its useful life, this may be a good time to compare heat pump options. Cozy House can evaluate your current system, ductwork, and electrical requirements before recommending a replacement.",
        next: "Book an estimate before the old equipment fails, so there’s time to compare options instead of replacing it in a hurry.",
      },
      "new-system": {
        title: "One System for Heating and Cooling",
        body: "A heat pump may provide both heating and air conditioning through a single system. We can review ducted and ductless configurations to determine which option best suits your home.",
        next: "Ask us to compare ducted, ductless, and mixed configurations during the in-home estimate.",
      },
      "reduce-gas": {
        title: "Explore Electrification Options",
        body: "Replacing gas heating equipment with an electric heat pump may reduce your home’s reliance on natural gas. We’ll review equipment compatibility, heating requirements, and electrical capacity.",
        next: "Book an evaluation that includes your heating needs and your electrical panel.",
      },
      "no-ac": {
        title: "Add Cooling While Upgrading Heating",
        body: "A heat pump can be an option for homeowners who want air conditioning along with an updated heating system. We’ll assess the home’s layout and existing ductwork to recommend a suitable configuration.",
        next: "Book an in-home estimate so we can look at the layout and the condition of your ducts.",
      },
      "remodel-solar": {
        title: "Plan Your HVAC and Electrical Upgrades Together",
        body: "Home improvements can be an opportunity to coordinate HVAC equipment, electrical capacity, and future energy needs. Planning these changes together may help avoid unnecessary modifications later.",
        next: "Share your remodel or solar timeline when you book so the estimate can account for it.",
      },
    },
    combos: [
      {
        when: ["aging", "reduce-gas"],
        outcome: {
          title: "Plan a Heat Pump Replacement and Gas-to-Electric Conversion",
          body: "Aging equipment and a goal of using less gas point the same way: when the old system is replaced, an electric heat pump can take the place of another gas furnace. Planning before it fails leaves time to check heating requirements, ductwork, and electrical capacity.",
          next: "Book an estimate and mention that you’d like to move away from gas heating.",
        },
      },
      {
        when: ["new-system", "no-ac"],
        outcome: {
          title: "Explore a Combined Heating and Cooling Solution",
          body: "If you need new heating and want air conditioning for the first time, one heat pump may provide both. Whether that’s a ducted, ductless, or mixed system depends on your existing ducts and the layout of the home.",
          next: "Book an in-home estimate so we can check the ducts and compare configurations.",
        },
      },
      {
        when: ["remodel-solar", "reduce-gas"],
        outcome: {
          title: "Coordinate Home Electrification and HVAC Planning",
          body: "A remodel or solar project is a practical time to plan a move from gas heating to a heat pump. Looking at the heat pump, electrical capacity, and other planned electric appliances together may help avoid repeat electrical work.",
          next: "Share your project timeline when you book so we can plan the HVAC and electrical work together.",
        },
      },
      {
        when: ["aging", "no-ac"],
        outcome: {
          title: "Replace Aging Heating and Add Cooling",
          body: "Replacing aging heating equipment is a natural point to add air conditioning. A heat pump may handle both, depending on your ductwork and electrical service.",
          next: "Book an estimate before the old equipment fails so you can compare heat pump and furnace-plus-AC options.",
        },
      },
      {
        when: ["aging", "remodel-solar"],
        outcome: {
          title: "Time the Replacement With Your Project",
          body: "If the equipment is aging and a remodel or solar project is coming, replacing the system as part of that work can avoid opening walls or changing electrical service twice.",
          next: "Book an estimate early in the project so the HVAC scope fits your schedule.",
        },
      },
      {
        when: ["aging", "reduce-gas", "no-ac"],
        outcome: {
          title: "Replace Gas Heating With a Heat Pump That Also Cools",
          body: "Aging gas heating, a goal of using less gas, and no air conditioning together make a strong case for comparing heat pumps: one electric system may replace the furnace and add cooling. Ductwork and electrical capacity decide which configuration fits.",
          next: "Book an in-home estimate that covers your ducts, electrical panel, and heat pump options.",
        },
      },
    ],
  },

  "mini-split": {
    priority: ["no-ducts", "addition", "conversion", "preferences", "supplemental", "uneven"],
    single: {
      "no-ducts": {
        title: "Single-Zone Mini Split Assessment",
        body: "A room that was never connected to ductwork is a common fit for a single ductless indoor unit. The room’s size, windows, and insulation determine the capacity, and the wall layout decides where the indoor and outdoor units can go.",
        next: "Book a site evaluation and point out the room and possible outdoor unit locations.",
      },
      addition: {
        title: "Mini Split for a Home Addition",
        body: "New living space is often difficult to connect to the existing duct system. A ductless unit can serve the addition or ADU on its own, sized for that space rather than for the whole house.",
        next: "Share the addition’s size and layout when you book so we can plan the indoor and outdoor units.",
      },
      conversion: {
        title: "Mini Split for a Converted Space",
        body: "Garages and attics converted into living space usually have no ducts and different insulation than the rest of the home. A ductless unit sized for the room can heat and cool it independently.",
        next: "Book a site evaluation so we can check insulation, wall space, and line set routes.",
      },
      uneven: {
        title: "Evaluate Existing HVAC Airflow First",
        body: "A room that runs warmer or colder than the rest of the house can be caused by duct leaks, poor airflow, or insulation, not only by a lack of equipment. Checking the existing system first shows whether a mini split or a duct repair is the better fix.",
        next: "Book an evaluation that includes airflow at the problem room’s registers.",
      },
      preferences: {
        title: "Multi-Zone Configuration Assessment",
        body: "When people want different temperatures in different rooms, a multi-zone system gives each room its own indoor unit and controls. The number of zones and the outdoor unit size depend on which rooms are included.",
        next: "List the rooms you’d like to control separately when you book.",
      },
      supplemental: {
        title: "Supplemental Heating and Cooling",
        body: "A mini split can add comfort to a space the main system doesn’t fully reach, while the existing equipment keeps serving the rest of the home. It helps to confirm first that the main system is working as intended.",
        next: "Book a site evaluation for the room and a quick look at the existing system.",
      },
    },
    combos: [
      {
        when: ["no-ducts", "preferences"],
        outcome: {
          title: "Multi-Zone Configuration Assessment",
          body: "Several rooms without ductwork, each with its own comfort needs, can point to a multi-zone system: one outdoor unit serving an indoor unit in each room, with separate controls.",
          next: "List the rooms you’d like to include when you book so we can plan the zones.",
        },
      },
      {
        when: ["addition", "conversion"],
        outcome: {
          title: "Mini Splits for New Living Space",
          body: "An addition and a converted garage or attic can each be served by its own ductless unit, or by one multi-zone outdoor unit, depending on their distance from each other and their size.",
          next: "Share both spaces when you book so we can compare single-zone and multi-zone layouts.",
        },
      },
      {
        when: ["uneven", "supplemental"],
        outcome: {
          title: "Check the Existing System, Then Consider Supplemental Comfort",
          body: "A room that never quite matches the rest of the house may need a duct or airflow fix, a supplemental mini split, or both. Checking the existing system first keeps you from adding equipment to solve an airflow problem.",
          next: "Book an evaluation that covers the existing ducts and the problem room.",
        },
      },
    ],
  },

  furnace: {
    priority: ["safety", "compare-heat-pump", "aging", "repairs", "uneven", "renovation"],
    single: {
      aging: {
        title: "Compare Repair and Replacement",
        body: "An older furnace isn’t automatically due for replacement. An inspection shows the condition of the heat exchanger, burners, and blower so you can weigh continued repairs against a new furnace or a heat pump.",
        next: "Book an inspection and plan for the comparison before the heating season.",
      },
      repairs: {
        title: "Weigh the Repair Against Replacement",
        body: "Repeated service calls, or a major repair quoted on an older unit, are a good reason to compare the cost of the repair with replacement options before deciding.",
        next: "Have the repair quote on hand when we review the system.",
      },
      uneven: {
        title: "Check Airflow and Ductwork Before Replacing",
        body: "Cold rooms and long run times can come from ductwork, filters, or airflow rather than the furnace itself. A new furnace won’t fix a duct problem, so it’s worth checking both.",
        next: "Book an evaluation that includes the ductwork and airflow at the cold rooms.",
      },
      safety: {
        title: "Have the Safety Concern Checked First",
        body: "Odors, repeated safety shutdowns, or a problem found during service should be diagnosed before any decision about replacement. If you smell gas, leave the home and contact your utility first.",
        next: "Schedule a diagnosis; replacement can be discussed once the cause is known.",
      },
      renovation: {
        title: "Plan the Furnace With Your Other Upgrades",
        body: "Adding air conditioning, remodeling, or replacing ducts is a good time to choose heating equipment that matches the rest of the system.",
        next: "Share your project plans when you book so the equipment can be planned together.",
      },
      "compare-heat-pump": {
        title: "Compare a Furnace and a Heat Pump",
        body: "A new gas furnace and an electric heat pump each have trade-offs in equipment, electrical requirements, and cooling. Your ductwork, electrical service, and whether you want air conditioning help decide which fits.",
        next: "Ask for both options during the in-home estimate.",
      },
    },
    combos: [
      {
        when: ["aging", "repairs"],
        outcome: {
          title: "Plan a Replacement Before the Next Breakdown",
          body: "An aging furnace that needs frequent repairs is a common point to compare replacement options, so the decision isn’t made during a breakdown.",
          next: "Book an inspection and bring your recent repair history.",
        },
      },
      {
        when: ["aging", "compare-heat-pump"],
        outcome: {
          title: "Compare a New Furnace With a Heat Pump",
          body: "Replacing an aging furnace is the natural point to compare a new gas furnace with an electric heat pump. The choice depends on your ducts, electrical capacity, and whether you also want cooling.",
          next: "Ask for both options in the estimate before the old furnace fails.",
        },
      },
      {
        when: ["renovation", "compare-heat-pump"],
        outcome: {
          title: "Compare a Heat Pump With a Furnace and AC",
          body: "If you’re adding air conditioning or remodeling anyway, a heat pump may provide both heating and cooling, while a furnace with a separate AC is another route. Ductwork and electrical capacity shape the comparison.",
          next: "Share your project plans when you book so we can compare both setups.",
        },
      },
      {
        when: ["uneven", "repairs"],
        outcome: {
          title: "Diagnose Before Deciding",
          body: "Uneven heating together with frequent repairs can point to the furnace, the ductwork, or both. A full look at the system shows where the problem is before you commit to new equipment.",
          next: "Book an evaluation that covers the furnace and the ducts.",
        },
      },
    ],
  },

  "furnace-repair": {
    priority: ["odor", "no-heat", "error-codes", "cycling", "noise", "airflow"],
    disclaimer: repairDisclaimer,
    single: {
      "no-heat": {
        title: "Schedule a No-Heat Diagnosis",
        body: "When the furnace doesn’t start, or runs without warm air, the cause can range from the thermostat or a filter to ignition, flame sensing, or the blower. Testing narrows it down before any parts are replaced.",
        next: "Check that the thermostat is set to heat and the filter isn’t clogged, then schedule a diagnosis.",
      },
      cycling: {
        title: "Diagnose the Short Cycling",
        body: "A furnace that starts and shuts down quickly is often reacting to a safety control, such as overheating from restricted airflow or a flame-sensing problem. The fix depends on which control is tripping.",
        next: "Replace a dirty filter if you can, then schedule a diagnosis if the cycling continues.",
      },
      noise: {
        title: "Have the Noise Diagnosed",
        body: "Banging at ignition, squealing, or rattling point to different parts of the furnace. Describing when the noise happens helps the technician find the source.",
        next: "Note when the noise occurs, such as at startup or while running, before your appointment.",
      },
      "error-codes": {
        title: "Use the Error Code as a Starting Point",
        body: "A flashing status light or error code narrows the search, but the same code can have more than one cause. The technician confirms it with testing.",
        next: "Write down or photograph the code or blink pattern before calling.",
      },
      airflow: {
        title: "Check Airflow and Ductwork",
        body: "Weak airflow or cold rooms can come from a clogged filter, a blower problem, or leaking or disconnected ducts. Testing shows whether the furnace or the ducts need attention.",
        next: "Check the filter, then schedule a diagnosis that includes airflow at the weak registers.",
      },
      odor: {
        title: "Have the Odor Checked Promptly",
        body: "A brief dusty smell at the first start of the season is common, but lasting odors should be checked. If you smell gas, leave the home and contact your utility or emergency services first.",
        next: "Turn the furnace off if the smell persists and schedule a diagnosis.",
      },
    },
    combos: [
      {
        when: ["cycling", "airflow"],
        outcome: {
          title: "Check Airflow Behind the Short Cycling",
          body: "Short cycling together with weak airflow often points to restricted airflow, such as a clogged filter, closed registers, or duct problems, causing the furnace to overheat and shut down.",
          next: "Check the filter and open registers, then schedule a diagnosis if it continues.",
        },
      },
      {
        when: ["error-codes", "cycling"],
        outcome: {
          title: "Match the Error Code to the Cycling",
          body: "An error code combined with short cycling often identifies the safety control that’s stopping the furnace. The technician confirms the cause with testing before recommending a repair.",
          next: "Record the code or blink pattern before calling.",
        },
      },
    ],
    conflicts: [
      {
        when: ["no-heat", "cycling"],
        outcome: {
          title: "Symptoms That Can Point to Different Causes",
          body: "A furnace that sometimes won’t heat and sometimes shuts off quickly may have one fault, such as an ignition or overheating problem, or two separate issues. A diagnosis sorts out which applies.",
          next: "Note when each symptom happens and schedule a diagnosis.",
        },
      },
    ],
  },

  ac: {
    priority: ["no-ac", "aging", "repairs", "wont-cool", "furnace-remodel"],
    single: {
      aging: {
        title: "Plan Your AC Replacement",
        body: "An older air conditioner, especially one that uses R-22 refrigerant, is worth planning to replace before it fails on a hot day. The evaluation compares a new AC with a heat pump.",
        next: "Book an estimate outside of peak cooling season if you can.",
      },
      repairs: {
        title: "Compare Repair and Replacement",
        body: "Repeated service calls or refrigerant leaks can make continued repairs harder to justify on older equipment. An evaluation shows the system’s condition so you can compare the costs.",
        next: "Have your recent repair history on hand when we review the system.",
      },
      "wont-cool": {
        title: "Check Airflow and Sizing Before Replacing",
        body: "Rooms that won’t cool can come from duct leaks, airflow, or insulation as well as the equipment. Checking those first shows whether new equipment, duct work, or both would help.",
        next: "Book an evaluation that includes the ductwork and the warm rooms.",
      },
      "no-ac": {
        title: "Add Air Conditioning to Your Home",
        body: "Homes with forced-air heating and ducts can often add central cooling, but duct size, the furnace, and electrical capacity need to be checked. A heat pump is another option that adds cooling and replaces the heating equipment.",
        next: "Book an in-home estimate to review the ducts, furnace, and electrical service.",
      },
      "furnace-remodel": {
        title: "Match Heating and Cooling Equipment",
        body: "Replacing the furnace or remodeling is a good time to choose cooling equipment that works with the rest of the system, or to compare a heat pump that does both.",
        next: "Share your furnace or remodel plans when you book.",
      },
    },
    combos: [
      {
        when: ["aging", "repairs"],
        outcome: {
          title: "Plan a Replacement Before Peak Season",
          body: "An aging AC with frequent repairs or leaks is a common point to replace rather than repair again, ideally before the hottest weeks.",
          next: "Book an estimate and bring your recent repair history.",
        },
      },
      {
        when: ["no-ac", "furnace-remodel"],
        outcome: {
          title: "Plan Cooling With Your New Heating",
          body: "If you’re replacing the furnace or remodeling and have no AC, you can add matched cooling equipment now or compare a heat pump that provides both heating and cooling.",
          next: "Ask for both options during the in-home estimate.",
        },
      },
      {
        when: ["wont-cool", "aging"],
        outcome: {
          title: "Check the Ducts and the Equipment Together",
          body: "Rooms that won’t cool on an older system can come from worn equipment, duct problems, or both. Checking both before replacing helps make sure new equipment actually fixes the problem.",
          next: "Book an evaluation that covers the equipment and the ductwork.",
        },
      },
    ],
    conflicts: [
      {
        when: ["no-ac", "aging"],
        outcome: {
          title: "Confirm Whether You’re Adding or Replacing AC",
          body: "You’ve marked both no air conditioning and aging AC equipment. If part of the home has AC and part doesn’t, the estimate can cover both: replacing the existing unit and extending cooling to the rest.",
          next: "Tell us which rooms are cooled today when you book.",
        },
      },
      {
        when: ["no-ac", "repairs"],
        outcome: {
          title: "Confirm Whether You’re Adding or Replacing AC",
          body: "You’ve marked both no air conditioning and frequent AC repairs. If an older unit cools only part of the home, the estimate can look at replacing it and extending cooling.",
          next: "Tell us which rooms are cooled today when you book.",
        },
      },
    ],
  },

  "ac-repair": {
    priority: ["ice", "water", "wont-start", "warm-air", "cycling", "noise"],
    disclaimer: repairDisclaimer,
    single: {
      "warm-air": {
        title: "Diagnose the Warm Air",
        body: "Warm air from the vents can come from the thermostat, a dirty filter or coil, the outdoor unit not running, or a refrigerant problem. Testing narrows down the cause.",
        next: "Check the thermostat setting and filter, then schedule a diagnosis.",
      },
      "wont-start": {
        title: "Schedule a No-Start Diagnosis",
        body: "When the outdoor unit, the indoor blower, or both don’t start, the cause may be electrical, such as a breaker, capacitor, or control, or a safety switch. Testing shows which.",
        next: "Check the thermostat and breakers, then schedule a diagnosis.",
      },
      ice: {
        title: "Turn Cooling Off and Let the Ice Melt",
        body: "Ice on the coil or refrigerant lines often points to restricted airflow or a refrigerant issue. Running the system while it’s frozen can make things worse.",
        next: "Switch cooling off, run the fan if you can, and schedule a diagnosis.",
      },
      water: {
        title: "Check the Condensate Drain",
        body: "Water near the indoor unit is often a clogged or disconnected condensate drain, though a melting coil can also cause it. Catching it early limits water damage.",
        next: "Turn the system off if water is spreading and schedule a diagnosis.",
      },
      cycling: {
        title: "Diagnose the Cycling Problem",
        body: "A system that shuts off quickly, or runs without reaching the setpoint, can have an airflow, refrigerant, thermostat, or sizing issue. The pattern helps point to the cause.",
        next: "Note how long the system runs before shutting off, then schedule a diagnosis.",
      },
      noise: {
        title: "Have the Noise Checked",
        body: "Buzzing, grinding, or clicking from the outdoor unit can come from electrical parts or the fan motor. Checking it early can prevent a larger failure.",
        next: "Note when the noise happens and schedule a diagnosis.",
      },
    },
    combos: [
      {
        when: ["ice", "water"],
        outcome: {
          title: "Frozen Coil Melting Into the Drain Pan",
          body: "Ice on the coil and water near the indoor unit often go together: as the ice melts, it can overflow the drain pan. The underlying airflow or refrigerant cause still needs to be found.",
          next: "Turn cooling off, place towels if needed, and schedule a diagnosis.",
        },
      },
      {
        when: ["warm-air", "ice"],
        outcome: {
          title: "Turn Cooling Off and Check for Airflow or Refrigerant Problems",
          body: "Warm air and a frozen coil together often mean the ice is blocking airflow, which can come from a dirty filter, a blower problem, or low refrigerant.",
          next: "Switch cooling off, let the ice melt, and schedule a diagnosis.",
        },
      },
      {
        when: ["wont-start", "noise"],
        outcome: {
          title: "Check the Outdoor Unit’s Electrical Parts",
          body: "Buzzing or clicking from an outdoor unit that doesn’t start often points to an electrical component, such as a capacitor or contactor. A technician confirms it with testing.",
          next: "Leave the system off and schedule a diagnosis.",
        },
      },
    ],
    conflicts: [
      {
        when: ["wont-start", "cycling"],
        outcome: {
          title: "Symptoms That Can Point to Different Causes",
          body: "An AC that sometimes won’t start and sometimes cycles or runs constantly may have an intermittent electrical or control fault, or more than one problem. A diagnosis sorts out which applies.",
          next: "Note when each symptom happens and schedule a diagnosis.",
        },
      },
    ],
  },

  ductwork: {
    priority: ["damage", "new-equipment", "older", "weak-airflow", "uneven"],
    single: {
      uneven: {
        title: "Have the Duct System Inspected",
        body: "Rooms that are too hot or too cold can come from leaks, undersized runs, or poor balancing, as well as insulation or windows. An inspection shows whether the ducts are part of the problem.",
        next: "Book an inspection and note which rooms are uncomfortable.",
      },
      "weak-airflow": {
        title: "Check Airflow at the Weak Registers",
        body: "Registers that deliver little air often have a leaking, crushed, or disconnected duct behind them, or a run that’s too long or too small. Measuring airflow helps locate the cause.",
        next: "Book an inspection that includes the attic or crawl space.",
      },
      damage: {
        title: "Repair Damaged Ducts",
        body: "Crushed, torn, or disconnected ducts lose air into the attic or crawl space. Depending on the extent of the damage, sections can be repaired or replaced.",
        next: "Book an inspection; photos of the damage are helpful if you have them.",
      },
      "new-equipment": {
        title: "Plan Ductwork With Your New Equipment",
        body: "A heat pump or new AC may need different airflow than the old system. Checking duct size and condition before installation helps the new equipment perform as intended.",
        next: "Mention the planned equipment when you book so the ducts can be reviewed with it.",
      },
      older: {
        title: "Evaluate Older Ducts for Insulation and Leaks",
        body: "Original ducts often have deteriorated insulation and leaking joints. An inspection shows whether sealing, insulation, or replacement makes sense.",
        next: "Book an inspection of the attic or crawl space ducts.",
      },
    },
    combos: [
      {
        when: ["uneven", "weak-airflow"],
        outcome: {
          title: "Find Where the Airflow Is Lost",
          body: "Uneven temperatures together with weak registers often point to leaks, disconnected runs, or poor balancing in the duct system. Locating them shows whether sealing, repairs, or new runs are needed.",
          next: "Book an inspection and note which rooms and registers are affected.",
        },
      },
      {
        when: ["new-equipment", "older"],
        outcome: {
          title: "Replace or Upgrade Ducts With the New System",
          body: "Installing new equipment on older ducts is a natural point to check whether they can carry the airflow it needs, and to replace sections in poor condition.",
          next: "Book an inspection before the equipment is finalized.",
        },
      },
      {
        when: ["damage", "older"],
        outcome: {
          title: "Compare Repair and Replacement",
          body: "Damage on an older duct system can mean repairing sections or replacing the system, depending on how much of it is in poor condition.",
          next: "Book an inspection so the condition of the whole system can be assessed.",
        },
      },
    ],
  },

  "water-heater": {
    priority: ["limited-space", "electrical", "electric-tank", "electrify", "aging", "hot-water", "location"],
    single: {
      aging: {
        title: "Plan the Replacement Before the Tank Fails",
        body: "Replacing an aging water heater before it fails leaves time to consider a heat pump water heater instead of a like-for-like swap. The location, electrical supply, and plumbing decide whether it fits.",
        next: "Book a site assessment and share where the current water heater is installed.",
      },
      "electric-tank": {
        title: "Upgrade From an Electric Resistance Tank",
        body: "Replacing an existing electric tank with a heat pump water heater may reduce the electricity used to heat water. Many homes with electric tanks already have a 240-volt circuit, which can simplify the change.",
        next: "Note the tank’s size and location when you book.",
      },
      electrify: {
        title: "Replace a Gas Water Heater With a Heat Pump Model",
        body: "Moving from gas to a heat pump water heater is a common step in electrifying a home. It usually needs a new electrical circuit and a check of the space and drainage.",
        next: "Book a site assessment that includes your electrical panel.",
      },
      location: {
        title: "Confirm the Location Works",
        body: "Garages, basements, and utility rooms often have enough air volume and room for drainage. The assessment confirms clearances, condensate drainage, and electrical access.",
        next: "Share photos or measurements of the space when you book.",
      },
      electrical: {
        title: "Coordinate With Your Electrical Work",
        body: "If a panel upgrade or solar project is coming, planning the water heater circuit at the same time can avoid repeat electrical work. Some models run on a standard 120-volt circuit, which may also be an option.",
        next: "Share your electrical plans when you book.",
      },
      "hot-water": {
        title: "Size the Tank for Your Household",
        body: "Running out of hot water may mean the current tank is too small, aging, or not working properly. The assessment reviews tank size and household use before recommending a replacement.",
        next: "Note how many people live in the home and when you run short.",
      },
      "limited-space": {
        title: "Check Space and Airflow First",
        body: "Heat pump water heaters draw heat from the surrounding air, so a small closet may need venting or ducting, or a different location. The assessment checks whether the space can work.",
        next: "Share the space’s dimensions or photos when you book.",
      },
    },
    combos: [
      {
        when: ["aging", "electrify"],
        outcome: {
          title: "Replace Your Gas Water Heater With a Heat Pump Model",
          body: "An aging gas water heater is a natural point to switch to a heat pump water heater, rather than replacing gas with gas. The electrical circuit, space, and drainage need to be checked first.",
          next: "Book a site assessment before the old tank fails.",
        },
      },
      {
        when: ["aging", "electric-tank"],
        outcome: {
          title: "Upgrade Your Aging Electric Tank",
          body: "Replacing an older electric resistance tank with a heat pump water heater may reduce the electricity used for hot water, and the existing circuit may be reusable.",
          next: "Note the tank’s size and location when you book.",
        },
      },
      {
        when: ["electrify", "electrical"],
        outcome: {
          title: "Plan the Water Heater Into Your Electrification",
          body: "If you’re moving gas appliances to electric and planning electrical work, the water heater circuit can be planned with the panel or solar project. A load review shows what the panel can support.",
          next: "Share your electrification plans when you book.",
        },
      },
      {
        when: ["hot-water", "aging"],
        outcome: {
          title: "Replace and Resize the Water Heater",
          body: "An aging tank that runs out of hot water may be both worn and undersized. The replacement is a chance to choose a tank size that matches your household.",
          next: "Note the current tank size and your household’s usage when you book.",
        },
      },
    ],
    conflicts: [
      {
        when: ["location", "limited-space"],
        outcome: {
          title: "Confirm the Installation Space",
          body: "You’ve marked both a garage, basement, or utility room and limited space. Heat pump water heaters need enough surrounding air and clearance, so the assessment checks the exact spot and whether venting or a different location is needed.",
          next: "Share photos and measurements of the space when you book.",
        },
      },
    ],
  },

  panel: {
    priority: ["limitations", "capacity", "load-management", "electrification", "hvac", "water-heater"],
    single: {
      capacity: {
        title: "Start With a Load Calculation",
        body: "A full panel or 100-amp service doesn’t automatically mean a full upgrade. A load calculation shows whether a service upgrade, a subpanel, or another approach is appropriate for what you’re planning.",
        next: "Book an electrical assessment and list the equipment you plan to add.",
      },
      hvac: {
        title: "Check Capacity Before Assuming an Upgrade",
        body: "Heat pumps and AC need dedicated circuits, but not every new system requires a panel upgrade. A load calculation shows whether the existing panel can support it, or whether a subpanel or load management is enough.",
        next: "Share the equipment you’re planning when you book the assessment.",
      },
      "water-heater": {
        title: "Plan the Water Heater Circuit",
        body: "Many heat pump water heaters need a dedicated 240-volt circuit, and some run on 120 volts. The assessment checks breaker space and capacity for the model you choose.",
        next: "Note the water heater model or type you’re considering when you book.",
      },
      limitations: {
        title: "Have the Panel’s Condition Evaluated",
        body: "Damaged, overheating, or outdated equipment should be inspected whether or not you’re adding new loads. Depending on what’s found, the panel may need repair, replacement at the same rating, or an upgrade.",
        next: "Book an electrical assessment; note any warm breakers, burning smells, or tripping.",
      },
      electrification: {
        title: "Plan Capacity for Your Electrification Goals",
        body: "EV charging, induction cooking, solar, and batteries add up. Planning them together with a load calculation can avoid repeat electrical work later.",
        next: "List the projects you’re planning, and their rough timing, when you book.",
      },
      "load-management": {
        title: "Explore Load Management",
        body: "In some homes, a load management device lets new equipment share capacity without increasing the service size. Whether it fits depends on the panel, the loads, and local requirements.",
        next: "Ask about load management alternatives during the electrical assessment.",
      },
    },
    combos: [
      {
        when: ["capacity", "hvac"],
        outcome: {
          title: "Confirm Capacity for New HVAC Equipment",
          body: "A crowded panel or small service plus new HVAC equipment is worth a load calculation before installation. The result shows whether a service upgrade, a subpanel, or load management is needed.",
          next: "Book an electrical assessment before finalizing the equipment.",
        },
      },
      {
        when: ["electrification", "capacity"],
        outcome: {
          title: "Plan a Service Upgrade for Electrification",
          body: "Limited capacity and several planned electric loads often lead to a service upgrade, though a load calculation confirms it. Sizing for future projects now can avoid a second upgrade.",
          next: "List all planned loads when you book the assessment.",
        },
      },
      {
        when: ["hvac", "water-heater"],
        outcome: {
          title: "Check Capacity for HVAC and Hot Water Together",
          body: "Adding a heat pump and a heat pump water heater increases the load in two places. A single load calculation for both shows what the panel can support.",
          next: "Share both projects when you book.",
        },
      },
      {
        when: ["load-management", "hvac"],
        outcome: {
          title: "Compare Load Management With a Panel Upgrade",
          body: "For new HVAC equipment, load management may avoid a service upgrade in some homes. A load calculation shows whether that’s realistic or whether more capacity is needed.",
          next: "Ask for both options during the electrical assessment.",
        },
      },
    ],
    conflicts: [
      {
        when: ["limitations", "load-management"],
        outcome: {
          title: "Address the Panel’s Condition First",
          body: "Load management can help share capacity, but it doesn’t fix damaged or outdated equipment. The panel’s condition needs to be evaluated before load management is considered.",
          next: "Book an electrical assessment of the existing panel.",
        },
      },
    ],
  },

  "indoor-air-quality": {
    priority: ["bathroom", "smoke", "stale-air", "warm-evenings", "remodel"],
    single: {
      bathroom: {
        title: "Improve Bathroom Ventilation",
        body: "Humidity that lingers after showers points to a missing, undersized, or poorly vented bathroom exhaust fan. A properly sized fan vented outdoors removes moisture where it’s produced.",
        next: "Note which bathrooms are affected and whether they have a fan today.",
      },
      "warm-evenings": {
        title: "Consider a Whole House Fan",
        body: "When the outdoor air cools in the evening but the house stays warm, a whole house fan can flush the heat out using outdoor air. Attic ventilation and electrical access need to be checked.",
        next: "Book an evaluation that includes the attic.",
      },
      "stale-air": {
        title: "Consider Fresh-Air Ventilation",
        body: "Stuffy air in a tightly sealed home often means too little fresh air. An energy recovery ventilator (ERV) brings in fresh air with the windows closed while recovering some heat and moisture.",
        next: "Book an evaluation of your home’s layout and existing HVAC system.",
      },
      smoke: {
        title: "Upgrade HVAC Filtration",
        body: "High-efficiency filtration in a compatible ducted system captures more fine particles, such as smoke and dust. The evaluation checks airflow and static pressure before recommending a filter.",
        next: "Book an evaluation of your ducted HVAC system.",
      },
      remodel: {
        title: "Plan Ventilation With Your Remodel",
        body: "Air sealing or remodeling can make a home tighter, which may call for planned ventilation. It’s easier to route ducts and terminations while walls and ceilings are open.",
        next: "Share your remodel plans when you book.",
      },
    },
    combos: [
      {
        when: ["stale-air", "remodel"],
        outcome: {
          title: "Plan Fresh-Air Ventilation for a Tighter Home",
          body: "A remodel that tightens the home, plus air that already feels stale, points to planned ventilation such as an ERV. Routing it during the remodel is simpler.",
          next: "Share the remodel scope and timeline when you book.",
        },
      },
      {
        when: ["bathroom", "stale-air"],
        outcome: {
          title: "Address Moisture and Fresh Air Separately",
          body: "Humid bathrooms and stale air have different fixes: bathroom exhaust fans remove moisture at the source, and whole-home ventilation such as an ERV brings in fresh air.",
          next: "Book an evaluation and note which rooms are affected.",
        },
      },
    ],
    conflicts: [
      {
        when: ["warm-evenings", "smoke"],
        outcome: {
          title: "Balance Outdoor-Air Cooling With Smoke Concerns",
          body: "A whole house fan cools by pulling in outdoor air, which isn’t suitable on smoky days. Pairing filtration for the HVAC system with careful use of outdoor-air cooling may fit both goals.",
          next: "Book an evaluation that covers the attic and your ducted system.",
        },
      },
    ],
  },
};

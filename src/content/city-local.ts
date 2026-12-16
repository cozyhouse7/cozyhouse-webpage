import type { FAQ } from "./types";

/**
 * Local facts for each service area page: the kind of homes, the local climate pattern, who issues the
 * building permit, and one question that comes up for homes in that place. Written December 2026 from
 * public, checkable information (city and county jurisdictions, well-documented housing history). Keep it
 * factual: no prices, no claims about specific customers, no invented projects.
 */
export type ClimateKey = "coast" | "bayside" | "midpeninsula" | "valley" | "foothills" | "mountain" | "south";
export type CityLocal = { homes: string; climate: ClimateKey; permits: string; question: FAQ };

export const climateNotes: Record<ClimateKey, string> = {
  coast: "Fog and ocean air keep summers cool near the coast, so heating runs for much of the year and many homes were built without air conditioning.",
  bayside: "Bayside Peninsula weather is mild: cool, damp winters and summers warmer than the coast but milder than the South Bay.",
  midpeninsula: "Summers get noticeably warmer moving inland from the Bay toward the hills, so many homes built without air conditioning now add cooling.",
  valley: "The Santa Clara Valley has warm, dry summers and cool winter nights, so one system usually needs to handle both heating and cooling well.",
  foothills: "In the foothills, nights run cooler and afternoons warm up, and shade or sun exposure can make one room very different from the next.",
  mountain: "At higher elevation, winters are colder than on the valley floor, with occasional snow, and long access roads affect how equipment is delivered.",
  south: "The South County has some of the hottest summer afternoons in the area and cold winter mornings, so both cooling capacity and heating comfort matter.",
};

const city = (name: string) => `the City of ${name}`;
const town = (name: string) => `the Town of ${name}`;
const county = "the County of Santa Clara Department of Planning and Development";

export const cityLocal: Record<string, CityLocal> = {
  "san-jose": {
    homes: "San Jose homes range from early-1900s houses near downtown and Willow Glen to postwar ranch homes, Eichler tracts and newer townhomes in North and South San Jose.",
    climate: "valley", permits: "the City of San José Permit Center",
    question: { question: "Where can a heat pump outdoor unit go at a San Jose home?", answer: "The City of San José publishes permit and placement guidance for outdoor heating and cooling equipment. We check that guidance, the side-yard clearance and the line route before recommending a location, and the permit covers the final placement." },
  },
  alviso: {
    homes: "Alviso is a small, low-lying neighborhood of San Jose at the south end of San Francisco Bay, with older single-family homes and some newer construction.",
    climate: "valley", permits: "the City of San José Permit Center (Alviso is part of San Jose)",
    question: { question: "Where should HVAC equipment go in a low-lying Alviso home?", answer: "Keep outdoor units on a raised pad and indoor equipment off the floor where possible. If water has reached ducts or equipment before, tell us so we can inspect them and plan a location that is easier to protect and service." },
  },
  "santa-clara": {
    homes: "Santa Clara has many 1950s–1970s single-family homes, plus townhomes and condos near its tech campuses and Santa Clara University.",
    climate: "valley", permits: city("Santa Clara"),
    question: { question: "Who supplies electricity in Santa Clara, and why does it matter for a heat pump?", answer: "Silicon Valley Power, the city-owned utility, supplies electricity in Santa Clara. Its heat pump rebates have their own rules, including what kind of equipment the new system replaces, so check them before choosing equipment." },
  },
  sunnyvale: {
    homes: "Sunnyvale has postwar ranch homes and Eichler neighborhoods, many on slab foundations with little attic space, along with newer townhomes and condos.",
    climate: "valley", permits: city("Sunnyvale"),
    question: { question: "Can you add heating and cooling to an Eichler home in Sunnyvale?", answer: "Yes. Many Eichlers have radiant floor heat and no attic for ducts, so ductless mini splits or compact ducted units are the usual ways to add cooling or replace the heat. We look at the roof, walls and electrical panel before recommending a layout." },
  },
  cupertino: {
    homes: "Cupertino neighborhoods are mostly 1950s–1970s single-family homes, including Eichler tracts, and many have been remodeled or expanded with additions.",
    climate: "valley", permits: city("Cupertino"),
    question: { question: "Should a new addition in Cupertino share the existing HVAC system?", answer: "It depends on the system's capacity and the duct runs. An addition can have a very different load from the original house, so we compare extending the central system with a separate ductless zone. Bring floor plans or room dimensions to the estimate." },
  },
  campbell: {
    homes: "Campbell has many postwar single-family homes on modest lots, plus apartments and townhomes near downtown.",
    climate: "valley", permits: city("Campbell"),
    question: { question: "Can I replace my furnace and air conditioner at the same time in Campbell?", answer: "Yes. Replacing both together lets you compare a new furnace and AC with a single heat pump that heats and cools. It also means one permit and one set of inspections for the whole system." },
  },
  "los-gatos": {
    homes: "Los Gatos ranges from historic homes near downtown to hillside houses in the Santa Cruz Mountains foothills.",
    climate: "foothills", permits: town("Los Gatos"),
    question: { question: "What should I know about installing a heat pump at a hillside Los Gatos home?", answer: "Access and drainage come first. We check where the outdoor unit can sit on stable, level ground, how refrigerant lines reach the house and where condensate drains, before choosing equipment." },
  },
  saratoga: {
    homes: "Saratoga is mostly larger single-family homes on big lots, many with separate wings, finished lower levels or more than one HVAC system.",
    climate: "foothills", permits: city("Saratoga"),
    question: { question: "My Saratoga home has two HVAC systems. Do I need to replace both at once?", answer: "No. Many larger homes replace one system at a time. We look at which zone needs attention first and plan the electrical capacity so the second system can be upgraded later." },
  },
  "monte-sereno": {
    homes: "Monte Sereno is a small residential city of single-family homes on large lots near the foothills.",
    climate: "foothills", permits: city("Monte Sereno"),
    question: { question: "How do I plan a heat pump for a Monte Sereno home with sunny and shaded rooms?", answer: "Note which rooms run warm or cool and when. That room-by-room picture helps size the system and decide whether ducts need changes or a separate zone makes sense." },
  },
  "monte-vista": {
    homes: "Monta Vista, at the western edge of Cupertino, has older single-family homes on larger lots, many remodeled or rebuilt.",
    climate: "valley", permits: "the City of Cupertino, or the County of Santa Clara for addresses in unincorporated pockets",
    question: { question: "Is my Monta Vista address in Cupertino or the county?", answer: "Some Monta Vista addresses are in the City of Cupertino and some are in unincorporated Santa Clara County, which issues its own permits. Your property tax bill or the county's property information shows which applies, and we apply to the right office." },
  },
  milpitas: {
    homes: "Milpitas has many 1960s–1980s single-family homes and a large number of newer multistory townhomes and condos.",
    climate: "valley", permits: city("Milpitas"),
    question: { question: "Why is my upstairs warmer than downstairs in my Milpitas home?", answer: "Heat rises, and upstairs rooms often get less airflow than they need. A service visit can show whether it's a duct or return-air problem or the equipment itself, before you decide on a repair or replacement." },
  },
  "mountain-view": {
    homes: "Mountain View has Eichler and other mid-century homes, many townhome and condo communities, and newer small-lot houses.",
    climate: "valley", permits: city("Mountain View"),
    question: { question: "Does my Mountain View HOA need to approve outdoor HVAC equipment?", answer: "Often, yes. Many townhome and condo associations set rules for exterior equipment, noise and common areas. Bring the guidelines to the estimate so the location meets them before the city permit is requested." },
  },
  "los-altos": {
    homes: "Los Altos is mostly single-family homes on generous lots, from mid-century ranch houses to newly rebuilt homes.",
    climate: "valley", permits: city("Los Altos"),
    question: { question: "Can I electrify my Los Altos home in stages?", answer: "Yes. Many homeowners replace heating first and the water heater or other appliances later. Planning the electrical panel for all of them up front avoids rework when the next upgrade comes." },
  },
  "los-altos-hills": {
    homes: "Los Altos Hills has large homes on hillside lots of an acre or more, often with long equipment and utility runs.",
    climate: "midpeninsula", permits: town("Los Altos Hills"),
    question: { question: "What affects a heat pump installation on a Los Altos Hills property?", answer: "Slope, access and distance. We check where equipment can be placed and serviced, how far refrigerant lines and power must run, and whether each level of the home already has its own system." },
  },
  "palo-alto": {
    homes: "Palo Alto has one of the largest concentrations of Eichler homes, older homes in neighborhoods like Old Palo Alto and Professorville, and many newer rebuilds.",
    climate: "midpeninsula", permits: city("Palo Alto"),
    question: { question: "Who runs heat pump incentives in Palo Alto?", answer: "City of Palo Alto Utilities. It supplies electricity and gas in the city and runs its own electrification programs, separate from the providers in nearby cities. Check its Rebate Hub reservation process before installation." },
  },
  "menlo-park": {
    homes: "Menlo Park has older single-family homes in neighborhoods like Allied Arts and the Willows, many on tight lots where side-yard space is limited.",
    climate: "midpeninsula", permits: city("Menlo Park"),
    question: { question: "Is there room for a heat pump in a narrow Menlo Park side yard?", answer: "Usually, but the unit's footprint and service clearance decide it. We measure the side yard and compare outdoor unit sizes, and sometimes a different location or a compact model is the better fit." },
  },
  atherton: {
    homes: "Atherton is entirely residential, with large homes on lots of an acre or more, often with guest houses or other detached buildings.",
    climate: "midpeninsula", permits: town("Atherton"),
    question: { question: "Can a detached guest house in Atherton have its own heating and cooling?", answer: "Yes. A separate heat pump or ductless system lets the guest house run on its own controls. We check the power available at that building and plan it alongside any upgrades to the main house." },
  },
  "east-palo-alto": {
    homes: "East Palo Alto has mostly older single-family homes and apartment buildings.",
    climate: "midpeninsula", permits: city("East Palo Alto"),
    question: { question: "Which electricity provider serves East Palo Alto?", answer: "WestLight Energy, formerly Peninsula Clean Energy, with PG&E delivery. Parts of Palo Alto share the 94303 ZIP code but are served by City of Palo Alto Utilities, so check the provider named on your bill." },
  },
  stanford: {
    homes: "Most homes on Stanford land are faculty and staff houses on land leased from the university.",
    climate: "midpeninsula", permits: "the County of Santa Clara, with university approvals for homes on Stanford land",
    question: { question: "Who approves HVAC work on a home on Stanford land?", answer: "Stanford's campus is in unincorporated Santa Clara County, and homes on university land also need the university's approval for exterior changes. Confirm what your lease requires before the estimate." },
  },
  woodside: {
    homes: "Woodside is rural-residential, with large wooded properties, horse properties and detached buildings.",
    climate: "midpeninsula", permits: town("Woodside"),
    question: { question: "Should each building on a Woodside property have its own system?", answer: "Often, yes. A detached studio, barn office or guest house is usually easier to heat and cool with its own heat pump or ductless system than by running ducts or lines from the main house." },
  },
  "portola-valley": {
    homes: "Portola Valley is a rural, hillside town of single-family homes on large wooded lots.",
    climate: "midpeninsula", permits: town("Portola Valley"),
    question: { question: "Can I switch from propane heat to a heat pump in Portola Valley?", answer: "Yes. A heat pump can replace propane heating, and some homes keep the old system during a phased upgrade. We check the electrical capacity and where equipment can be placed on the slope." },
  },
  "redwood-city": {
    homes: "Redwood City ranges from older homes on the flats to hillside neighborhoods in the west and newer condos near downtown and the bayfront.",
    climate: "bayside", permits: city("Redwood City"),
    question: { question: "Should I replace my water heater and HVAC together in Redwood City?", answer: "If both are near the end of their life, planning them together helps. A heat pump water heater and a heat pump both need electrical capacity and space, so one plan avoids a second panel upgrade later." },
  },
  "san-mateo": {
    homes: "San Mateo has early-1900s homes near downtown, mid-century neighborhoods and many condos and townhomes.",
    climate: "bayside", permits: city("San Mateo"),
    question: { question: "Why do some rooms in my San Mateo home never reach the thermostat setting?", answer: "Often it's airflow, not the furnace: an undersized return, leaky ducts or long runs to the far rooms. An assessment separates a distribution problem from an equipment problem before you replace anything." },
  },
  "foster-city": {
    homes: "Foster City is a planned community built from the 1960s on filled land, with many townhomes and condos governed by homeowner associations.",
    climate: "bayside", permits: city("Foster City"),
    question: { question: "Does my Foster City HOA need to approve a heat pump or mini split?", answer: "Often, yes. Many Foster City associations set rules for exterior equipment, wall penetrations and noise. Bring your HOA's guidelines to the estimate so we can plan a location that meets them." },
  },
  belmont: {
    homes: "Belmont is hilly, with many single-family homes on sloped lots and steep driveways.",
    climate: "bayside", permits: city("Belmont"),
    question: { question: "What makes HVAC installation different on a sloped Belmont lot?", answer: "Access and drainage. Steep stairs or narrow paths affect how equipment arrives, and condensate needs a route downhill. Mention access limits when you request the estimate." },
  },
  "san-carlos": {
    homes: "San Carlos has mostly single-family homes, from flat neighborhoods near El Camino Real to hillside homes in the west.",
    climate: "bayside", permits: city("San Carlos"),
    question: { question: "I'm remodeling my San Carlos kitchen. Should I plan for a heat pump now?", answer: "It's a good time to check the electrical panel. One review can cover the new kitchen appliances and leave room for a future heat pump or heat pump water heater." },
  },
  burlingame: {
    homes: "Burlingame has many homes from the early to mid-1900s, often with tight basements, closets and utility rooms.",
    climate: "bayside", permits: city("Burlingame"),
    question: { question: "Will a new furnace or air handler fit in my Burlingame utility closet?", answer: "Usually, but clearance, venting and service access must meet code. We measure the space and compare equipment sizes; a heat pump air handler needs no flue, which can free up room." },
  },
  hillsborough: {
    homes: "Hillsborough is entirely residential, with large homes on big lots, many with more than one heating and cooling zone.",
    climate: "bayside", permits: town("Hillsborough"),
    question: { question: "Can I upgrade one zone at a time in my Hillsborough home?", answer: "Yes. Document which thermostat controls each part of the house, and we'll plan the first zone so later upgrades fit the same electrical and control plan." },
  },
  millbrae: {
    homes: "Millbrae is mostly mid-century single-family homes on the hillside west of El Camino Real, plus newer condos near the BART station.",
    climate: "bayside", permits: city("Millbrae"),
    question: { question: "How do I heat a converted garage or lower level in Millbrae?", answer: "A ductless mini split is often simpler than extending ducts to a new space, and it gives that room its own control. We look at indoor unit placement and the drainage route first." },
  },
  "san-bruno": {
    homes: "San Bruno has many postwar single-family homes, often with original gas furnaces.",
    climate: "coast", permits: city("San Bruno"),
    question: { question: "My San Bruno furnace turns on and off often. Does it need replacing?", answer: "Not necessarily. Short cycling can come from airflow, a dirty filter, a thermostat or a failing part. A diagnostic visit finds the cause before you decide between a repair and a replacement." },
  },
  "south-san-francisco": {
    homes: "South San Francisco has many postwar single-family homes and townhomes, often two-story with the garage below.",
    climate: "coast", permits: city("South San Francisco"),
    question: { question: "Why is one floor of my South San Francisco home colder than the other?", answer: "Duct runs, return air or the system's size can all play a part. Tell us whether the difference is recent or has been there every winter: that points to a repair, a duct fix or a second zone." },
  },
  "daly-city": {
    homes: "Daly City is known for densely built postwar homes, such as the Westlake district, often with the garage on the ground floor.",
    climate: "coast", permits: city("Daly City"),
    question: { question: "Do I need air conditioning in Daly City?", answer: "Many homes don't. A heat pump is mainly a heating upgrade here, replacing a gas furnace, and it can also cool on the occasional warm day. We size it for your home's heating load." },
  },
  brisbane: {
    homes: "Brisbane is a small hillside town with homes on steep lots below San Bruno Mountain.",
    climate: "coast", permits: city("Brisbane"),
    question: { question: "Can I heat just one cold area of my Brisbane home?", answer: "Yes. A ductless mini split can serve one room or floor that the main system doesn't reach. On steep lots we check outdoor unit access and line routing early." },
  },
  pacifica: {
    homes: "Pacifica's neighborhoods sit along the coast and in its valleys, with many mid-century homes exposed to wind, fog and salt air.",
    climate: "coast", permits: city("Pacifica"),
    question: { question: "Does salt air affect a heat pump in Pacifica?", answer: "It can. Near the ocean, a sheltered location helps protect the outdoor unit, and some manufacturers offer coastal protection options. We follow the manufacturer's clearances and plan for service access." },
  },
  "heating-cooling-services-in-san-francisco": {
    homes: "Most San Francisco homes are attached or semi-attached, from Victorians and Edwardians to Sunset and Richmond district row houses, with many multiunit buildings.",
    climate: "coast", permits: "the San Francisco Department of Building Inspection",
    question: { question: "Where can a heat pump go at an attached San Francisco home?", answer: "Rear yards, roofs and light wells are common options. Property lines, neighbors and building rules all matter, so we confirm the location, access and any owner or association approvals before choosing equipment." },
  },
  gilroy: {
    homes: "Gilroy has older homes near downtown and many newer single-family subdivisions.",
    climate: "south", permits: city("Gilroy"),
    question: { question: "Can a heat pump keep up with a hot Gilroy summer?", answer: "Yes, when it's sized for the house. A heat pump cools like a central air conditioner. We size it from the home's load, including the sun-facing rooms, rather than copying the old unit's size." },
  },
  "morgan-hill": {
    homes: "Morgan Hill has many newer single-family homes, two-story houses and some rural properties on larger lots.",
    climate: "south", permits: city("Morgan Hill"),
    question: { question: "Why do my Morgan Hill upstairs rooms stay warm with the AC running?", answer: "Upstairs rooms gain the most heat and often get too little airflow. Note whether it's worse in the afternoon; an airflow check shows whether to repair, adjust the ducts or replace equipment." },
  },
  "san-martin": {
    homes: "San Martin is a rural, unincorporated area with homes on large lots, ranches and detached workshops.",
    climate: "south", permits: county,
    question: { question: "Who issues HVAC permits in San Martin?", answer: "San Martin is unincorporated, so the County of Santa Clara issues building permits there, not a city. We apply to the county for qualifying installations." },
  },
  "new-almaden": {
    homes: "New Almaden is a small historic community in the hills south of San Jose, with older homes and narrow access roads.",
    climate: "foothills", permits: county,
    question: { question: "Can older New Almaden homes switch to a heat pump?", answer: "Usually, yes. We check the mechanical space, the electrical service and where an outdoor unit can sit, and note any limits on changing older parts of the house." },
  },
  "mount-hamilton": {
    homes: "Mount Hamilton is remote, with a small number of homes on large hillside properties far up the mountain from the valley floor.",
    climate: "mountain", permits: county,
    question: { question: "Does Cozy House schedule work on Mount Hamilton?", answer: "Yes. Share driveway and site-access details when you call, so the visit and equipment delivery can be planned for the road and the weather." },
  },
};

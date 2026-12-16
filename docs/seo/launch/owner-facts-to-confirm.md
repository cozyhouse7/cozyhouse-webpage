# Facts for the owner to confirm

Everything on the site comes from the company's records, the owner's photo descriptions or public sources. Please confirm these points. Each one is easy to change in the file named.

## Company facts (`src/content/site.ts`, `src/lib/schema.ts`)

1. **Legal name and address:**
   - Is the legal name "Cozy House Forever Corporation"?
   - Is 3851 Charter Park Dr, Suite Q, San Jose, CA 95136 correct to show publicly?
   - If the Google Business Profile becomes a service-area business with the address hidden, decide whether the site should keep showing the street address. Most service-area contractors keep it on the website; changing it is a one-line edit.
2. **Hours:** is "Every day, 8 AM–8 PM" right for phone answering and booking? It is in the structured data and on every city page.
3. **License:** CSLB #1119224, active and in the company's name.
4. **Mitsubishi Electric Diamond Contractor:** still current. The site says so on all 40 city pages.
5. **San José Clean Energy EcoHome Network:** still listed for heat pump HVAC and heat pump water heaters. This is shown on the San Jose and Alviso pages.
6. **Equipment brands:** the city pages say "We install Mitsubishi Electric heat pumps and mini splits, along with Gree, Bryant and Rheem equipment" where a city has no Mitsubishi project of its own. These four brands come from the project photos. Confirm the list, or name brands to add or remove.
7. **Permits:** each city page says "We apply for the permit with [the city, town or county] and coordinate the required inspections for qualifying installations." Confirm this is how jobs are handled in every area, including San Francisco (Department of Building Inspection) and the unincorporated places (County of Santa Clara).
8. **Free estimates:** confirm that installation estimates are free in every service area, including Mount Hamilton and San Francisco.
9. **Mount Hamilton:** the FAQ says Cozy House schedules work there when the customer shares access details. Confirm.

## Local facts (`src/content/city-local.ts`)

These are general, checkable facts about each place. None of them describe a customer. Please read them once; the owner may know a place better than public sources do.

- **Housing descriptions:** for example Eichler neighborhoods in Sunnyvale, Palo Alto, Mountain View and Cupertino; the planned community and HOAs in Foster City; homes on Stanford land; and attached homes in San Francisco.
- **Permit offices:**
  - Monta Vista addresses can be in Cupertino or in unincorporated county land.
  - Stanford homes need university approval as well as the county permit.
- **Electricity providers:** from the existing rebate data.
  - East Palo Alto is described as WestLight Energy, formerly Peninsula Clean Energy, which was renamed on July 1, 2026.
  - Santa Clara is Silicon Valley Power.
  - Palo Alto is City of Palo Alto Utilities.

## Projects

- **Photos and city labels:**
  - 84 project cards on city pages come from the owner's photo folder and descriptions. Each card's city label comes from the photo's file name.
  - If any photo was labeled with the wrong city, fix the `city` field in `src/content/city-projects.ts` or tell the developer.
- **Gallery projects given a city in the last update:** confirm these five.
  - Sided-wall heat pump: Morgan Hill.
  - Patio heat pump: Los Gatos.
  - Heat pump water heater: San Jose.
  - AC installation: San Jose.
  - Featured heat pump: Menlo Park.

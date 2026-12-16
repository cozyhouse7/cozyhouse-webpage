# City project photos

Added December 15, 2026 from the owner's folder of installation photos. Each file name gave the work done, the equipment and the city.

- **Where they appear:** all photos are in one list (`allProjects` in `src/content/projects.ts`: the original gallery, then the projects by city).
  - Service area pages: every project in the city (`CityProjects`). Cities with fewer than three add the nearest cities' projects, each card naming its city.
  - Our Work: every project grouped by service, with jump links; six per service, the rest under "Show all" (`ProjectsByService`). Projects by City links to the 22 city pages.
  - Service pages: a featured project and four or eight more of the same service, spread across cities, with a link to that service's group on Our Work. Furnace Repair, Ductwork, Electrical Panels and Indoor Air Quality now have project sections too.
  - Mitsubishi Diamond Contractor page: Mitsubishi installations from both lists.
- **Duplicates:** five photos were already in the original gallery (San Jose AC and water heater, Menlo Park and Morgan Hill heat pumps, the Los Gatos patio heat pump). Those gallery projects now carry their city and equipment, and the city list leaves them out.
- **Data:** `src/content/city-projects.ts`, one entry per installation. Photos of the same equipment at the same home are grouped (`more`). Spelling in the file names was corrected; equipment and ratings are as the owner wrote them.
- **Images:** AVIF and WebP at 640, 960 and 1280 px wide. Browsers that support AVIF (almost all current ones) get it; the rest get the WebP. Converting removed all photo metadata, including GPS location. `node scripts/make-avif.mjs` makes the AVIF copy of any new WebP photo. Phone cards use the 960 px file instead of the 1280 px one, and photos are cached by the browser for a week.
- **Weight (full scroll, phone):** Saratoga 2.24 MB → 1.10 MB, San Jose 2.34 MB → 1.15 MB, homepage 1.27 MB → 0.64 MB. Our Work first screen 1.31 MB → 0.35 MB. The photos were checked for house numbers, license plates and people: none show a customer or an address.
- **Not used:** `821dae6e-741e-421e-aa00-3f9f1aae5a5a.jpg` (no description) and `Solar Attia Fan Installation in Saratoga (2).heic` (the JPEG of the same fan is used).
- **Adding more:** add an entry to `city-projects.ts` with the city slug from `src/content/cities.ts`, and save the photo at the three widths in `public/images/projects/`, then run `node scripts/make-avif.mjs`.

| Original photo | Site image |
| --- | --- |
| Gas Furnace replacement with Heat Pump Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in San Jose.jpeg | `public/images/projects/san-jose-gas-furnace-to-mitsubishi-heat-pump-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in San Jose.jpeg | `public/images/projects/san-jose-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation MITSUBISHI SUZ-KA24NA2.TH M Series 17.9 SEER2 24,000 BTU - Single Zone Mini-Split - 208230V in San Jose.jpeg | `public/images/projects/san-jose-mitsubishi-m-series-heat-pump-installation-{640,960,1280}.webp` |
| GREE Heat Pump Installation  FXU60HP230V1R32AO in San Jose .jpeg | `public/images/projects/san-jose-gree-heat-pump-installation-{640,960,1280}.webp` |
| Gree - FXU60HP230V1R32AH - Multi-Position Air Handler 5T R32 in San Jose.jpeg | `public/images/projects/san-jose-gree-air-handler-installation-{640,960,1280}.webp` |
| Gas water heater replacement with Rheem Performance Platinum 65 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater in San Jose.jpeg | `public/images/projects/san-jose-gas-to-heat-pump-water-heater-conversion-{640,960,1280}.webp` |
| Rheem Performance Platinum 50 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater with 10-Year Warranty XE50T10H45U1 in San Jose.jpeg | `public/images/projects/san-jose-heat-pump-water-heater-installation-{640,960,1280}.webp` |
| Furnace replacement in San Jose.jpeg | `public/images/projects/san-jose-gas-furnace-replacement-{640,960,1280}.webp` |
| Furnace Diagnostic and repair Carrier Gas Furnace – Control Board Replacement in San Jose.jpg | `public/images/projects/san-jose-furnace-diagnostic-and-repair-{640,960,1280}.webp` |
| AC installation Bryant GA5SAN53600W AC 3T 14.3 SEER2 R454B in San Jose.jpeg | `public/images/projects/san-jose-central-ac-installation-{640,960,1280}.webp` |
| Respicaire 7RUCH2020 240V UltraClean 99 HT 2020 20 x 20 x 7 240V installation in San Jose.jpeg | `public/images/projects/san-jose-whole-home-air-filtration-{640,960,1280}.webp` |
| Water Heater Diagnostic in San Jose.jpg | `public/images/projects/san-jose-water-heater-diagnostic-{640,960,1280}.webp` |
| Gas furnace replacement with MITSUBISHI SVZ-KP24NA M Series 2 Ton - Multi-Position - Air Handler in Santa Clara.jpeg | `public/images/projects/santa-clara-gas-furnace-to-mitsubishi-heat-pump-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SVZ-AP48NL Air Handler 48k BTU R454B 25 in Santa Clara.jpeg | `public/images/projects/santa-clara-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump Installation Gree - FXU36HP230V1R32AO - Flexx Ultra Heat Pump 3T 16.5 SEER2 R32 in Santa Clara.jpg | `public/images/projects/santa-clara-gree-heat-pump-installation-{640,960,1280}.webp` |
| Gree - MUL42HP230V1R32AO - 42K Btu Multi-Zone Heat Pump Installation, 230V in Sunnyvale.jpeg | `public/images/projects/sunnyvale-multi-zone-mini-split-installation-{640,960,1280}.webp` |
| Gree LIV12HP230V1R32AO Ductless Mini Split Installation 12,000 BTU 208-230160 in Sunnyvale.jpeg | `public/images/projects/sunnyvale-ductless-mini-split-installation-{640,960,1280}.webp` |
| Mini split Gree - LIV05HP230V1R32AH  5,000 BtuH - 208-230160 in Sunnyvale.jpeg | `public/images/projects/sunnyvale-mini-split-indoor-unit-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Cupertino.jpeg | `public/images/projects/cupertino-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Cupertino.jpeg | `public/images/projects/cupertino-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Gree - FXU36HP230V1R32AO - Flexx Ultra Heat Pump installation 3T 16.5 SEER2 R32 in Cupertino.jpeg | `public/images/projects/cupertino-gree-heat-pump-installation-{640,960,1280}.webp` |
| ERV Installation with VTTOUCHW Wall Control in Cupertino.jpg | `public/images/projects/cupertino-erv-installation-{640,960,1280}.webp` |
| Furnace repair in Cupertino.jpg | `public/images/projects/cupertino-furnace-repair-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Campbell.jpeg | `public/images/projects/campbell-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AK48NL Heat Pump 48k BTU 17.1 SEER2 R454B in Campbell.jpeg | `public/images/projects/campbell-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP48NL Air Handler 48k BTU R454B 25 in Campbell.jpeg | `public/images/projects/campbell-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump installation in the attic Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Campbell.jpeg | `public/images/projects/campbell-attic-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Los Gatos.jpeg | `public/images/projects/los-gatos-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Los Gatos (2).jpeg | `public/images/projects/los-gatos-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi PVA-AA36NL Air Handler 36k BTU R454B 25 in Los Gatos.jpg | `public/images/projects/los-gatos-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Rheem Performance Platinum 50 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater XE50T10H45U1 in Los Gatos.jpg | `public/images/projects/los-gatos-heat-pump-water-heater-installation-{640,960,1280}.webp` |
| Rheem Performance Platinum 50 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater XE50T10H45U1 in Los Gatos (2).jpg | `public/images/projects/los-gatos-heat-pump-water-heater-installation-2-{640,960,1280}.webp` |
| Respicaire 7RUCH2025 UltraClean 99 HT 2025 Model - 240V  120 20 x 25 x 7 240V installation in Los Gatos.jpg | `public/images/projects/los-gatos-whole-home-air-filtration-{640,960,1280}.webp` |
| Dual Fuel system installation Gree - FXU48HP230V1R32AO - Flexx Ultra Heat Pump 4T 17 SEER2 R32 in Saratoga.jpeg | `public/images/projects/saratoga-dual-fuel-heat-pump-installation-{640,960,1280}.webp` |
| Dual Fuel System installation Bryant 821TB48090V17 Furnace 80% 2-S Multi 90k Btu LN 17.5W wPWM in Saratoga.jpeg | `public/images/projects/saratoga-dual-fuel-furnace-installation-{640,960,1280}.webp` |
| Heat Pump replacement Gree - FXU36HP230V1R32AO - Flexx Ultra Heat Pump 3T 16.5 SEER2 R32 in Saratoga.jpeg | `public/images/projects/saratoga-gree-heat-pump-replacement-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Saratoga.jpeg | `public/images/projects/saratoga-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AK48NL Heat Pump 48k BTU 17.1 SEER2 R454B in Saratoga.jpg | `public/images/projects/saratoga-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Saratoga.jpeg | `public/images/projects/saratoga-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP48NL Air Handler 48k BTU R454B 25 in Saratoga.jpg | `public/images/projects/saratoga-mitsubishi-air-handler-installation-2-{640,960,1280}.webp` |
| Mini split installation  Mitsubishi MXZ-2D20NL Multi-Zone Heat Pump 2-Port 20 SEER2 R454B in Saratoga.jpg | `public/images/projects/saratoga-multi-zone-mini-split-installation-{640,960,1280}.webp` |
| Mini split inslattation Mitsubishi MFZ-KX09NL Floor Mount 9k BTU R454B in Saratoga.jpg | `public/images/projects/saratoga-floor-mounted-mini-split-installation-{640,960,1280}.webp` |
| Furnace replacement Bryant 801SB36070M17 Furnace 80% 1-S Multi 70k Btu 3T 17.5W in Saratoga.jpeg | `public/images/projects/saratoga-gas-furnace-replacement-{640,960,1280}.webp` |
| Solar Attia Fan Installation in Saratoga.jpg | `public/images/projects/saratoga-solar-attic-fan-installation-{640,960,1280}.webp` |
| Mini split system installation Multi R32 - Gree - MUL42HP230V1R32AO - 42K Btu Multi-Zone Heat Pump Outdoor Unit, 230V in Milpitas.jpeg | `public/images/projects/milpitas-multi-zone-mini-split-installation-{640,960,1280}.webp` |
| Gas Water Heater replacement with ProTerra 65 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater w Leak Detection & Auto Shutoff in Milpitas.jpeg | `public/images/projects/milpitas-gas-to-heat-pump-water-heater-conversion-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Mountain View.jpg | `public/images/projects/mountain-view-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Mountain View (2).jpg | `public/images/projects/mountain-view-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Mountain view (3).jpg | `public/images/projects/mountain-view-mitsubishi-heat-pump-installation-3-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Mountain view (2).jpg | `public/images/projects/mountain-view-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Mountain View.jpg | `public/images/projects/mountain-view-mitsubishi-air-handler-installation-2-{640,960,1280}.webp` |
| Sub Panel 100AMP Upgrade in Mountain view.jpeg | `public/images/projects/mountain-view-100-amp-subpanel-upgrade-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AK60NL Heat Pump 60k BTU 17 SEER2 R454B in Los Altos.jpeg | `public/images/projects/los-altos-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AK60NL Heat Pump 60k BTU 17 SEER2 R454B in Los Altos (2).jpeg | `public/images/projects/los-altos-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Los Altos.jpeg | `public/images/projects/los-altos-mitsubishi-heat-pump-installation-3-{640,960,1280}.webp` |
| Heat Pump insatllation Mitsubishi SVZ-AP60NL Air Handler 60k BTU R454B 25 in Los Altos.jpeg | `public/images/projects/los-altos-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Mini split installation Mitsubishi SUZ-AA24NL 24k BTU - Outdoor Ductless Universal Heat Pump - R-454B in Los Altos.jpg | `public/images/projects/los-altos-ductless-mini-split-installation-{640,960,1280}.webp` |
| Mini split installation Mitsubishi MUZ-GX15NL 15k BTU - Wall-Mounted Outdoor Ductless Heat Pump - R-454B in Los Altos.jpg | `public/images/projects/los-altos-ductless-mini-split-installation-2-{640,960,1280}.webp` |
| Ductwork in Los Altos.jpeg | `public/images/projects/los-altos-ductwork-installation-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi PUZ-AK48NL Heat Pump 48k BTU 18.1 SEER2 R454B in Los Altos Hills.jpg | `public/images/projects/los-altos-hills-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Los Altos hills.jpeg | `public/images/projects/los-altos-hills-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump Installation Gree - FXU36HP230V1R32AO - Flexx Ultra Heat Pump 3T 16.5 SEER2 R32 in Palo Alto.jpeg | `public/images/projects/palo-alto-gree-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump Installation Gree - FXU36HP230V1R32AH - Multi-Position Air Handler 3T R32 in Palo Alto.jpeg | `public/images/projects/palo-alto-gree-air-handler-installation-{640,960,1280}.webp` |
| Mini split installation Mitsubishi MUZ-GX09NL Single-Zone Heat Pump 9k BTU 28.4 SEER2 R454B in Palo Alto.jpeg | `public/images/projects/palo-alto-ductless-mini-split-installation-{640,960,1280}.webp` |
| Rheem Performance Platinum 50 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater replacement in Palo Alto .jpg | `public/images/projects/palo-alto-heat-pump-water-heater-replacement-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AK60NL Heat Pump 60k BTU 17 SEER2 R454B in Stanford.jpeg | `public/images/projects/stanford-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP60NL Air Handler 60k BTU R454B 25 in Stanford.jpeg | `public/images/projects/stanford-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Morgan Hill.jpeg | `public/images/projects/morgan-hill-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Morgan Hill.jpeg | `public/images/projects/morgan-hill-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Gas Furnace replacement with Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Menlo Park.jpeg | `public/images/projects/menlo-park-gas-furnace-to-mitsubishi-heat-pump-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AK48NL Heat Pump 48k BTU 17.1 SEER2 R454B in Menlo Park.jpeg | `public/images/projects/menlo-park-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Menlo Park.jpeg | `public/images/projects/menlo-park-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SVZ-AP36NL Air Handler 36k BTU R454B 21 in Menlo Park.jpeg | `public/images/projects/menlo-park-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump installation MITSUBISHI SUZ-KA36NA2.TH M-Series 16 SEER2 36,000 BTU - Single Zone Mini-Split - 208230V in Redwood city.jpg | `public/images/projects/redwood-city-mitsubishi-m-series-heat-pump-installation-{640,960,1280}.webp` |
| Mini split installation Gree - LIV18HP230V1R32AH - Evaporator Unit 18,000 BtuH - 208-230160 in Redwood city.jpg | `public/images/projects/redwood-city-mini-split-indoor-unit-installation-{640,960,1280}.webp` |
| AC replacement Bryant GA5SAN52400W AC 2T 14.3 SEER2 R454B in San Moteo 2.jpg | `public/images/projects/san-mateo-ac-replacement-{640,960,1280}.webp` |
| AC replacement Bryant GA5SAN52400W AC 2T 14.3 SEER2 R454B in San Moteo.jpg | `public/images/projects/san-mateo-ac-replacement-2-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi MUZ-GX12NL Single-Zone Heat Pump 12k BTU 25.6 SEER2 R454B in San Mateo.jpg | `public/images/projects/san-mateo-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Mini split installation Mitsubishi MSZ-GX12NL Wall Mount 12k BTU R454B in San Mateo.jpg | `public/images/projects/san-mateo-ductless-mini-split-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi PUZ-AK42NL Heat Pump 42k BTU 19.1 SEER2 R454B in Foster city.jpeg | `public/images/projects/foster-city-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi PVA-AA42NL Air Handler 42k BTU R454B 25 in Foster city.jpeg | `public/images/projects/foster-city-mitsubishi-air-handler-installation-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AA36NL Heat Pump 36k BTU 15.8 SEER2 R454B in Foster city.JPG | `public/images/projects/foster-city-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Rheem Performance Platinum 50 Gal. Smart High Efficiency Hybrid Heat Pump Water Heater with 10-Year Warranty XE50T10H45U1 in Foster city .jpg | `public/images/projects/foster-city-heat-pump-water-heater-installation-{640,960,1280}.webp` |
| Ductwork Installation in Foster city.jpeg | `public/images/projects/foster-city-ductwork-installation-{640,960,1280}.webp` |
| Furnace repair Furnace door switch  replacement in Foster city.jpg | `public/images/projects/foster-city-furnace-repair-{640,960,1280}.webp` |
| Gas Furnace replacement with Mitsubishi SVZ-AP48NL Air Handler 48k BTU R454B 25 in Burlingame.jpeg | `public/images/projects/burlingame-gas-furnace-to-mitsubishi-heat-pump-{640,960,1280}.webp` |
| Heat Pump Installation Mitsubishi SUZ-AK48NL Heat Pump 48k BTU 17.1 SEER2 R454B in Burlingame (2).jpeg | `public/images/projects/burlingame-mitsubishi-heat-pump-installation-{640,960,1280}.webp` |
| Heat Pump installation Mitsubishi SUZ-AK48NL Heat Pump 48k BTU 17.1 SEER2 R454B in Burlingame.jpeg | `public/images/projects/burlingame-mitsubishi-heat-pump-installation-2-{640,960,1280}.webp` |
| Gas Furnace replacement wits heat pump Gree - FXU36HP230V1R32AH - Multi-Position Air Handler 3T R32 in Millbrae.jpeg | `public/images/projects/millbrae-gas-furnace-to-gree-heat-pump-{640,960,1280}.webp` |
| Heat Pump installation Gree - FXU36HP230V1R32AO - Flexx Ultra Heat Pump 3T 16.5 SEER2 R32 in Millbrae.jpeg | `public/images/projects/millbrae-gree-heat-pump-installation-{640,960,1280}.webp` |
| Furnace replacement Bryant 801SB36070M17 Furnace 80% 1-S Multi 70k Btu 3T 17.5W in Hillsborough.jpg | `public/images/projects/hillsborough-gas-furnace-replacement-{640,960,1280}.webp` |
| Return Grill Replacement in Belmont.jpg | `public/images/projects/belmont-return-grille-replacement-{640,960,1280}.webp` |

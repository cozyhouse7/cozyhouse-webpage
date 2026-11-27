export const business = {
  name: "Cozy House",
  legalName: "Cozy House Forever Corporation",
  origin: "https://cozyhouseforever.com",
  phone: "(408) 888-4959",
  telephone: "+14088884959",
  email: "operator@cozyhouseforever.com",
  address: "3851 Charter Park Dr, Suite Q",
  locality: "San Jose",
  region: "CA",
  postalCode: "95136",
  license: "1119224",
  licenseUrl: "https://www2.cslb.ca.gov/onlineservices/CheckLicenseII/CheckLicense.aspx",
  map: "https://maps.google.com/?cid=3536023204021747814",
  review: "https://www.google.com/maps?cid=3536023204021747814",
  booking: "https://book.housecallpro.com/book/Cozy-House-Forever/115ebe96804f45bb8bd7a12393308762?v2=true&business_id=2j_B84scTfVBVJP79gCtDA",
  socials: [
    { label: "Yelp", href: "https://www.yelp.com/biz/cozy-house-forever-san-jose-2" },
    { label: "Facebook", href: "https://www.facebook.com/cozy.house.427227" },
    { label: "Instagram", href: "https://www.instagram.com/cozyhouseforever/" },
  ],
} as const;

export const serviceRegion = "San Jose & the Bay Area";

export const brandLogo = {
  src: "/images/cozy-house-logo.png",
  width: 1920,
  height: 1080,
  alt: "Cozy House Heating and Cooling",
} as const;

export const navigation = [
  { label: "Services", href: "/services/" },
  { label: "Rebates", href: "/financing-rebates/" },
  { label: "Service Areas", href: "/service-areas/" },
  { label: "Our Work", href: "/projects/" },
  { label: "About", href: "/about-us/" },
] as const;

export const routes = {
  repairGuide: "/repair-hvac-system/",
  contact: "/contact/",
  serviceAreas: "/service-areas/",
  indoorAirQuality: "/services/indoor-air-quality/",
  mitsubishiDiamondContractor: "/about/mitsubishi-diamond-contractor/",
  privacy: "/privacy-policy/",
  terms: "/terms-and-conditions/",
  license: "/fully-insured-and-licensed/",
} as const;

export const rebatesNavigation = {
  label: "Rebates & Financing",
  groups: [[
    { label: "Rebates & Incentives", href: "/financing-rebates/#rebates" },
    { label: "Financing Options", href: "/financing-rebates/#financing" },
  ]],
} as const;

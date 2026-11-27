import type { City, ProviderId } from "./cities";

export const cityRebateNotes: Partial<Record<City["slug"], string>> = {
  sunnyvale: "SVCE lists an additional Sunnyvale-funded incentive for eligible heat pump heating and cooling systems. Check the program’s current terms when you apply.",
};

type RebateGuide = { label: string; nextStep: string; href?: string };

export const featuredCityRebateGuides: Partial<Record<ProviderId, RebateGuide>> = {
  sjce: {
    label: "San José Clean Energy EcoHome rebates",
    nextStep: "check EcoHome’s reservation process before installation and keep proof of final permitting for the rebate claim.",
  },
  svce: {
    label: "Silicon Valley Clean Energy Home Rebates",
    nextStep: "check which rebate pathway fits your project. If you choose your own contractor, get reservation approval before installation.",
  },
  svp: {
    href: "https://www.siliconvalleypower.com/residents/rebates/hvac-rebates",
    label: "Silicon Valley Power HVAC rebates",
    nextStep: "review its HVAC rebate criteria, including what kind of heating equipment the new heat pump must replace.",
  },
  westlight: {
    href: "https://www.westlightenergy.org/residential/rebates-offers/appliance-rebate-application-form/",
    label: "WestLight Energy appliance rebate instructions",
    nextStep: "confirm eligibility before choosing equipment. Keep the itemized invoice, initial city permit, and photos of the old and new equipment for the rebate application.",
  },
  cpau: {
    href: "https://www.paloalto.gov/Departments/Utilities/Electrification/Electrify-My-Home/Choose-Your-Own-Contractor/Rebate-Hub",
    label: "Palo Alto Utilities Rebate Hub",
    nextStep: "review the Rebate Hub’s reservation process before installation. Keep the invoice and proof of final permit inspection for your claim.",
  },
};

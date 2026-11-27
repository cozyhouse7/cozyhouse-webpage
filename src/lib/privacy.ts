export type PrivacyConfig = {
  analyticsId: string;
  adsConversion: string;
  metaPixel: string;
  globalPrivacyControl: boolean;
};

export type PrivacyChoice = { analytics: boolean; advertising: boolean };

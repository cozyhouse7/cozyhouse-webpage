import { cities, cityPath } from "@/content/cities";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { navigation, routes } from "@/content/site";
import type { PrivacyChoice, PrivacyConfig } from "./privacy";

type Tag = (...args: unknown[]) => void;
type Pixel = Tag & { callMethod?: Tag; push?: Tag; queue: unknown[][]; loaded: boolean; version: string };
type VendorWindow = Window & { dataLayer?: unknown[]; gtag?: Tag; fbq?: Pixel; _fbq?: Pixel } & Record<`ga-disable-${string}`, boolean>;
const trackedPaths = new Set<string>(["/", "/rebates/", ...navigation.map(item => item.href), ...Object.values(routes), ...services.map(service => service.path), ...cities.map(cityPath), ...projects.map(project => `/projects/${project.slug}/`)]);
const trackedAnchors = new Set(["", "#estimate-form", "#contacts", "#zip-lookup", "#privacy-choices", "#notice-at-collection", "#services", "#reviews", "#main-content", "#rebates", "#financing", "#city-directory"]);
const googleDestinations = new Set<string>();
let gtag: Tag | undefined;
let pixel: Pixel | undefined;
let active: PrivacyConfig | undefined;
let lastGaPage: string | undefined;
let lastMetaPage: string | undefined;

export function canTrackPage(pathname: string, search: string) {
  if (!trackedPaths.has(pathname)) return false;
  const params = [...new URLSearchParams(search)];
  if (!params.length) return true;
  return pathname === "/contact/" && params.length === 1 && params[0][0] === "service" && services.some(service => service.id === params[0][1]);
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = src;
  document.head.append(script);
}

const denied = { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

function configureGoogle(analyticsId: string, adsId: string, originalAnalyticsId: string) {
  const vendor = window as unknown as VendorWindow;
  if (!gtag && (analyticsId || adsId)) {
    const dataLayer = vendor.dataLayer ??= [];
    // Keep Google’s documented data layer command format.
    // eslint-disable-next-line prefer-rest-params
    gtag = function () { dataLayer.push(arguments); };
    vendor.gtag = gtag;
    gtag("consent", "default", denied);
    gtag("set", "ads_data_redaction", true);
    gtag("set", "url_passthrough", false);
    gtag("js", new Date());
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsId || adsId)}`);
  }
  if (!gtag) return;
  if (originalAnalyticsId) vendor[`ga-disable-${originalAnalyticsId}`] = !analyticsId;
  gtag("consent", "update", {
    ...denied,
    analytics_storage: analyticsId ? "granted" : "denied",
    ad_storage: adsId ? "granted" : "denied",
    ad_user_data: adsId ? "granted" : "denied",
  });
  for (const id of [analyticsId, adsId]) {
    if (!id || googleDestinations.has(id)) continue;
    googleDestinations.add(id);
    gtag("config", id, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: window.location.origin + window.location.pathname,
      page_referrer: "",
    });
  }
}

function configureMeta(pixelId: string) {
  if (!pixelId) {
    pixel?.("consent", "revoke");
    return;
  }
  if (!pixel) {
    const vendor = window as unknown as VendorWindow;
    const queue = Object.assign((...args: unknown[]) => {
      if (queue.callMethod) queue.callMethod(...args);
      else queue.queue.push(args);
    }, { queue: [] as unknown[][], loaded: true, version: "2.0" }) as Pixel;
    queue.push = queue;
    pixel = vendor.fbq = vendor._fbq = queue;
    pixel("consent", "grant");
    pixel("set", "autoConfig", false, pixelId);
    pixel("init", pixelId);
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
  } else {
    pixel("consent", "grant");
  }
}

export function updateTracking(config: PrivacyConfig, choice: PrivacyChoice, pathname: string, search: string) {
  const allowed = canTrackPage(pathname, search) && trackedAnchors.has(window.location.hash);
  const ads = allowed && choice.advertising && !config.globalPrivacyControl;
  const analyticsId = allowed && choice.analytics ? config.analyticsId : "";
  const adsConversion = ads ? config.adsConversion : "";
  const metaPixel = ads ? config.metaPixel : "";
  configureGoogle(analyticsId, adsConversion.split("/")[0], config.analyticsId);
  configureMeta(metaPixel);
  active = { ...config, analyticsId, adsConversion, metaPixel };
  const pageLocation = window.location.origin + pathname;
  if (analyticsId && lastGaPage !== pageLocation) {
    lastGaPage = pageLocation;
    gtag?.("event", "page_view", { send_to: analyticsId, page_location: pageLocation, page_referrer: "", page_title: document.title });
  }
  if (metaPixel && lastMetaPage !== pageLocation) {
    lastMetaPage = pageLocation;
    pixel?.("trackSingle", metaPixel, "PageView");
  }
}

export function trackAcceptedInquiry() {
  if (!active || !canTrackPage(window.location.pathname, window.location.search) || !trackedAnchors.has(window.location.hash)) return;
  const pageLocation = window.location.origin + window.location.pathname;
  if (active.analyticsId) gtag?.("event", "generate_lead", { send_to: active.analyticsId, page_location: pageLocation, page_referrer: "" });
  if (active.adsConversion) gtag?.("event", "conversion", { send_to: active.adsConversion, page_location: pageLocation, page_referrer: "" });
  if (active.metaPixel) pixel?.("trackSingle", active.metaPixel, "Lead");
}

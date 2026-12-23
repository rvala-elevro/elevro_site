import { serviceLinks } from "../service-catalog";
import { aiGuide } from "./ai";
import { cloudGuide } from "./cloud";
import { digitalGuide } from "./digital";
import { qualityGuide } from "./quality";

export const serviceGuides = {
  [serviceLinks.digital.slug]: digitalGuide,
  [serviceLinks.ai.slug]: aiGuide,
  [serviceLinks.quality.slug]: qualityGuide,
  [serviceLinks.cloud.slug]: cloudGuide,
};

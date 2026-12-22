import type { SchemaTypeDefinition } from "sanity";
import { category, resourceCategory } from "./documents/category";
import { legalPage } from "./documents/legal-page";
import { post } from "./documents/post";
import { resource } from "./documents/resource";
import { testimonial } from "./documents/testimonial";
import { imageWithAlt, localizedImage } from "./objects/image-with-alt";
import { richText } from "./objects/rich-text";
import { localizedSeo, seo } from "./objects/seo";
import { aboutPage } from "./singletons/about-page";
import { homePage } from "./singletons/home-page";
import { siteSettings } from "./singletons/site-settings";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  homePage,
  aboutPage,
  post,
  category,
  resource,
  resourceCategory,
  testimonial,
  legalPage,
  imageWithAlt,
  localizedImage,
  richText,
  seo,
  localizedSeo,
];

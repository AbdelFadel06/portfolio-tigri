import { BookIcon } from "@sanity/icons/Book";
import { CogIcon } from "@sanity/icons/Cog";
import { CommentIcon } from "@sanity/icons/Comment";
import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { HomeIcon } from "@sanity/icons/Home";
import { TagIcon } from "@sanity/icons/Tag";
import { UserIcon } from "@sanity/icons/User";
import type { ComponentType } from "react";
import type { StructureBuilder, StructureResolver } from "sanity/structure";
import { languages } from "./lib/languages";

const singleton = (
  S: StructureBuilder,
  type: string,
  title: string,
  icon: ComponentType,
) =>
  S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title));

/** Une liste par langue ; un document créé dans une liste prend sa langue. */
const byLanguage = (
  S: StructureBuilder,
  type: string,
  title: string,
  icon: ComponentType,
  orderField?: string,
) =>
  S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .child(
      S.list()
        .id(type)
        .title(title)
        .items(
          languages.map(({ id, title: language }) =>
            S.listItem()
              .id(`${type}-${id}`)
              .title(language)
              .icon(icon)
              .child(
                S.documentTypeList(type)
                  .id(`${type}-${id}`)
                  .title(`${title} : ${language}`)
                  .filter("_type == $type && language == $language")
                  .params({ type, language: id })
                  .initialValueTemplates([
                    S.initialValueTemplateItem(`${type}-${id}`),
                  ])
                  .defaultOrdering(
                    orderField
                      ? [{ field: orderField, direction: "desc" }]
                      : [{ field: "title", direction: "asc" }],
                  ),
              ),
          ),
        ),
    );

export const structure: StructureResolver = (S) =>
  S.list()
    .id("root")
    .title("Contenus du site")
    .items([
      singleton(S, "siteSettings", "Réglages du site", CogIcon),
      singleton(S, "homePage", "Accueil", HomeIcon),
      singleton(S, "aboutPage", "À propos de moi", UserIcon),
      S.divider(),
      byLanguage(S, "post", "Actualités", DocumentTextIcon, "publishedAt"),
      S.documentTypeListItem("category").title("Catégories").icon(TagIcon),
      byLanguage(S, "resource", "Publications et ressources", DocumentPdfIcon, "publishedAt"),
      S.documentTypeListItem("resourceCategory").title("Types de publications").icon(TagIcon),
      S.documentTypeListItem("testimonial").title("Témoignages").icon(CommentIcon),
      S.divider(),
      byLanguage(S, "legalPage", "Pages légales", BookIcon),
    ]);

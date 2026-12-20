import { getDraftId, getPublishedId, type SlugIsUniqueValidator } from "sanity";

/** Un article français et sa traduction peuvent avoir la même adresse. */
export const isUniqueForLanguage: SlugIsUniqueValidator = async (
  slug,
  { document, getClient },
) => {
  if (!document) return true;
  const published = getPublishedId(document._id);
  return getClient({ apiVersion: "2025-02-19" }).fetch<boolean>(
    `!defined(*[
      _type == $type && language == $language && slug.current == $slug
      && !(_id in [$draft, $published])
    ][0]._id)`,
    {
      type: document._type,
      language: document.language ?? null,
      slug,
      draft: getDraftId(published),
      published,
    },
  );
};

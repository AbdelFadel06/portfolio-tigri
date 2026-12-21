/**
 * Titre terminé par un point vert, signature du site. Un titre qui finit déjà
 * par une ponctuation (« ? », « ! ») garde la sienne, mise en couleur.
 */
export function TitleText({
  children,
  dotClassName = "text-accent",
}: {
  children: string;
  /** Sur fond sombre : text-accent-bright */
  dotClassName?: string;
}) {
  const text = children.trim();
  const last = text.at(-1) ?? "";
  const punctuated = /[.!?…:]/.test(last);

  return (
    <>
      {punctuated ? text.slice(0, -1).trimEnd() : text}
      <span className={dotClassName}>{punctuated ? last : "."}</span>
    </>
  );
}

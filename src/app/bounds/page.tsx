import { SITE } from "@/lib/site";

export default function BoundsPage() {
  return (
    <>
      <h1>Bounds</h1>
      <p>
        {SITE.mark} does not report a clinical assay, a survival model, or a
        multi-method ranking. It does not host figures, numeric locks, or a
        manuscript PDF. It does not reprint the{" "}
        <a href={SITE.siblingUrl}>SPGD site</a>.
      </p>
      <p>
        Neither this companion nor SPGD is a published article, and neither
        has an article DOI. What is public for SPGD is its{" "}
        <a href={SITE.siblingArchiveUrl}>software archive</a>. Read any claim
        on this leaf as a statement of the object under study, not as a
        peer-reviewed result.
      </p>
      <p>
        Materials, hashes, and donor tables stay in a separate local
        workbench. When those files exist, they are not copied onto this
        leaf.
      </p>
      <p>
        This page is an index of the object and its author, not a submission
        package and not a journal skin.
      </p>
    </>
  );
}

import { SITE } from "@/lib/site";

export default function BoundsPage() {
  return (
    <>
      <h1>Bounds</h1>
      <p>
        {SITE.mark} does not report a clinical assay, a survival model, or a
        multi-method ranking. It does not host figures, numeric locks, or a
        manuscript PDF. It does not reprint the{" "}
        <a href={SITE.siblingUrl}>published SPGD site</a>.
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

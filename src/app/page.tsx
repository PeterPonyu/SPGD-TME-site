import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <h1>{SITE.mark}</h1>
      <p className="kicker">
        A training-free self-gated estimator with a collinearity refusal for
        tumor-microenvironment spot composition.
      </p>
      <p>
        {SITE.mark} is the public mark for the tumor-microenvironment companion
        to the SPGD estimator. The mother method recovers cell-type mix inside
        mixed spatial spots under a training-free budget. This companion adds
        a locked refuse rule on near-collinear malignant signatures, and it
        splits donors by patient identity rather than by slide name.
      </p>
      <p>
        SPGD is not a published article. Its{" "}
        <a href={SITE.siblingArchiveUrl}>software archive</a> is public and the
        estimator manuscript is under review, so neither method has an article
        DOI yet.
      </p>
      <p>
        The physical object is that mix, plus the moment a tumor fraction must
        be left missing instead of forced to zero. It is not a prognostic
        signature and not a clinical test.
      </p>
      <p>
        Correspondence: <a href={SITE.author.github}>{SITE.author.name}</a>.
        This leaf is a public index. It does not reprint the{" "}
        <a href={SITE.siblingUrl}>SPGD site</a> and it does not host a
        manuscript PDF.
      </p>
      <p>
        <a href={SITE.repoUrl}>GitHub repository</a>
      </p>
    </>
  );
}

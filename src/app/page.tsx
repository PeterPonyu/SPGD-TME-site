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
        {SITE.mark} is the public mark for a methods object: mixed-spot
        tumor-microenvironment composition, reported only where the reference
        can support a malignant coordinate. It adds a locked refuse rule on
        near-collinear malignant signatures, and it splits donors by patient
        identity rather than by slide name.
      </p>
      <p>
        The composition estimator it holds fixed, SPGD, is released software
        with a public{" "}
        <a href={SITE.priorArchiveUrl}>software archive</a>. {SITE.mark} builds
        on it as prior work and retunes none of its constants.
      </p>
      <p>
        The physical object is that mix, plus the moment a tumor fraction must
        be left missing instead of forced to zero. It is not a prognostic
        signature and not a clinical test.
      </p>
      <p>
        Correspondence: <a href={SITE.author.github}>{SITE.author.name}</a>.
        This leaf is a public index. It does not reprint the{" "}
        <a href={SITE.priorUrl}>SPGD site</a> and it does not host a
        manuscript PDF.
      </p>
      <p>
        <a href={SITE.repoUrl}>GitHub repository</a>
      </p>
    </>
  );
}

import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <h1>{SITE.mark}</h1>
      <p className="kicker">
        Cell-type composition of mixed spots in spatial transcriptomics of
        tumour tissue.
      </p>
      <p>
        {SITE.mark} is a research project on estimating which cell types occupy
        a mixed patch of tumour tissue in spatial transcriptomics data. It
        builds on SPGD, a training-free composition estimator released as a{" "}
        <a href={SITE.priorArchiveUrl}>software archive</a>.
      </p>
      <p>
        It is not a prognostic signature and not a clinical test.
      </p>
      <p>
        Correspondence: <a href={SITE.author.github}>{SITE.author.name}</a>.
      </p>
      <p>
        <a href={SITE.repoUrl}>GitHub repository</a>
      </p>
    </>
  );
}

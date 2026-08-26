import { SITE } from "@/lib/site";

export default function PeoplePage() {
  return (
    <>
      <h1>People</h1>
      <p>
        <strong>{SITE.author.name}</strong> is the author of this methods
        object. The public account is{" "}
        <a href={SITE.author.github}>PeterPonyu</a>.
      </p>
      <p>
        This leaf lists the author of the companion. It is not a consortium
        page and it does not invent coauthors. Correspondence for the object
        follows {SITE.author.name}.
      </p>
      <p>
        The published composition estimator has its own leaf and its own
        record. {SITE.mark} does not absorb that authorship block.
      </p>
    </>
  );
}

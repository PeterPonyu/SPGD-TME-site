import { SITE } from "@/lib/site";

export default function PeoplePage() {
  return (
    <>
      <h1>People</h1>
      <p>
        The byline of the {SITE.mark} methods object, in the order it is
        submitted:
      </p>
      <ul>
        {SITE.authors.map((a) => (
          <li key={a.name}>
            {a.name}
            {a.note ? ` — ${a.note}` : ""}
            <br />
            <span className="kicker">{a.affiliation}</span>
            <br />
            <a href={`https://orcid.org/${a.orcid}`}>ORCID {a.orcid}</a>
          </li>
        ))}
      </ul>
      <p>
        Correspondence follows{" "}
        <a href={SITE.author.github}>{SITE.author.name}</a>, whose public
        account is PeterPonyu. Contact addresses are on the manuscript and are
        not reprinted here.
      </p>
      <p>
        This leaf lists the byline and each author&rsquo;s ORCID so that a
        reader who finds the page before the article resolves the same four
        people, at the same units, as the submission. It is not a consortium
        page and it does not invent coauthors.
      </p>
      <p>
        The SPGD estimator has its own leaf and its own record. {SITE.mark}{" "}
        does not absorb that authorship block.
      </p>
    </>
  );
}

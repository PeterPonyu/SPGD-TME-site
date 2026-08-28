import { SITE } from "@/lib/site";

export default function PeoplePage() {
  return (
    <>
      <h1>People</h1>
      <p>Who works on {SITE.mark}:</p>
      <ul>
        {SITE.authors.map((a) => (
          <li key={a.name}>
            {a.name}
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
        account is PeterPonyu.
      </p>
    </>
  );
}

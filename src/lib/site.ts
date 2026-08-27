export const SITE = {
  mark: "SPGT",
  title: "SPGT — TME companion to the SPGD estimator",
  description:
    "Public leaf for a methods object: mixed-spot tumor-microenvironment composition, and when a tumor fraction is refused.",
  repoUrl: "https://github.com/PeterPonyu/SPGT-site",
  siteUrl: "https://peterponyu.github.io/SPGT-site/",
  siblingUrl: "https://peterponyu.github.io/SPGD-site/",
  // SPGD has a public software archive and no article DOI. Saying "published"
  // on this leaf contradicts the companion's own disclosure statement, and a
  // public page that outranks the paper is where that contradiction is found.
  siblingArchiveUrl: "https://doi.org/10.5281/zenodo.21869991",
  siblingStatus: "software archive public; estimator manuscript under review",
  authors: [
    { name: "Rui Yang", note: "co-first author" },
    { name: "Tianfei Ran", note: "co-first author" },
    { name: "Lei Ran", note: "" },
    { name: "Zeyu Fu", note: "corresponding author" },
  ],
  affiliation: "Army Medical University, Chongqing, China",
  author: {
    name: "Zeyu Fu",
    github: "https://github.com/PeterPonyu",
  },
} as const;

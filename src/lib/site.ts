export const SITE = {
  mark: "SPGD-TME",
  title: "SPGD-TME — mixed-spot tumor-microenvironment composition, and when a tumor fraction is refused",
  description:
    "Public leaf for a methods object: mixed-spot tumor-microenvironment composition, and when a tumor fraction is refused.",
  repoUrl: "https://github.com/PeterPonyu/SPGD-TME-site",
  siteUrl: "https://peterponyu.github.io/SPGD-TME-site/",
  // SPGD is released software that SPGD-TME builds on and cites by its public
  // archive, the same way it cites any other prior method. It is not a second
  // manuscript and this leaf must not imply one: a public page outranks the
  // article in search, so it is the cheapest place for a reader to find a
  // statement the submission does not make.
  priorUrl: "https://peterponyu.github.io/SPGD-site/",
  priorArchiveUrl: "https://doi.org/10.5281/zenodo.21869991",
  authors: [
    {
      name: "Rui Yang",
      orcid: "0009-0009-5669-245X",
      affiliation:
        "Department of Medical Engineering, Army Medical University, Chongqing, China",
      note: "co-first author",
    },
    {
      name: "Tianfei Ran",
      orcid: "0009-0003-0124-7638",
      affiliation:
        "Xinqiao Hospital, Second Affiliated Hospital of Army Medical University, Chongqing, China",
      note: "co-first author",
    },
    {
      name: "Lei Ran",
      orcid: "0009-0002-0565-0240",
      affiliation:
        "Department of Dermatology and Rheumatology, Army Medical University, Chongqing, China",
      note: "",
    },
    {
      name: "Zeyu Fu",
      orcid: "0009-0001-8329-0108",
      affiliation:
        "State Key Laboratory of Trauma and Chemical Poisoning, College of Preventive Medicine, Army Medical University, Chongqing, China",
      note: "corresponding author",
    },
  ],
  author: {
    name: "Zeyu Fu",
    github: "https://github.com/PeterPonyu",
  },
} as const;

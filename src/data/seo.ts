import { education, experiences, personalInfo, skillCategories } from "@/data/portfolioData";

/** The live address. mdkhalid.in redirects here, so this is the canonical one. */
export const SITE_URL = "https://www.mdkhalid.in";

export const SITE_TITLE = "Md Khalid | Full Stack Developer & Software Engineer";

export const SITE_DESCRIPTION =
  "Portfolio of Md Khalid (mdkhalid), a Software Engineer and Full Stack Developer in New Delhi working with React, Next.js, Node.js, Python and AI.";

/** Ways people write the name when searching. */
export const NAME_VARIANTS = ["mdkhalid", "MD Khalid", "Md. Khalid"];

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const currentJob = experiences.find((exp) => exp.isCurrent);

/** Schema.org data that tells search engines who this site is about. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: personalInfo.name,
      alternateName: ["mdkhalid", "mdkhalid.in"],
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: personalInfo.name,
      alternateName: NAME_VARIANTS,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/profile.jpg`,
      description: personalInfo.bio,
      jobTitle: currentJob?.role ?? "Software Engineer",
      ...(currentJob && {
        worksFor: { "@type": "Organization", name: currentJob.company },
      }),
      alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      knowsAbout: skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)),
      sameAs: [personalInfo.github, personalInfo.linkedin, personalInfo.leetcode],
    },
  ],
};

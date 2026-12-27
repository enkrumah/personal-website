/**
 * Homepage copy. Components render these strings; they do not author them.
 * Figures are the résumé's.
 */
export const home = {
  hero: {
    kicker: "Product Manager in Seattle",
    title: "Ebenezer Nkrumah",
    work: "I work on recommendations and personalization.",
    lede: "At Expedia Group, I work on Trip Completion across Attach and Packages, helping travelers discover, book, and get more from the trip.",
  },
  metrics: [
    {
      value: "300",
      label: "Monthly active users on Vybemovies, the product I built.",
    },
    {
      value: "150",
      label: "Enterprise customers on the Microsoft connectors and APIs.",
    },
    {
      value: "30%",
      label: "Usage growth in eight months on that same work.",
    },
  ],
  proof: [
    {
      label: "Current",
      title: "Expedia Group",
      detail: "Product Manager, Trip Completion",
    },
    {
      label: "Previously",
      title: "Microsoft",
      detail: "Technical Product Manager",
    },
    {
      label: "Foundation",
      title: "Apple",
      detail: "Software Engineer",
    },
    {
      label: "Education",
      credentials: [
        {
          title: "M.B.A.",
          field: "Strategy, Finance",
          detail: "Goizueta Business School, Emory",
        },
        {
          title: "B.A.",
          field: "Mathematics and Computer\u00A0Science",
          detail: "Fisk University",
        },
      ],
    },
  ],
  experience: {
    eyebrow: "Experience",
    action: "Full experience",
    roles: [
      {
        company: "Expedia Group",
        role: "Product Manager",
        dates: "August 2026 to Present",
        body: "I own product strategy and roadmap for Trip Completion across Attach and Packages. The work is recommendations, personalization, ranking, and whether a change helped.",
      },
      {
        company: "ServiceNow",
        role: "Senior Product Manager Intern",
        dates: "May 2025 to August 2025",
        body: "An internship during business school. I worked on how we described Developer Sandboxes, and on what sales needed in order to explain it.",
      },
      {
        company: "Microsoft",
        role: "Technical Product Manager",
        dates: "April 2020 to February 2024",
        body: "I took developer connectors and APIs for Kafka, PostgreSQL, and Azure Data Explorer from the requirements through release. This was product work, and it came before business school.",
        metrics: [
          {
            value: "150 enterprise customers",
            label: "Adoption of those connectors and APIs.",
          },
          {
            value: "30% usage growth in eight months",
            label: "Usage growth for that same connector and API work.",
          },
        ],
      },
      {
        company: "Apple",
        role: "Software Engineer",
        dates: "August 2017 to April 2020",
        body: "I worked on test automation, release quality, and bug tracking for MacBook Air, Pro, and Mini.",
      },
    ],
  },
  vybemoves: {
    eyebrow: "Vybemovies",
    title: "A discovery product I built on my own",
    description:
      "You can describe a feeling instead of a title. It finds movies, series, and anime. It is live at vybemovies.com, with 300 monthly active users.",
    action: "View the case study",
    visit: "Try Vybemovies",
    href: "/work/vybemovies",
    productUrl: "https://vybemovies.com",
  },
  contact: {
    title: "If you work on how people choose, I would like to hear about it.",
    lede: "Search, recommendations, and personalization all ask the product to understand what someone meant. A plausible result is not enough. Someone has to be able to tell whether it got better.",
    action: "Get in touch",
    resumeLabel: "Resume",
  },
} as const;

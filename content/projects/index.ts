import { analyticsEvents, type AnalyticsEventName } from "@/lib/analytics";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  tags: string[];
  featured: boolean;
  caseStudy: boolean;
  productUrl?: string;
  /** Label for the live-product link. */
  visitLabel?: string;
  /** Public path, such as /images/name.jpeg. Omit it to use the designed frame. */
  imageSrc?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  /** Shown beside the product link at the end of a case study. */
  visitNote?: string;
  productVisitedEvent?: AnalyticsEventName;
  caseStudyOpenedEvent?: AnalyticsEventName;
};

export const projects: Project[] = [
  {
    slug: "vybemovies",
    name: "Vybemovies",
    summary:
      "An AI-powered discovery product for movies, series, and anime, live at vybemovies.com. Search in natural language, then refine what to watch through taste, lists, and where to watch. It has grown to 300 monthly active users.",
    tags: ["AI", "Search", "Recommendations"],
    featured: true,
    caseStudy: true,
    productUrl: "https://vybemovies.com",
    visitLabel: "Try Vybemovies",
    imageSrc: "/images/vybemovies-results.png",
    imageWidth: 1024,
    imageHeight: 465,
    imageAlt:
      "Vybemovies results for mind-bending sci-fi like Arrival, with service filters and matching titles.",
    visitNote:
      "Live at vybemovies.com. Search, recommendations, and the feel of discovery are easier to judge in the interface than in a write-up.",
    productVisitedEvent: analyticsEvents.vybemovesProductVisited,
    caseStudyOpenedEvent: analyticsEvents.vybemovesCaseStudyOpened,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

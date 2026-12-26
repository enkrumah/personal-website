/**
 * About-page narrative.
 * Education is still read from content/resume.ts so schools, degrees,
 * dates, and honors stay in one place.
 */
export const about = {
  intro:
    "I'm a product manager with a background in mathematics, computer science, engineering, and business. My career has taken me from building and testing technology at Apple, to developer and cloud products at Microsoft, to business school, and now to consumer recommendations and personalization at Expedia Group.",
  path: [
    "I studied mathematics and computer science at Fisk University. The two still sit together in how I work. I want to be precise about what a system is doing, and precise about the question it is supposed to answer.",
    "Apple was the first job. I interned in reliability testing across macOS and iOS, then worked on MacBook through the Apple Silicon transition, close to how a product is built, tested, and shipped. Microsoft moved me toward technical product management and the products developers use: APIs, connectors, and Azure Stream Analytics.",
    "What I wanted next was the decision itself: who it is for, what should be built, and whether it worked once engineering, design, and data had a hand in it. I went to Emory's Goizueta Business School for an MBA in strategy and finance, and during school I was a senior product manager intern at ServiceNow.",
    "Those were not unrelated jobs. The line runs from understanding systems, to building them, to deciding what they should do. I am now a product manager at Expedia Group on Trip Completion across Attach and Packages, helping travelers discover, book, and get more from the trip.",
  ],
  productIntro:
    "The products I care about are the ones where a person's behavior, a product decision, and the system underneath all have to be held at once.",
  principles: [
    {
      title: "Start with the decision.",
      body: "Understand what the person is actually trying to accomplish before deciding what technology belongs in the solution.",
    },
    {
      title: "Understand the system.",
      body: "A product manager does not need to be the engineer implementing every component. Enough technical understanding to reason about architecture, constraints, failure modes, and tradeoffs is what makes the judgment better.",
    },
    {
      title: "Measure what actually happened.",
      body: "A plausible product idea is not the same as a useful product. Experimentation, evaluation, and what people actually do should determine whether the product is working.",
    },
    {
      title: "Build when possible.",
      body: "Building products makes me better at product management. It forces decisions around scope, quality, latency, cost, the experience, evaluation, and what to do first, rather than leaving those ideas abstract.",
    },
  ],
  building: {
    lead: "I built Vybemovies because discovery is an interesting search and recommendation problem. A traditional catalog search works when someone knows what they want. It is much worse when the intent is harder to name.",
    detail:
      "Building it meant thinking through semantic retrieval, embeddings, vector search, and LLM reranking, then personalization and how to judge a result. Average search relevance improved 12%, and highly relevant results went from 52% to 72%. The product has grown to 300 monthly active users. The case study is where the system is written down.",
    promptLabel: "The request",
    prompt: "Something dark and cerebral, but not depressing.",
  },
  curiosity: [
    "Search, recommendations, personalization, and the models behind them are interesting for a plain reason. A person may type only a few words, or take a few actions, and the product still has to infer the intent, find what might fit, rank it, and decide what to show.",
    "That is where human behavior, product design, machine learning, information retrieval, experimentation, and judgment meet. I want to understand both the decision a person is making and the system that produced the answer.",
  ],
  outsideIntro:
    "There's usually something new I'm learning, making, or exploring.",
  outside: [
    {
      title: "Cycling",
      body: "I ride for both transportation and recreation. Whether I'm commuting through Seattle or heading out on my road bike, cycling is one of my favorite ways to clear my head and explore.",
    },
    {
      title: "Hiking",
      body: "Living in the Pacific Northwest gives me plenty of reasons to get outside. I enjoy hiking, exploring new trails, and occasionally trading screens and city streets for mountains and trees.",
    },
    {
      title: "Golf",
      body: "I'm learning golf, which currently means spending more time working on my swing than worrying about my score. I enjoy the challenge of a game where small adjustments can make a surprisingly big difference.",
    },
    {
      title: "Art",
      body: "I've recently become more interested in art and art history. I enjoy learning about important works, the people who created them, and the history and ideas that give them context.",
    },
    {
      title: "Cooking",
      body: "I grew up with Ghanaian food and still love cooking it, but I also enjoy experimenting with dishes and techniques from other cuisines. Cooking for me is part tradition, part curiosity, and part experimentation.",
    },
    {
      title: "Wine",
      body: "I'm drawn to wine for its craftsmanship, history, and sense of place. I find it fascinating how the same grape can express itself so differently depending on where it's grown and the hands that shape it. More than anything, I appreciate how a bottle can become part of a memorable meal, a conversation, or a moment shared with others. I'm always open to recommendations.",
    },
  ],
  closing:
    "I want to keep building products where knowing how the system works makes the product decision better. Search, recommendations, and personalization are where I know how to do that.",
} as const;

import type {
  ArchitectureStep,
  DetailItem,
  SearchMode,
} from "@/content/types";

/**
 * Structured Vybemovies case-study content.
 * Narrative prose lives in vybemoves.mdx.
 */

export const features: DetailItem[] = [
  {
    title: "Natural-language search",
    body: "Ask in a sentence, the way you would ask a person. Movies, series, and anime share the same search.",
  },
  {
    title: "Hybrid retrieval",
    body: "Meaning and keywords are searched together, so a mood and a title can both land.",
  },
  {
    title: "Format filters",
    body: "All, Movies, Series, and Anime narrow the home page, the search, and the results.",
  },
  {
    title: "Voice search",
    body: "Speak the request. OpenAI Whisper transcribes it, in every search mode.",
  },
  {
    title: "Mood browse",
    body: "Precomputed rows for a feeling, including eighteen moods, so browsing one does not call the model.",
  },
  {
    title: "Why this result",
    body: "A signed-in pick can say why it appeared, such as because you liked a title.",
  },
  {
    title: "Surprise Me",
    body: "A signed-in pick from well-rated titles that match the taste profile, excluding titles already seen, liked, or disliked.",
  },
  {
    title: "Likes and dislikes",
    body: "Direct signals for what to show more of, and what to leave out.",
  },
  {
    title: "Personalized recommendations",
    body: "Results that can change as a taste profile takes shape. A Because you liked row follows the most recent like.",
  },
  {
    title: "Library",
    body: "Saved, watched, liked, and collections are grouped into movies, series, and anime.",
  },
  {
    title: "Where to watch",
    body: "Availability information next to the recommendation, including a filter for services you already have.",
  },
];

export const searchModes: SearchMode[] = [
  {
    name: "Quick Match",
    method: "Fast. Local dense and keyword search.",
    body: "About 100 milliseconds. No language-model pass.",
  },
  {
    name: "Best Match",
    method: "Smart. Multi-query retrieval, then GPT-5.4-mini.",
    body: "About one to two seconds. The model reorders the survivors and is not folded into the ranking weights.",
  },
  {
    name: "Explore All",
    method: "Hybrid. Local search plus live TMDB. Sign-in required.",
    body: "About half a second across 900,000+ titles. Local similarity counts more than the live catalog search.",
  },
];

export const architectureSteps: ArchitectureStep[] = [
  {
    title: "User Query",
    body: "A typed or spoken request, including open-ended intent.",
  },
  {
    title: "Query Processing",
    body: "A rule-based pass labels the intent as similarity, person, genre, mood, or general, and pulls out titles, people, genres, years, and quality filters. It does not call a language model.",
  },
  {
    title: "Embeddings",
    body: "OpenAI text-embedding-3-large turns the query into a vector.",
  },
  {
    title: "Dense and keyword retrieval",
    body: "pgvector finds titles by meaning. BM25 finds titles by words in the title, cast, director, genres, and plot. The two lists are fused.",
  },
  {
    title: "Candidate Generation",
    body: "Retrieval returns a set large enough to rank and small enough to judge.",
  },
  {
    title: "Metadata / Filtering",
    body: "Catalog facts, including data from TMDB and OMDB, constrain the set. Format filters can keep movies, series, or anime.",
  },
  {
    title: "LLM Reranking",
    body: "GPT-5.4-mini returns a best-to-worst order of the survivors. That score is not mixed into the weights. Quick Match and Explore All skip this pass.",
  },
  {
    title: "Personalization",
    body: "For a signed-in person, likes and ratings update a taste vector, with more recent likes weighted more. Dislikes are hidden. Best Match applies this after reranking.",
  },
  {
    title: "Ranked Results",
    body: "The list a person actually sees, ready for trailers, metadata, and where to watch.",
  },
];

export const technologies = [
  "React",
  "FastAPI",
  "PostgreSQL",
  "pgvector",
  "BM25",
  "OpenAI embeddings",
  "LLM reranking",
  "TMDB",
  "OMDB",
  "Railway",
];

export const evaluationLoop: ArchitectureStep[] = [
  {
    title: "Query set",
    body: "A fixed collection of intents, including ones that are hard to phrase as a title or a genre.",
  },
  {
    title: "System results",
    body: "The titles the current retrieval and ranking actually return.",
  },
  {
    title: "Relevance evaluation",
    body: "A judgment of whether each result fits the intent. A person can make it, and so can a language model used as a judge.",
  },
  {
    title: "Ranking metrics",
    body: "NDCG, precision, recall, and MRR describe the ordering. Average search relevance improved 12%, and highly relevant results went from 52% to 72%.",
  },
  {
    title: "Failure analysis",
    body: "Where a result missed the mood, a constraint, an exclusion, or the person's taste.",
  },
  {
    title: "Product and model changes",
    body: "Retrieval, ranking, reranking, metadata, or the experience changes because of what failed.",
  },
  {
    title: "Re-evaluation",
    body: "The same query set is run again. Evaluation stays inside product development.",
  },
];

export const evaluation: DetailItem[] = [
  {
    title: "Offline evaluation",
    body: "Changes to retrieval and ranking can be checked against a fixed set of queries before anything ships.",
  },
  {
    title: "NDCG, Precision, Recall, and MRR",
    body: "Ranking and retrieval metrics used with ground-truth evaluation. Average search relevance improved 12%, and highly relevant results went from 52% to 72%.",
  },
  {
    title: "LLM-as-judge",
    body: "A language model scores how well a result set fits the intent of the query, alongside the offline metrics.",
  },
  {
    title: "Search quality analysis",
    body: "Review of where semantic retrieval, keyword retrieval, and reranking helped, and where they missed the intent.",
  },
  {
    title: "Online experimentation",
    body: "A/B testing on the live product when a change is ready to meet real use.",
  },
];

export const decisions: DetailItem[] = [
  {
    title: "Relevance vs latency",
    body: "Three modes ship together. Quick Match stays on local retrieval. Best Match adds multi-query expansion and GPT-5.4-mini reranking. Explore All searches the wider catalog with intent-specific retrieval. The person chooses how long the answer may take.",
  },
  {
    title: "Quick Match vs Best Match",
    body: "Quick Match trusts local retrieval and does not call the chat model. Best Match spends a language-model pass on distinctions retrieval can miss, including a request not to be depressing. Both are available; neither is hidden.",
  },
  {
    title: "Meaning vs keywords",
    body: "Dense search is stronger for mood. Keyword search is stronger for a person or a title. The product fuses both, then lets Explore All add the live catalog.",
  },
  {
    title: "Semantic retrieval vs metadata constraints",
    body: "Intent detection extracts year ranges and quality filters before the query is embedded. Explore All requires sign-in and mixes the local catalog with live TMDB search across 900,000+ titles.",
  },
  {
    title: "Personalization",
    body: "Likes and star ratings update a taste vector, with more recent likes counted more heavily. Dislikes are removed from results. Watched titles stay out of recommendations unless they are also rated or liked. In Best Match this pass runs after reranking.",
  },
  {
    title: "Cold start",
    body: "Search, mood browse, and the public rows work without an account. Surprise Me and the Recommended for You row wait until someone is signed in and has a taste vector.",
  },
  {
    title: "Ranking",
    body: "Best Match is four stages: retrieve, rank, LLM, then personalize. The rank stage weights similarity 45%, genre 18%, quality 15%, recency 12%, and keywords 10%.",
  },
  {
    title: "Recommendation quality",
    body: "Surprise Me only picks from well-rated titles that match the taste profile. Mood rows are precomputed so a feeling can be browsed without a fresh model call.",
  },
];

export const building: DetailItem[] = [
  {
    title: "What the build forced",
    body: "Once a query had to come back as titles someone might watch, I had to choose what was good enough, how fast it had to be, what it cost, and what to leave out.",
  },
  {
    title: "What is public",
    body: "Vybemovies is live at vybemovies.com, with 300 monthly active users. Average search relevance improved 12%, and highly relevant results went from 52% to 72%.",
  },
  {
    title: "Where it started",
    body: "An earlier version retrieved with FAISS over MovieLens, ranked with several signals, and explained results in a Streamlit app. The current product is the React, FastAPI, and PostgreSQL system above.",
  },
];

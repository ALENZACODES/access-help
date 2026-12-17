import type { HelpArticle } from "./types.js";

/**
 * Unreviewed clinical and safety articles stay out of the help list and out of
 * search. A general article stays readable. A safety article becomes readable
 * only after `review_status` is `reviewed`.
 */
export function isPublicHelpArticle(article: Pick<HelpArticle, "safetyCritical" | "review_status">): boolean {
  if (article.safetyCritical && article.review_status !== "reviewed") return false;
  return true;
}

export function publicHelpArticles<T extends Pick<HelpArticle, "safetyCritical" | "review_status">>(articles: readonly T[]): T[] {
  return articles.filter(isPublicHelpArticle);
}

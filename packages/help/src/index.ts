export type {
  ArticleBody,
  ArticleSection,
  ArticleSource,
  BoundaryRow,
  BoundaryTable,
  HelpArticle,
  HelpCache,
  HelpPack,
  Language,
  ReviewStatus,
  SearchHit,
  TranslationState,
} from "./types.js";
export { HELP_ARTICLES, HELP_PACK_ID } from "./content/articles.js";
export { ALL_HELP_ARTICLES } from "./integrated-articles.js";
export { SIGNPOSTS, SIGNPOSTS_RETRIEVED, signpost } from "./signposts.js";
export type { Signpost } from "./signposts.js";
export {
  EMERGENCY_CONTACTS,
  EMERGENCY_CONTACTS_CHECKED,
  EMERGENCY_CONTACTS_TEXT,
  ONTARIO_ESSENTIAL_SUPPORT_IDS,
  PRIMARY_EMERGENCY_CONTACT_IDS,
} from "./emergency-contacts.js";
export type { EmergencyContact } from "./emergency-contacts.js";
export { isPublicHelpArticle, publicHelpArticles } from "./visibility.js";
export { auditArticles, OVERCLAIM_PATTERNS } from "./content-rules.js";
export { reviewNotes } from "./review-notes.js";
export type { ContentDefect } from "./content-rules.js";
export { emptySearchMessage, fold, searchArticles } from "./search.js";
export {
  LANGUAGE_STORAGE_KEY,
  createLanguagePreference,
  htmlLang,
  memoryKeyValue,
} from "./language.js";
export type { KeyValueStore, LanguagePreference } from "./language.js";
export { browserHelpCache, indexedDbHelpCache, memoryHelpCache } from "./offline.js";
export {
  HELP_LICENCE,
  HELP_SOURCE_NAME,
  SHELL_CONTRACT_VERSION,
  helpShellModule,
  listHelpForShell,
  getHelpForShell,
  toShellArticle,
} from "./shell.js";
export type { HelpShellContext, HelpShellResult, HelpShellDetailResult, ShellHelpArticle, ShellProvenance } from "./shell.js";

import { HELP_PACK_ID } from "./content/articles.js";
import { ALL_HELP_ARTICLES } from "./integrated-articles.js";
import type { HelpPack } from "./types.js";

export function bundledHelpPack(savedAt: string): HelpPack {
  return {
    id: HELP_PACK_ID,
    savedAt,
    articles: [...ALL_HELP_ARTICLES],
  };
}

export { ArticleView, HelpSearch } from "./ui/shell-views.js";

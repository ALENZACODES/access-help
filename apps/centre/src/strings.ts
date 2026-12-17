/**
 * Shell strings for the help centre. Every English key has French.
 * Help articles are separate records, not these short labels.
 * This module does not fetch anything.
 */
export const SHELL_STRINGS = {
  en: {
    skip: "Skip to main content",
    appName: "the App",
    prototype: "Prototype. Not an official service. Counts and places in other parts of the App are not loaded here.",
    help: "Help",
    onboarding: "Get started",
    onboardingLead: "Get started: three short paths for finding a place, adding a detail, or opening help.",
    community: "Community",
    events: "Events",
    safety: "Safety",
    peerRequest: "Peer request",
    eventNight: "Event night",
    settings: "Settings",
    about: "About",
    glossary: "Terms",
    places: "Places",
    call911: "Call 911",
    languageGroup: "Language",
    english: "English",
    french: "Français",
    languageNow: "Current language: English",
    offline: "You are offline. Live status is unavailable. Saved help can still be read. Elevator status may have changed.",
    back: "Back to help",
    practiceLink: "Practice the review steps on this device. This is not a live community.",
    homeLead: "Plain-language help in English and French. Search works on this device, including offline after the pack is saved.",
    articlesHeading: "Articles",
    notFoundTitle: "Page not found",
    notFoundBody: "That address is not part of the help centre. Check the address, or use one of these links.",
    articleNotFoundTitle: "Article not found",
    articleNotFoundBody: "No help article has that address. It may have been renamed. Search help or open the list of articles.",
    articleWithheldTitle: "This article is not published",
    articleWithheldBody:
      "This safety article is not shown until a review is recorded. For immediate danger, use the emergency contacts at the top of the screen. Those contacts are part of the App and do not need a downloaded pack or a connection.",
    openHelp: "Open help",
    openAbout: "Open About",
  },
  fr: {
    skip: "Aller au contenu principal",
    appName: "l'application",
    prototype: "Prototype. Pas un service officiel. Les comptes et les lieux des autres parties de l'application ne sont pas chargés ici.",
    help: "Aide",
    onboarding: "Pour commencer",
    onboardingLead: "Pour commencer : trois courts parcours pour trouver un lieu, ajouter un détail ou ouvrir l’aide.",
    community: "Communauté",
    events: "Événements",
    safety: "Sécurité",
    peerRequest: "Demande de pair",
    eventNight: "Soirée d’événement",
    settings: "Réglages",
    about: "À propos",
    glossary: "Termes",
    places: "Lieux",
    call911: "Appeler le 911",
    languageGroup: "Langue",
    english: "English",
    french: "Français",
    languageNow: "Langue actuelle : français",
    offline: "Vous êtes hors ligne. L'état en direct n'est pas disponible. L'aide enregistrée peut encore être lue. L'état des ascenseurs peut avoir changé.",
    back: "Retour à l'aide",
    practiceLink: "Exercer les étapes de revue sur cet appareil. Ce n'est pas une communauté en service.",
    homeLead: "Aide en langage clair, en français et en anglais. La recherche fonctionne sur cet appareil, y compris hors ligne après l'enregistrement du paquet.",
    articlesHeading: "Articles",
    notFoundTitle: "Page introuvable",
    notFoundBody: "Cette adresse ne fait pas partie du centre d’aide. Relisez l’adresse, ou utilisez l’un de ces liens.",
    articleNotFoundTitle: "Article introuvable",
    articleNotFoundBody: "Aucun article d'aide n'a cette adresse. Il a peut-être été renommé. Cherchez dans l'aide ou ouvrez la liste des articles.",
    articleWithheldTitle: "Cet article n’est pas publié",
    articleWithheldBody:
      "Cet article sur la sécurité n’est pas affiché tant qu’une revue n’est pas enregistrée. En cas de danger immédiat, utilisez les contacts d’urgence en haut de l’écran. Ces contacts font partie de l’application et n’ont pas besoin d’un paquet téléchargé ni d’une connexion.",
    openHelp: "Ouvrir l'aide",
    openAbout: "Ouvrir À propos",
  },
} as const;

export type ShellKey = keyof typeof SHELL_STRINGS.en;

export function shellString(language: "en" | "fr", key: ShellKey): string {
  return SHELL_STRINGS[language][key];
}

export function missingFrenchKeys(): string[] {
  const english = Object.keys(SHELL_STRINGS.en);
  return english.filter((key) => !(key in SHELL_STRINGS.fr) || SHELL_STRINGS.fr[key as ShellKey].trim() === "");
}

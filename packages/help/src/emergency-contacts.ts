/**
 * Emergency, crisis, and support contacts baked into the web shell.
 * This file imports nothing. The shell can print the text with no regional
 * pack and no network request. Numbers and pages were read on 13 November 2026.
 * Re-check them before any release. The App is not a crisis service, a health
 * service, or a counsellor, and it does not name a partner organisation.
 */

export interface EmergencyContact {
  id: string;
  /** Digits or short code as published, for reading on screen. */
  contact: string;
  /** Digits for a tel: link. 9-8-8 is dialled as 988. */
  dial: string;
  name: { en: string; fr: string };
  detail: { en: string; fr: string };
  url?: string;
}

export const EMERGENCY_CONTACTS_CHECKED = "2026-11-13";

export const EMERGENCY_CONTACTS: readonly EmergencyContact[] = [
  {
    id: "911",
    contact: "911",
    dial: "911",
    name: { en: "Emergency services", fr: "Services d’urgence" },
    detail: {
      en: "Call 911 if you or someone else is in immediate danger. The App does not ask questions first.",
      fr: "Composez le 911 si vous ou une autre personne êtes en danger immédiat. L’application ne pose pas de questions d’abord.",
    },
  },
  {
    id: "988",
    contact: "9-8-8",
    dial: "988",
    name: { en: "Suicide Crisis Helpline", fr: "Ligne d’aide en cas de crise de suicide" },
    detail: {
      en: "Call or text 9-8-8, any time, in English or French. If your safety is at risk, call 911.",
      fr: "Appelez ou textez le 9-8-8, en tout temps, en français ou en anglais. Si votre sécurité est en jeu, composez le 911.",
    },
    url: "https://988.ca/",
  },
  {
    id: "health811",
    contact: "811",
    dial: "811",
    name: { en: "Health811", fr: "Health811" },
    detail: {
      en: "Call 811 for non-urgent health information. TTY is 711. People in northern Ontario on a VoIP phone can use 1-866-797-0000. For immediate medical help, call 911.",
      fr: "Composez le 811 pour une question de santé non urgente. L’ATS est le 711. Les personnes du Nord de l’Ontario qui utilisent un téléphone VoIP peuvent utiliser le 1-866-797-0000. Pour une aide médicale immédiate, composez le 911.",
    },
    url: "https://health811.ontario.ca/static/guest/help-centre/calling-health811-help-centre",
  },
  {
    id: "211",
    contact: "211",
    dial: "211",
    name: { en: "211 Ontario", fr: "211 Ontario" },
    detail: {
      en: "211 Ontario lists community and social services. The App does not copy that directory and does not decide whether a service fits you.",
      fr: "211 Ontario liste des services communautaires et sociaux. L’application ne copie pas ce répertoire et ne décide pas si un service vous convient.",
    },
    url: "https://211ontario.ca/",
  },
  {
    id: "connexontario",
    contact: "1-866-531-2600",
    dial: "18665312600",
    name: { en: "ConnexOntario", fr: "ConnexOntario" },
    detail: {
      en: "ConnexOntario lists a free confidential phone line at 1-866-531-2600, 24 hours a day, for information about mental health, addiction, and problem gambling services in Ontario. Text CONNEX to 247247. Your phone company may charge for that text.",
      fr: "ConnexOntario indique une ligne téléphonique gratuite et confidentielle au 1-866-531-2600, 24 heures sur 24, pour de l’information sur les services de santé mentale, de dépendance et de jeu en Ontario. Le texto CONNEX au 247247 est aussi indiqué. Votre fournisseur peut facturer ce texto.",
    },
    url: "https://connexontario.ca/contact-us/",
  },
  {
    id: "poison-centre",
    contact: "1-800-268-9017",
    dial: "18002689017",
    name: { en: "Ontario Poison Centre", fr: "Centre antipoison de l’Ontario" },
    detail: {
      en: "For suspected poisoning, call the Ontario Poison Centre at 1-800-268-9017. That number is the one listed on the Health811 calling page.",
      fr: "En cas d’empoisonnement soupçonné, appelez le Centre antipoison de l’Ontario au 1-800-268-9017. Ce numéro est celui indiqué sur la page d’appel de Health811.",
    },
    url: "https://health811.ontario.ca/static/guest/help-centre/calling-health811-help-centre",
  },
];

/** 911, 9-8-8, Health811, and 211. Shown even when no other contact is. */
export const PRIMARY_EMERGENCY_CONTACT_IDS = ["911", "988", "health811", "211"] as const;

/**
 * Extra Ontario crisis and support lines kept with the primary numbers.
 * These are public services, not an organisation's own phone.
 */
export const ONTARIO_ESSENTIAL_SUPPORT_IDS = ["connexontario", "poison-centre"] as const;

function contactLines(language: "en" | "fr"): string {
  return EMERGENCY_CONTACTS.map((item) => {
    const page = item.url ? ` ${item.url}` : "";
    return `${item.contact}. ${item.name[language]}. ${item.detail[language]}${page}`;
  }).join("\n");
}

/** Plain text the shell can drop in without formatting the records itself. */
export const EMERGENCY_CONTACTS_TEXT = {
  en: contactLines("en"),
  fr: contactLines("fr"),
} as const;

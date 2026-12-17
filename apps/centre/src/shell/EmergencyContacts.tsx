import { EMERGENCY_CONTACTS, type EmergencyContact } from "@access/help/emergency-contacts";
import type { Language } from "@access/help";

/**
 * Emergency contacts rendered from the static module.
 * The text is in the shell bundle. It does not wait for a regional pack or a network response.
 */
export function EmergencyContacts({ language }: { language: Language }) {
  const headingId = "emergency-contacts-heading";
  const heading = language === "fr" ? "Contacts d’urgence" : "Emergency contacts";
  const note =
    language === "fr"
      ? "Ces numéros font partie de l’application. Ils restent à l’écran sans paquet régional et sans connexion."
      : "These numbers are part of the App. They stay on screen with no regional pack and no connection.";
  return (
    <section className="emergency-contacts" aria-labelledby={headingId}>
      <p className="emergency-label" id={headingId}>
        {heading}
      </p>
      <p>{note}</p>
      <ul>
        {EMERGENCY_CONTACTS.map((item) => (
          <li key={item.id}>
            <ContactLine item={item} language={language} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ContactLine({ item, language }: { item: EmergencyContact; language: Language }) {
  return (
    <>
      <a href={`tel:${item.dial}`}>{item.contact}</a>
      {". "}
      {item.name[language]}
      {". "}
      {item.detail[language]}
      {item.url ? (
        <>
          {" "}
          <a href={item.url}>{item.url}</a>
        </>
      ) : null}
    </>
  );
}

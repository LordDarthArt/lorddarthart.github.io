import { contacts } from "../data/profile";
import type { ContactIcon } from "../types";
import { useReveal } from "../hooks/useReveal";
import { useI18n } from "../i18n/LanguageContext";
import { Icon, type IconName } from "./Icon";
import styles from "./Contacts.module.css";

const ICON_MAP: Record<ContactIcon, IconName> = {
  email: "email",
  github: "github",
  website: "website",
  location: "location",
  skype: "skype",
};

function isExternal(href: string) {
  return href.startsWith("http");
}

export function Contacts() {
  const { t, ui } = useI18n();
  const reveal = useReveal();

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{ui.contacts.eyebrow}</span>
          <h2 className="section-title">{ui.contacts.title}</h2>
          <p className="section-sub">{ui.contacts.sub}</p>
        </div>

        <div className={styles.grid} ref={reveal}>
          {contacts.map((contact) => (
            <a
              key={contact.icon}
              href={contact.href}
              className={styles.card}
              {...(isExternal(contact.href)
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <span className={styles.icon}>
                <Icon name={ICON_MAP[contact.icon]} size={22} />
              </span>
              <span className={styles.text}>
                <span className={styles.label}>{t(contact.label)}</span>
                <span className={styles.value}>{t(contact.value)}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

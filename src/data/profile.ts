import type { Contact, Profile } from "../types";

export const profile: Profile = {
  name: "Artyom Tarasov",
  role: {
    en: "Mobile Developer",
    ru: "Мобильный разработчик",
  },
  // {years} is substituted with the auto-computed experience (see lib/experience).
  tagline: {
    en: "{years} years building mobile apps: native Android (Kotlin/Java), iOS (Swift) and cross-platform with Flutter/KMM — plus web and backends, shipping from experiments to commercial software running in production.",
    ru: "{years} лет разрабатываю мобильные приложения: нативный Android (Kotlin/Java), iOS (Swift) и кросс-платформа на Flutter/KMM — плюс веб и бэкенды, от экспериментов до коммерческого софта в продакшене.",
  },
  // Started commercial Android development in March 2017.
  careerStart: "2017-03-01",
  commercialProjects: "50+",
  skills: {
    en: [
      "Java & Kotlin",
      "Native Android (Java, Kotlin)",
      "Cross-platform — Flutter (KMM, Dart)",
      "iOS (Swift)",
      "Web (JS, PHP)",
      "MVP, MVVM, MVI",
      "Koin, Coil, Ktor, Coroutines",
      "Retrofit2, Gson, OkHttp3, Ion, iText",
      "REST APIs, WebSocket & JSON",
      "SQLite, SQL (JDBC)",
      "Firebase — Realtime DB & Cloud Firestore",
      "Google Cloud Messaging, Huawei Messaging Service",
      "Git",
    ],
    ru: [
      "Java и Kotlin",
      "Нативный Android (Java, Kotlin)",
      "Кросс-платформа — Flutter (KMM, Dart)",
      "iOS (Swift)",
      "Web (JS, PHP)",
      "MVP, MVVM, MVI",
      "Koin, Coil, Ktor, Coroutines",
      "Retrofit2, Gson, OkHttp3, Ion, iText",
      "REST API, WebSocket и JSON",
      "SQLite, SQL (JDBC)",
      "Firebase — Realtime DB и Cloud Firestore",
      "Google Cloud Messaging, Huawei Messaging Service",
      "Git",
    ],
  },
};

export const contacts: Contact[] = [
  {
    icon: "email",
    label: { en: "Email", ru: "Почта" },
    value: { en: "lorddarthart@yandex.ru", ru: "lorddarthart@yandex.ru" },
    href: "mailto:lorddarthart@yandex.ru",
  },
  {
    icon: "github",
    label: { en: "GitHub", ru: "GitHub" },
    value: { en: "github.com/LordDarthArt", ru: "github.com/LordDarthArt" },
    href: "https://github.com/LordDarthArt",
  },
  {
    icon: "website",
    label: { en: "Website", ru: "Сайт" },
    value: { en: "lorddarthart.ru", ru: "lorddarthart.ru" },
    href: "https://lorddarthart.ru",
  },
  {
    icon: "location",
    label: { en: "Location", ru: "Адрес" },
    value: { en: "Saint-Petersburg, Russia", ru: "Санкт-Петербург, Россия" },
    href: "https://maps.app.goo.gl/i/fMm-M",
  },
  {
    icon: "skype",
    label: { en: "Skype", ru: "Skype" },
    value: { en: "lorddarthart", ru: "lorddarthart" },
    href: "skype:lorddarthart?userinfo",
  },
];

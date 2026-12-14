// All content comes from veon/client.json (facts W-F…, products_services, geography, contacts, socials).
// Nothing here is invented: no reviews, teachers or start dates exist in the data.

export const NOTE_FUTURE = "Розділ у розробці";

export interface Phone { label: string; href: string; }
const tel = (label: string, digits: string): Phone => ({ label, href: `tel:${digits}` });

export const phones = {
  main: tel("0 800 758 978", "0800758978"), // безкоштовний, для всіх програм
  kyivTeatralna: tel("0 800 339 314", "0800339314"),
  kyivPolytech: tel("(096) 019 91 44", "+380960199144"),
  lvivLevytskoho: tel("(067) 153 51 05", "+380671535105"),
  lvivKalyny: tel("(067) 374-14-54", "+380673741454"),
  kharkiv: tel("(093) 875-13-38", "+380938751338"),
};

export const channels = {
  whatsapp: "https://wa.me/380969465392",
  telegram: "https://t.me/englishnowgc",
  email: "school@greencountry.com.ua",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/green_country_official" },
  { name: "Facebook", href: "https://www.facebook.com/greencountryschool" },
  { name: "TikTok", href: "https://www.tiktok.com/@greencountry_school" },
  { name: "YouTube", href: "https://www.youtube.com/@GreenCountryEnglishSchool" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/green-country-english-school/" },
  { name: "Telegram-канал", href: "https://t.me/englishnowgc" },
];

export const legal = "ТОВ «Мережа шкіл Грін Кантрі», ЄДРПОУ 43158862";

export const nav = [
  { href: "#programmes", label: "Програми" },
  { href: "#method", label: "Методика" },
  { href: "#nmt", label: "НМТ" },
  { href: "#start", label: "Як почати" },
  { href: "#schools", label: "Школи" },
  { href: "#contacts", label: "Контакти" },
];

export interface Package { name: string; lessons: string; rhythm: string; teachers?: string; price: string; priceNote: string; alt?: string; }

export const offline: Package[] = [
  { name: "«Комплексний» стандарт", lessons: "34 заняття за 4 місяці", rhythm: "2 рази на тиждень по 80 хв", teachers: "локальний учитель", price: "13 200 – 16 000 ₴", priceNote: "за семестр, залежно від міста", alt: "або 310–380 €/$" },
  { name: "«Комплексний» повний", lessons: "51 заняття за 4 місяці", rhythm: "3 рази на тиждень", teachers: "2 вчителі: локальний і носій мови", price: "19 700 – 22 500 ₴", priceNote: "за семестр, залежно від міста", alt: "або 450–520 €/$" },
  { name: "«Розмовний» з носіями мови", lessons: "17 уроків за 4 місяці", rhythm: "1 раз на тиждень", teachers: "носії мови", price: "до 8 700 ₴", priceNote: "за семестр, залежно від міста", alt: "або 200 €/$" },
];

export const online: Package[] = [
  { name: "Повний", lessons: "51 заняття", rhythm: "3 рази на тиждень по 55 або 80 хв", price: "19 700 ₴", priceNote: "за семестр · 386 ₴ за урок" },
  { name: "Комплексний", lessons: "34 заняття", rhythm: "2 рази на тиждень по 80 хв", price: "13 200 ₴", priceNote: "за семестр · 388 ₴ за урок" },
  { name: "Розмовний", lessons: "17 занять", rhythm: "1 раз на тиждень по 80 хв", price: "8 700 ₴", priceNote: "за семестр · 512 ₴ за урок" },
];

export const nmtFormats = [
  { name: "Спецкурс-інтенсив", detail: "34 заняття по 110 хв", price: "17 100 ₴" },
  { name: "Повний курс", detail: "51 заняття, група 7–11", price: "від 19 400 ₴" },
  { name: "Індивідуальний", detail: "34 заняття за 8 місяців", price: "33 300 ₴" },
];

export const nmtScores = [200, 191, 191, 185, 185, 185];

export const levels = ["Pre-A1", "A1", "A2", "B1", "B2", "C1"];

export interface School { address: string; note?: string; phone: Phone; map: string; }
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const cities: { id: string; name: string; schools: School[] }[] = [
  { id: "kyiv", name: "Київ", schools: [
    { address: "вул. Є. Чикаленка, 20-А", note: "м. Театральна", phone: phones.kyivTeatralna, map: map("Київ, вул. Євгена Чикаленка, 20-А") },
    { address: "просп. Берестейський, 26-Б", note: "м. Політехнічний інститут, ТЦ Smart Plaza, −1 поверх", phone: phones.kyivPolytech, map: map("Київ, проспект Берестейський, 26-Б") },
  ] },
  { id: "lviv", name: "Львів", schools: [
    { address: "вул. К. Левицького, 4", phone: phones.lvivLevytskoho, map: map("Львів, вулиця Кості Левицького, 4") },
    { address: "просп. Червоної Калини, 72", phone: phones.lvivKalyny, map: map("Львів, проспект Червоної Калини, 72") },
    { address: "просп. Червоної Калини, 62-А", note: "ТЦ Інтерсіті, 2 поверх", phone: phones.lvivKalyny, map: map("Львів, проспект Червоної Калини, 62-А") },
  ] },
  { id: "kharkiv", name: "Харків", schools: [
    { address: "вул. Культури, 3", note: "м. Університет / м. Наукова", phone: phones.kharkiv, map: map("Харків, вулиця Культури, 3") },
  ] },
];

export const faq = [
  { q: "Скільки коштує забронювати місце в групі?", a: ["Після пробного уроку місце бронюється завдатком 1 000 грн — для пакетів, дорожчих за 1 000 грн."] },
  { q: "Що буде, якщо дитині не сподобається?", a: ["Після першого заняття оплату повертають за вирахуванням 400 грн. Пізніше — за вирахуванням проведених занять і 1 000 або 3 000 грн.", "Якщо до кінця пакета лишається менше ніж 2 місяці, повернення не передбачене."] },
  { q: "Можна поставити навчання на паузу?", a: ["Так. Заморожений залишок зберігається 36 місяців."] },
  { q: "Навчальні матеріали входять у ціну?", a: ["Ні, матеріали оплачуються окремо: для онлайн-курсів — 450–1 080 ₴. Знижки на матеріали не діють і не сумуються між собою, крім кешбеку."] },
  { q: "Коли працює школа?", a: ["Графік конкретної школи уточнюйте за телефоном: 0 800 758 978 — безкоштовно, для всіх програм."] },
];

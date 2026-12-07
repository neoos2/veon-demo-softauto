// Three service stations of Soft Auto. Source: veon/client.json (company.contacts, B-F001, B-F004, B-F005);
// map links are the Google Maps short links the client publishes for each address.
export interface Sto {
  slug: string;
  street: string;
  streetShort: string;
  address: string;
  tel: string;
  phone: string;
  rating: string;
  reviews: number;
  reviewsWord: string;
  maps: string;
}

export const stos: Sto[] = [
  {
    slug: "polova",
    street: "Польова, 57А",
    streetShort: "Польова",
    address: "м. Львів, вул. Польова, 57А",
    tel: "tel:+380957742332",
    phone: "095 774 23 32",
    rating: "4,7",
    reviews: 228,
    reviewsWord: "відгуків",
    maps: "https://maps.app.goo.gl/wZhFMkxCbEEY81wT6",
  },
  {
    slug: "kulparkivska",
    street: "Кульпарківська, 230",
    streetShort: "Кульпарківська",
    address: "м. Львів, вул. Кульпарківська, 230",
    tel: "tel:+380967742332",
    phone: "096 774 23 32",
    rating: "4,7",
    reviews: 75,
    reviewsWord: "відгуків",
    maps: "https://maps.app.goo.gl/JfBBGeQ3GjUhivPD7",
  },
  {
    slug: "oleny-pchilky",
    street: "Олени Пчілки, 3",
    streetShort: "Олени Пчілки",
    address: "м. Львів, вул. Олени Пчілки, 3",
    tel: "tel:+380637742332",
    phone: "063 774 23 32",
    rating: "4,7",
    reviews: 79,
    reviewsWord: "відгуків",
    maps: "https://maps.app.goo.gl/eEQ6oA6JyVyHxeH7A",
  },
];

export const telegram = "https://t.me/testautoservice_bot";
export const email = "fop.softavto@gmail.com";
export const instagram = "https://www.instagram.com/soft_avtocenter";
export const scheduleText = ["Пн–Пт 10:00–19:00", "Сб 10:00–15:00", "Нд вихідний"];

export const soon = "Розділ у розробці";

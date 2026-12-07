// Prices for work (без запчастин), source: veon/client.json → company.products_services.
// The row price «від …» is the lowest listed item of the direction.
export interface PriceItem { name: string; price: string; note?: string; }
export interface Direction { name: string; from: string; items: PriceItem[]; extra?: string; }

const n = " ";
export const directions: Direction[] = [
  {
    name: "Діагностика",
    from: `від 600${n}грн`,
    items: [
      { name: "Комп'ютерна діагностика", price: `600${n}грн` },
      { name: "Діагностика автомобіля", price: `від 600${n}грн` },
      { name: "Діагностика ходової на вібростенді", price: `1${n}200${n}грн` },
    ],
  },
  {
    name: "Ходова і кермо",
    from: `від 1${n}000${n}грн`,
    items: [
      { name: "3D геометрія коліс (розвал-сходження)", price: `1${n}000${n}грн` },
      { name: "Ремонт ходової", price: `від 1${n}150${n}грн` },
    ],
  },
  {
    name: "Двигун і трансмісія",
    from: `від 1${n}400${n}грн`,
    items: [
      { name: "Заміна масла в АКПП (часткова)", price: `від 1${n}400${n}грн` },
      { name: "Капітальний ремонт двигуна", price: `від 5${n}500${n}грн` },
      { name: "Заміна ременя ГРМ з роликами", price: `від 5${n}700${n}грн` },
      { name: "Заміна зчеплення", price: `від 7${n}500${n}грн` },
      { name: "Заміна ланцюга ГРМ", price: `від 9${n}300${n}грн` },
    ],
  },
  {
    name: "Гальма",
    from: `від 800${n}грн`,
    items: [
      { name: "Ремонт гальмівної системи", price: `від 800${n}грн` },
      { name: "Заміна передніх гальмівних колодок", price: `800${n}грн`, note: "за вісь" },
      { name: "Проточка гальмівних дисків", price: `2${n}000${n}грн`, note: "за вісь" },
    ],
  },
  {
    name: "Планове ТО",
    from: `від 650${n}грн`,
    items: [
      { name: "Заміна масла в двигуні з фільтром", price: `650${n}грн`, note: "робота" },
      { name: "ТО базове, комплекс", price: `1${n}300${n}грн`, note: `замість 1${n}470${n}грн` },
      { name: "ТО повне, комплекс", price: `3${n}300${n}грн` },
    ],
  },
  {
    name: "Автоелектрика",
    from: `від 2${n}900${n}грн`,
    items: [
      { name: "Програмування ключа", price: `від 2${n}900${n}грн` },
      { name: "Кодування блоків", price: `від 3${n}000${n}грн` },
    ],
  },
  {
    name: "Інші послуги",
    from: `від 950${n}грн`,
    items: [
      { name: "Заправка кондиціонера", price: `950${n}грн`, note: "робота, фреон окремо" },
      { name: "Передпродажний комплекс «Мінімальний»", price: `2${n}000${n}грн` },
      { name: "Передпродажний комплекс «Оптимальний»", price: `від 3${n}900${n}грн` },
      { name: "Передпродажний комплекс «Максимальний»", price: `від 5${n}200${n}грн` },
    ],
    extra: "Також видаляємо сажовий фільтр і встановлюємо додаткове обладнання.",
  },
];

export const brands = [
  "Audi", "Volkswagen", "Porsche", "Mercedes-Benz", "Land Rover", "BMW", "MINI",
  "Hyundai", "Ford", "Mazda", "Kia", "Škoda", "Nissan", "Toyota",
];

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";
import image7 from "../assets/image7.jpg";
import image8 from "../assets/image8.jpg";
import image9 from "../assets/image9.jpg";
import image10 from "../assets/image10.jpg";

import image13 from "../assets/image13.jpg";
import image14 from "../assets/image14.jpg";
import image15 from "../assets/image15.jpg";

import image17 from "../assets/image17.jpg";
import image19 from "../assets/image19.jpg";
import image20 from "../assets/image20.jpg";
import image21 from "../assets/image21.jpg";
import image22 from "../assets/image22.jpg";
import image23 from "../assets/image23.jpg";
import image24 from "../assets/image24.jpg";
import image25 from "../assets/image25.jpg";
import image26 from "../assets/image26.jpg";

import am1 from "../assets/am1.png";
import am2 from "../assets/am2.png";
import am3 from "../assets/am3.png";

import es1 from "../assets/es1.png";
import es2 from "../assets/es2.png";
import es3 from "../assets/es3.png";

import shot221459 from "../assets/Screenshot 2026-08-17 221459.png";
import shot221504 from "../assets/Screenshot 2026-08-17 221504.png";
import shot221509 from "../assets/Screenshot 2026-08-17 221509.png";
import shot221518 from "../assets/Screenshot 2026-08-17 221518.png";
import shot221532 from "../assets/Screenshot 2026-08-17 221532.png";
import shot221554 from "../assets/Screenshot 2026-08-17 221554.png";
import shot221559 from "../assets/Screenshot 2026-08-17 221559.png";
import shot221612 from "../assets/Screenshot 2026-08-17 221612.png";
import shot221617 from "../assets/Screenshot 2026-08-17 221617.png";
import shot221626 from "../assets/Screenshot 2026-08-17 221626.png";
import shot221642 from "../assets/Screenshot 2026-08-17 221642.png";
import shot221646 from "../assets/Screenshot 2026-08-17 221646.png";
import shot221656 from "../assets/Screenshot 2026-08-17 221656.png";
import shot221702 from "../assets/Screenshot 2026-08-17 221702.png";
import shot221715 from "../assets/Screenshot 2026-08-17 221715.png";
import shot221721 from "../assets/Screenshot 2026-08-17 221721.png";
import shot221727 from "../assets/Screenshot 2026-08-17 221727.png";
import shot221732 from "../assets/Screenshot 2026-08-17 221732.png";
import shot221738 from "../assets/Screenshot 2026-08-17 221738.png";
import shot221748 from "../assets/Screenshot 2026-08-17 221748.png";
import shot221758 from "../assets/Screenshot 2026-08-17 221758.png";
import shot221805 from "../assets/Screenshot 2026-08-17 221805.png";
import shot221811 from "../assets/Screenshot 2026-08-17 221811.png";
import shot221823 from "../assets/Screenshot 2026-08-17 221823.png";
import shot221831 from "../assets/Screenshot 2026-08-17 221831.png";
import shot221840 from "../assets/Screenshot 2026-08-17 221840.png";
import shot221852 from "../assets/Screenshot 2026-08-17 221852.png";
import shot221904 from "../assets/Screenshot 2026-08-17 221904.png";
import shot221937 from "../assets/Screenshot 2026-08-17 221937.png";
import shot221943 from "../assets/Screenshot 2026-08-17 221943.png";
import shot221948 from "../assets/Screenshot 2026-08-17 221948.png";
import shot221953 from "../assets/Screenshot 2026-08-17 221953.png";
import shot221958 from "../assets/Screenshot 2026-08-17 221958.png";
import shot222006 from "../assets/Screenshot 2026-08-17 222006.png";
import shot222011 from "../assets/Screenshot 2026-08-17 222011.png";
import shot222016 from "../assets/Screenshot 2026-08-17 222016.png";

const products = [
  // =========================
  // ESPRESSO
  // =========================

  {
    id: 1,
    name: "Classic Espresso",
    category: "Hot Coffee",
    price: 199,
    image: es1,
    featured: true,
    bestseller: true,
  },
  {
    id: 2,
    name: "Double Espresso",
    category: "Hot Coffee",
    price: 229,
    image: es2,
    featured: true,
    bestseller: false,
  },
  {
    id: 3,
    name: "Espresso Macchiato",
    category: "Hot Coffee",
    price: 249,
    image: es3,
    featured: true,
    bestseller: true,
  },
  {
    id: 4,
    name: "Rich Espresso",
    category: "Hot Coffee",
    price: 209,
    image: shot221612,
    featured: false,
    bestseller: false,
  },
  {
    id: 5,
    name: "Signature Espresso",
    category: "Hot Coffee",
    price: 219,
    image: shot221617,
    featured: false,
    bestseller: false,
  },

  // =========================
  // AMERICANO
  // =========================

  {
    id: 6,
    name: "Classic Americano",
    category: "Hot Coffee",
    price: 189,
    image: am1,
    featured: true,
    bestseller: true,
  },
  {
    id: 7,
    name: "Americano Classic",
    category: "Hot Coffee",
    price: 199,
    image: am2,
    featured: false,
    bestseller: false,
  },
  {
    id: 8,
    name: "Americano Signature",
    category: "Hot Coffee",
    price: 219,
    image: am3,
    featured: false,
    bestseller: false,
  },
  {
    id: 9,
    name: "Rich Black Americano",
    category: "Hot Coffee",
    price: 209,
    image: image5,
    featured: false,
    bestseller: false,
  },
  {
    id: 10,
    name: "House Americano",
    category: "Hot Coffee",
    price: 219,
    image: image10,
    featured: false,
    bestseller: false,
  },

  // =========================
  // CAPPUCCINO
  // =========================

  {
    id: 11,
    name: "Classic Cappuccino",
    category: "Hot Coffee",
    price: 249,
    image: image2,
    featured: true,
    bestseller: true,
  },
  {
    id: 12,
    name: "Creamy Cappuccino",
    category: "Hot Coffee",
    price: 259,
    image: shot221459,
    featured: true,
    bestseller: true,
  },
  {
    id: 13,
    name: "Cinnamon Cappuccino",
    category: "Hot Coffee",
    price: 269,
    image: shot221504,
    featured: false,
    bestseller: false,
  },
  {
    id: 14,
    name: "Classic Foam Cappuccino",
    category: "Hot Coffee",
    price: 259,
    image: shot221509,
    featured: false,
    bestseller: false,
  },
  {
    id: 15,
    name: "Cocoa Cappuccino",
    category: "Hot Coffee",
    price: 269,
    image: shot221518,
    featured: false,
    bestseller: true,
  },
  {
    id: 16,
    name: "Signature Cappuccino",
    category: "Hot Coffee",
    price: 279,
    image: image7,
    featured: true,
    bestseller: false,
  },

  // =========================
  // LATTE
  // =========================

  {
    id: 17,
    name: "Classic Latte",
    category: "Hot Coffee",
    price: 269,
    image: image3,
    featured: true,
    bestseller: true,
  },
  {
    id: 18,
    name: "Signature Latte",
    category: "Hot Coffee",
    price: 279,
    image: shot221823,
    featured: true,
    bestseller: false,
  },
  {
    id: 19,
    name: "Latte Art Special",
    category: "Hot Coffee",
    price: 289,
    image: shot221831,
    featured: true,
    bestseller: true,
  },
  {
    id: 20,
    name: "Creamy House Latte",
    category: "Hot Coffee",
    price: 279,
    image: shot221840,
    featured: false,
    bestseller: false,
  },
  {
    id: 21,
    name: "Classic Café Latte",
    category: "Hot Coffee",
    price: 269,
    image: shot221852,
    featured: false,
    bestseller: true,
  },
  {
    id: 22,
    name: "Velvet Latte",
    category: "Hot Coffee",
    price: 289,
    image: shot221904,
    featured: false,
    bestseller: false,
  },
  {
    id: 23,
    name: "Bloom Latte",
    category: "Hot Coffee",
    price: 299,
    image: shot221937,
    featured: true,
    bestseller: true,
  },
  {
    id: 24,
    name: "Classic White Latte",
    category: "Hot Coffee",
    price: 279,
    image: shot221943,
    featured: false,
    bestseller: false,
  },
  {
    id: 25,
    name: "Creamy Signature Latte",
    category: "Hot Coffee",
    price: 289,
    image: shot221948,
    featured: false,
    bestseller: true,
  },

  // =========================
  // MOCHA
  // =========================

  {
    id: 26,
    name: "Classic Mocha",
    category: "Hot Coffee",
    price: 299,
    image: image4,
    featured: true,
    bestseller: true,
  },
  {
    id: 27,
    name: "Chocolate Mocha",
    category: "Hot Coffee",
    price: 309,
    image: shot221532,
    featured: true,
    bestseller: true,
  },
  {
    id: 28,
    name: "Mocha Cream",
    category: "Hot Coffee",
    price: 319,
    image: shot221554,
    featured: false,
    bestseller: false,
  },
  {
    id: 29,
    name: "Chocolate Drizzle Mocha",
    category: "Hot Coffee",
    price: 329,
    image: shot221559,
    featured: true,
    bestseller: false,
  },

  // =========================
  // FLAT WHITE
  // =========================

  {
    id: 30,
    name: "Classic Flat White",
    category: "Hot Coffee",
    price: 279,
    image: image1,
    featured: true,
    bestseller: true,
  },
  {
    id: 31,
    name: "Velvet Flat White",
    category: "Hot Coffee",
    price: 289,
    image: image21,
    featured: false,
    bestseller: false,
  },
  {
    id: 32,
    name: "Signature Flat White",
    category: "Hot Coffee",
    price: 299,
    image: image22,
    featured: false,
    bestseller: true,
  },

  // =========================
  // MACCHIATO
  // =========================

  {
    id: 33,
    name: "Classic Macchiato",
    category: "Hot Coffee",
    price: 239,
    image: image6,
    featured: true,
    bestseller: true,
  },
  {
    id: 34,
    name: "Espresso Macchiato",
    category: "Hot Coffee",
    price: 249,
    image: shot221953,
    featured: true,
    bestseller: true,
  },
  {
    id: 35,
    name: "Caramel Macchiato",
    category: "Hot Coffee",
    price: 299,
    image: shot221738,
    featured: true,
    bestseller: true,
  },
  {
    id: 36,
    name: "Caramel Cream Macchiato",
    category: "Hot Coffee",
    price: 309,
    image: shot221748,
    featured: false,
    bestseller: true,
  },
  {
    id: 37,
    name: "Signature Macchiato",
    category: "Hot Coffee",
    price: 289,
    image: image20,
    featured: false,
    bestseller: false,
  },

  // =========================
  // VANILLA LATTE
  // =========================

  {
    id: 38,
    name: "Vanilla Latte",
    category: "Hot Coffee",
    price: 289,
    image: shot221758,
    featured: true,
    bestseller: true,
  },
  {
    id: 39,
    name: "Creamy Vanilla Latte",
    category: "Hot Coffee",
    price: 299,
    image: image21,
    featured: false,
    bestseller: true,
  },
  {
    id: 40,
    name: "Vanilla Bean Latte",
    category: "Hot Coffee",
    price: 309,
    image: image24,
    featured: false,
    bestseller: false,
  },

  // =========================
  // HAZELNUT LATTE
  // =========================

  {
    id: 41,
    name: "Hazelnut Latte",
    category: "Hot Coffee",
    price: 299,
    image: shot221805,
    featured: true,
    bestseller: true,
  },
  {
    id: 42,
    name: "Roasted Hazelnut Latte",
    category: "Hot Coffee",
    price: 309,
    image: image22,
    featured: true,
    bestseller: false,
  },
  {
    id: 43,
    name: "Hazelnut Cream Latte",
    category: "Hot Coffee",
    price: 319,
    image: shot221811,
    featured: false,
    bestseller: true,
  },

  // =========================
  // SPANISH LATTE
  // =========================

  {
    id: 44,
    name: "Spanish Latte",
    category: "Hot Coffee",
    price: 289,
    image: shot221612,
    featured: true,
    bestseller: true,
  },
  {
    id: 45,
    name: "Creamy Spanish Latte",
    category: "Hot Coffee",
    price: 299,
    image: shot221617,
    featured: false,
    bestseller: true,
  },
  {
    id: 46,
    name: "Signature Spanish Latte",
    category: "Hot Coffee",
    price: 309,
    image: shot221626,
    featured: true,
    bestseller: false,
  },

  // =========================
  // COLD BREW
  // =========================

  {
    id: 47,
    name: "Classic Cold Brew",
    category: "Cold Coffee",
    price: 259,
    image: image8,
    featured: true,
    bestseller: true,
  },
  {
    id: 48,
    name: "Smooth Cold Brew",
    category: "Cold Coffee",
    price: 269,
    image: shot221642,
    featured: false,
    bestseller: false,
  },
  {
    id: 49,
    name: "Cold Brew Classic",
    category: "Cold Coffee",
    price: 269,
    image: shot221646,
    featured: false,
    bestseller: true,
  },
  {
    id: 50,
    name: "Signature Cold Brew",
    category: "Cold Coffee",
    price: 279,
    image: shot221656,
    featured: true,
    bestseller: false,
  },
  {
    id: 51,
    name: "Iced Black Coffee",
    category: "Cold Coffee",
    price: 239,
    image: shot221702,
    featured: false,
    bestseller: false,
  },

  // =========================
  // ICED LATTE
  // =========================

  {
    id: 52,
    name: "Iced Latte",
    category: "Cold Coffee",
    price: 279,
    image: shot221715,
    featured: true,
    bestseller: true,
  },
  {
    id: 53,
    name: "Classic Iced Latte",
    category: "Cold Coffee",
    price: 279,
    image: shot221721,
    featured: false,
    bestseller: true,
  },
  {
    id: 54,
    name: "Creamy Iced Latte",
    category: "Cold Coffee",
    price: 289,
    image: shot221727,
    featured: true,
    bestseller: false,
  },
  {
    id: 55,
    name: "Iced Coffee Latte",
    category: "Cold Coffee",
    price: 289,
    image: shot221732,
    featured: false,
    bestseller: false,
  },
  {
    id: 56,
    name: "Signature Iced Latte",
    category: "Cold Coffee",
    price: 299,
    image: shot221852,
    featured: true,
    bestseller: true,
  },

  // =========================
  // CARAMEL ICED COFFEE
  // =========================

  {
    id: 57,
    name: "Iced Caramel Macchiato",
    category: "Cold Coffee",
    price: 319,
    image: shot221738,
    featured: true,
    bestseller: true,
  },
  {
    id: 58,
    name: "Caramel Iced Latte",
    category: "Cold Coffee",
    price: 309,
    image: shot221748,
    featured: true,
    bestseller: false,
  },
  {
    id: 59,
    name: "Caramel Cream Cold Coffee",
    category: "Cold Coffee",
    price: 319,
    image: shot221758,
    featured: false,
    bestseller: true,
  },

  // =========================
  // SPECIALTY COLD COFFEE
  // =========================

  {
    id: 60,
    name: "Iced Vanilla Latte",
    category: "Cold Coffee",
    price: 299,
    image: image25,
    featured: true,
    bestseller: true,
  },
  {
    id: 61,
    name: "Iced Hazelnut Latte",
    category: "Cold Coffee",
    price: 309,
    image: image26,
    featured: false,
    bestseller: true,
  },
  {
    id: 62,
    name: "Iced Spanish Latte",
    category: "Cold Coffee",
    price: 299,
    image: shot221840,
    featured: true,
    bestseller: true,
  },

  // =========================
  // AFFOGATO
  // =========================

  {
    id: 63,
    name: "Classic Affogato",
    category: "Coffee Dessert",
    price: 329,
    image: shot221958,
    featured: true,
    bestseller: true,
  },
  {
    id: 64,
    name: "Signature Affogato",
    category: "Coffee Dessert",
    price: 349,
    image: shot222006,
    featured: true,
    bestseller: true,
  },
  {
    id: 65,
    name: "Double Espresso Affogato",
    category: "Coffee Dessert",
    price: 359,
    image: shot222011,
    featured: false,
    bestseller: true,
  },
  {
    id: 66,
    name: "Creamy Affogato",
    category: "Coffee Dessert",
    price: 349,
    image: shot222016,
    featured: true,
    bestseller: false,
  },
  {
    id: 67,
    name: "Classic Coffee Affogato",
    category: "Coffee Dessert",
    price: 339,
    image: image14,
    featured: false,
    bestseller: false,
  },

  // =========================
  // ADDITIONAL COFFEE SPECIALS
  // =========================

  {
    id: 68,
    name: "Brew & Bloom Special",
    category: "Hot Coffee",
    price: 299,
    image: image19,
    featured: true,
    bestseller: true,
  },
  {
    id: 69,
    name: "House Coffee",
    category: "Hot Coffee",
    price: 219,
    image: image13,
    featured: false,
    bestseller: false,
  },
  {
    id: 70,
    name: "Classic Brew",
    category: "Hot Coffee",
    price: 199,
    image: image15,
    featured: false,
    bestseller: false,
  },
];

export default products;
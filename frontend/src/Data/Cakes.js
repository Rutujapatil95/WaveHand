const baseCakes = [
  {
    id: "1",
    name: "Yummilicious Chocolate Cake",
    price: 529,
    image: "/images/chocolate.jpg",
    description: "Rich chocolate cake made with premium cocoa",
    weight: "1 Kg",
    flavour: "Chocolate",
  },
  {
    id: "2",
    name: "Butterscotch Flavorsome Cake",
    price: 569,
    image: "/images/butterscotch.jpg",
    description: "Crunchy butterscotch with creamy layers",
    weight: "1 Kg",
    flavour: "Butterscotch",
  },
  {
    id: "3",
    name: "Delicious Black Forest Cake",
    price: 529,
    image: "/images/blackforest.jpg",
    description: "Classic black forest with cherries",
    weight: "1 Kg",
    flavour: "Black Forest",
  },
  {
    id: "4",
    name: "Delicious Pineapple Cake",
    price: 579,
    image: "/images/pineapple.jpg",
    description: "Fresh pineapple cream cake",
    weight: "1 Kg",
    flavour: "Pineapple",
  }
];

// 🔁 make 20 cakes
const cakes = Array.from({ length: 20 }, (_, i) => ({
  ...baseCakes[i % 4],
  id: String(i + 1)
}));

export default cakes;

export type Product = {
  id: number;
  name: string;
  price: number;
  department: string;
  image: string;
  description: string;
  seller: string;
  stock: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Fresh Apples",
    price: 3.99,
    department: "groceries",
    image: "/products/groceries/apples.png",
    description: "Fresh and delicious apples.",
    seller: "Shasha Store",
    stock: 50,
  },
  {
    id: 2,
    name: "Bananas",
    price: 1.99,
    department: "groceries",
    image: "/products/groceries/bananas.png",
    description: "Fresh yellow bananas.",
    seller: "Shasha Store",
    stock: 40,
  },
  {
    id: 3,
    name: "Women's T-Shirt",
    price: 14.99,
    department: "fashion",
    image: "/products/fashion/tshirts.png",
    description: "Comfortable everyday T-shirt.",
    seller: "Shasha Store",
    stock: 30,
  },
];
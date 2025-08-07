interface Product {
  id: string;
  name: string;
  price: number;
  category: {
    id: string;
    name: string;
  };
  discount?: number;
}

let listProduct: Product[] = [
  {
    id: "1",
    name: "áo sơ mi",
    price: 300.0,
    category: {
      id: "st12",
      name: "Thời trang",
    },
    discount: 10,
  },
  {
    id: "2",
    name: "áo khoác",
    price: 500.0,
    category: {
      id: "st13",
      name: "Thời trang",
    },
  },
  {
    id: "3",
    name: "áo phông",
    price: 200.0,
    category: {
      id: "st14",
      name: "Thời trang",
    },
    discount: 20,
  },
];

let getFinalPrice = (product: Product): number => {
  if (product.discount !== undefined) {
    return product.price * (1 - product.discount / 100);
  }
  return product.price;
};

let printProductInfo = (product: Product) => {
  console.log(`
    Tên: ${product.name}
    Giá gốc: ${product.price}
    Giá sau giảm: ${getFinalPrice(product)}
    Danh mục: ${product.category.name}`);
};

printProductInfo(listProduct[0]);
var listProduct = [
  {
    id: "1",
    name: "áo sơ mi",
    price: 320.0,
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
var getFinalPrice = function (product) {
  if (product.discount !== undefined) {
    return product.price * (1 - product.discount / 100);
  }
  return product.price;
};
var printProductInfo = function (product) {
  console.log(
    "\n    T\u00EAn: "
      .concat(product.name, "\n    Gi\u00E1 g\u1ED1c: ")
      .concat(product.price, "\n    Gi\u00E1 sau gi\u1EA3m: ")
      .concat(getFinalPrice(product), "\n    Danh m\u1EE5c: ")
      .concat(product.category.name)
  );
};
printProductInfo(listProduct[0]);

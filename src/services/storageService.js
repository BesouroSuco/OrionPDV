const STORAGE_KEYS = {
  PRODUCTS: 'orion_pdv_products_v1',
  SALES: 'orion_pdv_sales_v1',
  OPERATOR: 'orion_pdv_operator_v1',
};

const INITIAL_PRODUCTS = [
  { id: 1, code: '7891001', name: 'Café Torrado 500g', price: 18.90, stock: 25 },
  { id: 2, code: '7891002', name: 'Arroz Branco Tipo 1 5kg', price: 27.50, stock: 15 },
  { id: 3, code: '7891003', name: 'Açúcar Cristal 1kg', price: 4.80, stock: 40 },
  { id: 4, code: '7891004', name: 'Óleo de Soja 900ml', price: 7.20, stock: 30 },
  { id: 5, code: '7891005', name: 'Leite Integral 1L', price: 5.40, stock: 3 },
];

export const storageService = {
  getProducts() {
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(raw);
  },

  saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  getSales() {
    const raw = localStorage.getItem(STORAGE_KEYS.SALES);
    return raw ? JSON.parse(raw) : [];
  },

  saveSales(sales) {
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
  },

  getOperator() {
    const raw = localStorage.getItem(STORAGE_KEYS.OPERATOR);
    return raw ? JSON.parse(raw) : null;
  },

  saveOperator(operator) {
    if (!operator) {
      localStorage.removeItem(STORAGE_KEYS.OPERATOR);
    } else {
      localStorage.setItem(STORAGE_KEYS.OPERATOR, JSON.stringify(operator));
    }
  },

  resetDemoData() {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify([]));
    return { products: INITIAL_PRODUCTS, sales: [] };
  },
};
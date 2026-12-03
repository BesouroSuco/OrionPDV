import { useEffect, useState } from 'react';
import LoginScreen from './components/LoginScreen';
import ProductsTab from './components/ProductsTab';
import PosTab from './components/PosTab';
import SalesHistoryTab from './components/SalesHistoryTab';
import { storageService } from './services/storageService';
import './index.css';

export default function App() {
  const [operator, setOperator] = useState(() => storageService.getOperator());
  const [products, setProducts] = useState(() => storageService.getProducts());
  const [sales, setSales] = useState(() => storageService.getSales());
  const [activeTab, setActiveTab] = useState('pos');

  useEffect(() => {
    storageService.saveProducts(products);
  }, [products]);

  useEffect(() => {
    storageService.saveSales(sales);
  }, [sales]);

  const handleLogin = (op) => {
    storageService.saveOperator(op);
    setOperator(op);
  };

  const handleLogout = () => {
    storageService.saveOperator(null);
    setOperator(null);
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateStock = (productId, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const handleSetStock = (productId, newStock) => {
    const safeStock = Math.max(0, Number.isNaN(Number(newStock)) ? 0 : Math.floor(Number(newStock)));
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: safeStock } : p))
    );
  };

  const handleFinalizeSale = (saleRecord) => {
    setSales((prev) => [saleRecord, ...prev]);
    setProducts((prev) =>
      prev.map((product) => {
        const soldItem = saleRecord.items.find((i) => i.productId === product.id);
        if (!soldItem) return product;
        return {
          ...product,
          stock: Math.max(0, product.stock - soldItem.quantity),
        };
      })
    );
  };

  const handleCancelSale = (saleId) => {
    const targetSale = sales.find((s) => s.id === saleId);
    if (!targetSale || targetSale.status === 'CANCELADA') return;

    setSales((prev) =>
      prev.map((s) => (s.id === saleId ? { ...s, status: 'CANCELADA' } : s))
    );

    setProducts((prev) =>
      prev.map((product) => {
        const soldItem = targetSale.items.find((i) => i.productId === product.id);
        if (!soldItem) return product;
        return {
          ...product,
          stock: product.stock + soldItem.quantity,
        };
      })
    );
  };

  const handleResetDemo = () => {
    const reset = storageService.resetDemoData();
    setProducts(reset.products);
    setSales(reset.sales);
  };

  if (!operator) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="brand-badge">ORION PDV</span>
          <span className="operator-info">
            {operator.register} • <strong>{operator.name}</strong>
          </span>
        </div>

        <nav className="nav-tabs">
          <button
            type="button"
            className={activeTab === 'pos' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('pos')}
          >
            Frente de Caixa
          </button>
          <button
            type="button"
            className={activeTab === 'products' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('products')}
          >
            Produtos & Estoque
          </button>
          <button
            type="button"
            className={activeTab === 'sales' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('sales')}
          >
            Vendas ({sales.length})
          </button>
        </nav>

        <button type="button" className="btn-secondary" onClick={handleLogout}>
          Fechar Caixa
        </button>
      </header>

      <main className="main-content">
        {activeTab === 'pos' && (
          <PosTab
            products={products}
            operator={operator}
            onFinalizeSale={handleFinalizeSale}
          />
        )}
        {activeTab === 'products' && (
          <ProductsTab
            products={products}
            onAddProduct={handleAddProduct}
            onUpdateStock={handleUpdateStock}
            onSetStock={handleSetStock}
          />
        )}
        {activeTab === 'sales' && (
          <SalesHistoryTab
            sales={sales}
            onResetDemo={handleResetDemo}
            onCancelSale={handleCancelSale}
          />
        )}
      </main>
    </div>
  );
}
import { useState } from 'react';

export default function ProductsTab({ products, onAddProduct, onUpdateStock }) {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedCode = code.trim();
    const trimmedName = name.trim();
    const numericPrice = parseFloat(String(price).replace(',', '.'));
    const numericStock = parseInt(stock, 10);

    if (!trimmedCode || !trimmedName) {
      setFeedback({ type: 'error', text: 'Preencha o código e o nome do produto.' });
      return;
    }

    if (products.some((p) => p.code.toLowerCase() === trimmedCode.toLowerCase())) {
      setFeedback({ type: 'error', text: 'Já existe um produto cadastrado com este código.' });
      return;
    }

    if (isNaN(numericPrice) || numericPrice <= 0) {
      setFeedback({ type: 'error', text: 'Informe um preço válido maior que zero.' });
      return;
    }

    if (isNaN(numericStock) || numericStock < 0) {
      setFeedback({ type: 'error', text: 'O estoque inicial não pode ser negativo.' });
      return;
    }

    onAddProduct({
      id: Date.now(),
      code: trimmedCode,
      name: trimmedName,
      price: Number(numericPrice.toFixed(2)),
      stock: numericStock,
    });

    setCode('');
    setName('');
    setPrice('');
    setStock('');
    setFeedback({ type: 'success', text: 'Produto cadastrado com sucesso!' });
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="panel-grid">
      <section className="card">
        <h2>Novo Produto</h2>
        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Código / EAN
            <input
              type="text"
              placeholder="Ex.: 7891006"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </label>

          <label>
            Descrição do Produto
            <input
              type="text"
              placeholder="Ex.: Feijão Carioca 1kg"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <div className="row-2">
            <label>
              Preço Unitário (R$)
              <input
                type="number"
                step="0.01"
                placeholder="0,00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>

            <label>
              Estoque Inicial
              <input
                type="number"
                placeholder="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </label>
          </div>

          {feedback.text && (
            <div className={feedback.type === 'error' ? 'alert-error' : 'alert-success'}>
              {feedback.text}
            </div>
          )}

          <button type="submit" className="btn-primary">
            Cadastrar Produto
          </button>
        </form>
      </section>

      <section className="card">
        <div className="card-header-row">
          <h2>Catálogo e Estoque ({filteredProducts.length})</h2>
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por nome ou código..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Produto</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Repor</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td><code>{product.code}</code></td>
                  <td>{product.name}</td>
                  <td>R$ {product.price.toFixed(2)}</td>
                  <td>
                    <span className={product.stock <= 3 ? 'badge-low' : 'badge-ok'}>
                      {product.stock} un.
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-small"
                      onClick={() => onUpdateStock(product.id, 5)}
                    >
                      +5
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-cell">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
import { useState } from 'react';

export default function PosTab({ products, operator, onFinalizeSale }) {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [discountType, setDiscountType] = useState('percent');
  const [discountValue, setDiscountValue] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [amountPaid, setAmountPaid] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const availableProducts = products.filter(
    (p) =>
      p.stock > 0 &&
      (p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.code.toLowerCase().includes(query.toLowerCase()))
  );

  const handleAddToCart = (product) => {
    setFeedback({ type: '', text: '' });
    const existing = cart.find((item) => item.productId === product.id);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty + 1 > product.stock) {
      setFeedback({
        type: 'error',
        text: `Estoque insuficiente para "${product.name}". Disponível: ${product.stock} un.`,
      });
      return false;
    }

    if (existing) {
      setCart(
        cart.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: Number(((item.quantity + 1) * item.unitPrice).toFixed(2)),
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          productId: product.id,
          code: product.code,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
          subtotal: product.price,
        },
      ]);
    }
    return true;
  };

  const handleBarcodeEnter = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return;

    const exactMatch = products.find(
      (p) => p.code.toLowerCase() === trimmed
    );

    if (!exactMatch) {
      setFeedback({
        type: 'error',
        text: `Nenhum produto encontrado com o código "${query.trim()}".`,
      });
      return;
    }

    if (exactMatch.stock <= 0) {
      setFeedback({
        type: 'error',
        text: `Produto "${exactMatch.name}" está sem estoque disponível.`,
      });
      return;
    }

    const added = handleAddToCart(exactMatch);
    if (added) {
      setQuery('');
    }
  };

  const handleChangeQty = (productId, delta) => {
    setFeedback({ type: '', text: '' });
    const product = products.find((p) => p.id === productId);
    const item = cart.find((i) => i.productId === productId);
    if (!item || !product) return;

    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      const nextCart = cart.filter((i) => i.productId !== productId);
      setCart(nextCart);
      if (nextCart.length === 0) {
        setDiscountValue('');
      }
      return;
    }

    if (nextQty > product.stock) {
      setFeedback({
        type: 'error',
        text: `Limite de estoque atingido (${product.stock} un.) para ${product.name}.`,
      });
      return;
    }

    setCart(
      cart.map((i) =>
        i.productId === productId
          ? {
              ...i,
              quantity: nextQty,
              subtotal: Number((nextQty * i.unitPrice).toFixed(2)),
            }
          : i
      )
    );
  };

  const subtotal = Number(
    cart.reduce((acc, item) => acc + item.subtotal, 0).toFixed(2)
  );

  const numericDiscountInput = parseFloat(String(discountValue).replace(',', '.'));
  const hasDiscountInput =
    String(discountValue).trim() !== '' && !isNaN(numericDiscountInput);

  const isNegativeDiscount = hasDiscountInput && numericDiscountInput < 0;
  const isOverPercentDiscount =
    discountType === 'percent' && hasDiscountInput && numericDiscountInput > 100;
  const isOverAmountDiscount =
    discountType === 'amount' && hasDiscountInput && numericDiscountInput > subtotal;

  const rawDiscount = (() => {
    if (cart.length === 0 || !hasDiscountInput || numericDiscountInput <= 0) {
      return 0;
    }
    if (discountType === 'percent') {
      const clampedPct = Math.min(100, numericDiscountInput);
      return Number(((subtotal * clampedPct) / 100).toFixed(2));
    }
    return Number(Math.min(subtotal, numericDiscountInput).toFixed(2));
  })();

  const discount = Number(Math.min(subtotal, rawDiscount).toFixed(2));
  const total = Number(Math.max(0, subtotal - discount).toFixed(2));

  const numericPaid = parseFloat(String(amountPaid).replace(',', '.'));
  const change =
    paymentMethod === 'Dinheiro' && !isNaN(numericPaid) && numericPaid >= total
      ? Number((numericPaid - total).toFixed(2))
      : 0;

  const handleCheckout = () => {
    if (cart.length === 0) {
      setFeedback({ type: 'error', text: 'Adicione pelo menos um item ao carrinho.' });
      return;
    }

    if (isNegativeDiscount) {
      setFeedback({ type: 'error', text: 'O desconto não pode ser negativo.' });
      return;
    }

    if (isOverPercentDiscount) {
      setFeedback({
        type: 'error',
        text: 'O desconto percentual não pode ser maior que 100%.',
      });
      return;
    }

    if (isOverAmountDiscount) {
      setFeedback({
        type: 'error',
        text: `O desconto (R$ ${numericDiscountInput.toFixed(2)}) não pode ultrapassar o subtotal (R$ ${subtotal.toFixed(2)}).`,
      });
      return;
    }

    if (paymentMethod === 'Dinheiro') {
      if (isNaN(numericPaid) || numericPaid < total) {
        setFeedback({
          type: 'error',
          text: 'Valor pago em dinheiro é insuficiente para concluir a venda.',
        });
        return;
      }
    }

    const saleRecord = {
      id: `VND-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString('pt-BR'),
      operatorName: operator?.name || 'Operador',
      registerNumber: operator?.register || 'CAIXA-01',
      status: 'ATIVA',
      items: cart,
      subtotal,
      discount,
      discountType,
      discountInput: hasDiscountInput ? Number(numericDiscountInput.toFixed(2)) : 0,
      total,
      paymentMethod,
      amountPaid: paymentMethod === 'Dinheiro' ? Number(numericPaid.toFixed(2)) : total,
      change: paymentMethod === 'Dinheiro' ? change : 0,
    };

    onFinalizeSale(saleRecord);
    setCart([]);
    setDiscountValue('');
    setAmountPaid('');
    setFeedback({
      type: 'success',
      text: `Venda ${saleRecord.id} concluída! Total: R$ ${total.toFixed(2)}${
        discount > 0 ? ` (Desc.: R$ ${discount.toFixed(2)})` : ''
      }${paymentMethod === 'Dinheiro' ? ` | Troco: R$ ${change.toFixed(2)}` : ''}`,
    });
  };

  return (
    <div className="pos-grid">
      <section className="card">
        <div className="card-header-row">
          <h2>Itens Disponíveis</h2>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="text"
              className="search-input"
              placeholder="Código + Enter ou nome..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleBarcodeEnter}
              autoFocus
            />
            {query && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setQuery('')}
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        <div className="product-cards">
          {availableProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              className="product-tile"
              onClick={() => handleAddToCart(product)}
            >
              <span className="tile-code">{product.code}</span>
              <strong className="tile-name">{product.name}</strong>
              <span className="tile-price">R$ {product.price.toFixed(2)}</span>
              <span className="tile-stock">Estoque: {product.stock}</span>
            </button>
          ))}
          {availableProducts.length === 0 && (
            <p className="empty-cell">Nenhum produto disponível com esse filtro.</p>
          )}
        </div>
      </section>

      <section className="card">
        <h2>Cupom / Carrinho</h2>

        {cart.length === 0 ? (
          <p className="empty-cell">Carrinho vazio. Clique em um produto ou bip o código.</p>
        ) : (
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.productId} className="cart-row">
                <div>
                  <strong>{item.name}</strong>
                  <div className="muted">
                    {item.quantity} x R$ {item.unitPrice.toFixed(2)}
                  </div>
                </div>
                <div className="cart-actions">
                  <button
                    type="button"
                    className="btn-small"
                    onClick={() => handleChangeQty(item.productId, -1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    className="btn-small"
                    onClick={() => handleChangeQty(item.productId, 1)}
                  >
                    +
                  </button>
                  <strong className="cart-subtotal">R$ {item.subtotal.toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="checkout-box">
          <div className="total-line">
            <span>Subtotal</span>
            <span>R$ {subtotal.toFixed(2)}</span>
          </div>

          <div className="row-2">
            <label>
              Tipo de Desconto
              <select
                value={discountType}
                onChange={(e) => {
                  setDiscountType(e.target.value);
                  setFeedback({ type: '', text: '' });
                }}
              >
                <option value="percent">Percentual (%)</option>
                <option value="amount">Valor (R$)</option>
              </select>
            </label>

            <label>
              {discountType === 'percent' ? 'Desconto (%)' : 'Desconto (R$)'}
              <input
                type="number"
                step={discountType === 'percent' ? '1' : '0.01'}
                min="0"
                max={discountType === 'percent' ? '100' : String(subtotal)}
                placeholder={discountType === 'percent' ? '0%' : '0,00'}
                value={discountValue}
                onChange={(e) => {
                  setDiscountValue(e.target.value);
                  setFeedback({ type: '', text: '' });
                }}
              />
            </label>
          </div>

          {discountValue !== '' && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setDiscountValue('');
                setFeedback({ type: '', text: '' });
              }}
            >
              Limpar desconto
            </button>
          )}

          {discount > 0 && (
            <div className="total-line">
              <span>
                Desconto{' '}
                {discountType === 'percent' && hasDiscountInput
                  ? `(${numericDiscountInput}%)`
                  : ''}
              </span>
              <span>- R$ {discount.toFixed(2)}</span>
            </div>
          )}

          <div className="total-line">
            <span>Total a Pagar</span>
            <strong>R$ {total.toFixed(2)}</strong>
          </div>

          <label className="full-label">
            Forma de Pagamento
            <select
              value={paymentMethod}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
                setFeedback({ type: '', text: '' });
              }}
            >
              <option value="PIX">PIX</option>
              <option value="Dinheiro">Dinheiro</option>
              <option value="Cartão Débito/Crédito">Cartão Débito/Crédito</option>
            </select>
          </label>

          {paymentMethod === 'Dinheiro' && (
            <div className="cash-box">
              <label className="full-label">
                Valor Recebido (R$)
                <input
                  type="number"
                  step="0.01"
                  placeholder="0,00"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                />
              </label>
              <div className="change-line">
                <span>Troco:</span>
                <strong>R$ {change.toFixed(2)}</strong>
              </div>
            </div>
          )}

          {feedback.text && (
            <div className={feedback.type === 'error' ? 'alert-error' : 'alert-success'}>
              {feedback.text}
            </div>
          )}

          <button type="button" className="btn-primary" onClick={handleCheckout}>
            Finalizar Venda
          </button>
        </div>
      </section>
    </div>
  );
}
import { useState } from 'react';

export default function SalesHistoryTab({ sales, onResetDemo }) {
  const [selectedSale, setSelectedSale] = useState(null);

  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);

  return (
    <div className="panel-grid">
      <section className="card">
        <div className="card-header-row">
          <div>
            <h2>Histórico de Vendas ({sales.length})</h2>
            <p className="muted">
              Faturamento acumulado: <strong>R$ {totalRevenue.toFixed(2)}</strong>
            </p>
          </div>

          <button type="button" className="btn-secondary" onClick={onResetDemo}>
            Resetar Dados Demo
          </button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Venda</th>
                <th>Data/Hora</th>
                <th>Pagamento</th>
                <th>Total</th>
                <th>Detalhes</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id}>
                  <td><code>{sale.id}</code></td>
                  <td>{sale.date}</td>
                  <td>{sale.paymentMethod}</td>
                  <td><strong>R$ {sale.total.toFixed(2)}</strong></td>
                  <td>
                    <button
                      type="button"
                      className="btn-small"
                      onClick={() => setSelectedSale(sale)}
                    >
                      Ver itens
                    </button>
                  </td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-cell">
                    Nenhuma venda registrada ainda. Vá em Frente de Caixa para testar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2>Comprovante / Detalhes da Venda</h2>
        {!selectedSale ? (
          <p className="empty-cell">
            Selecione uma venda ao lado para conferir os itens e valores.
          </p>
        ) : (
          <div className="receipt-box">
            <div className="receipt-header">
              <strong>ORION PDV — COMPROVANTE</strong>
              <span>Código: {selectedSale.id}</span>
              <span>Data: {selectedSale.date}</span>
              <span>Pagamento: {selectedSale.paymentMethod}</span>
            </div>

            <ul className="receipt-items">
              {selectedSale.items.map((item) => (
                <li key={item.productId}>
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <strong>R$ {item.subtotal.toFixed(2)}</strong>
                </li>
              ))}
            </ul>

            <div className="receipt-totals">
              <div>
                <span>Total:</span>
                <strong>R$ {selectedSale.total.toFixed(2)}</strong>
              </div>
              <div>
                <span>Valor Pago:</span>
                <span>R$ {selectedSale.amountPaid.toFixed(2)}</span>
              </div>
              <div>
                <span>Troco:</span>
                <span>R$ {selectedSale.change.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
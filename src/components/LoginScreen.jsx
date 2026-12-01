import { useState } from 'react';

export default function LoginScreen({ onLogin }) {
  const [operatorName, setOperatorName] = useState('');
  const [registerNumber, setRegisterNumber] = useState('CAIXA-01');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = operatorName.trim();
    if (trimmedName.length < 2) {
      setError('Informe o nome do operador (mínimo 2 caracteres).');
      return;
    }
    setError('');
    onLogin({
      name: trimmedName,
      register: registerNumber,
      openedAt: new Date().toLocaleString('pt-BR'),
    });
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="brand-badge">ORION PDV</div>
        <h1>Abertura de Caixa</h1>
        <p className="subtitle">Identifique o operador para iniciar as vendas</p>

        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Nome do Operador
            <input
              type="text"
              placeholder="Ex.: Luis Antonio"
              value={operatorName}
              onChange={(e) => setOperatorName(e.target.value)}
              autoFocus
            />
          </label>

          <label>
            Terminal / Caixa
            <select
              value={registerNumber}
              onChange={(e) => setRegisterNumber(e.target.value)}
            >
              <option value="CAIXA-01">CAIXA-01 (Principal)</option>
              <option value="CAIXA-02">CAIXA-02 (Rápido)</option>
            </select>
          </label>

          {error && <div className="alert-error">{error}</div>}

          <button type="submit" className="btn-primary">
            Abrir Frente de Caixa
          </button>
        </form>
      </div>
    </div>
  );
}
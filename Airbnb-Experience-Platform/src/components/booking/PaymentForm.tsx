type Payment = {
  cardNumber: string;
  expiry: string;
  cvc: string;
};

type PaymentFormProps = {
  payment: Payment;
  onChange: (nextPayment: Payment) => void;
};

export default function PaymentForm({ payment, onChange }: PaymentFormProps) {
  return (
    <div style={{ marginTop: 12 }}>
      <h3>Payment (demo)</h3>

      <label className="label">Card number</label>
      <input
        className="input"
        value={payment.cardNumber}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange({ ...payment, cardNumber: e.target.value })
        }
        placeholder="4242 4242 4242 4242"
      />

      <div className="row" style={{ gap: 12, marginTop: 12 }}>
        <div style={{ flex: 1 }}>
          <label className="label">Expiry</label>
          <input
            className="input"
            value={payment.expiry}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange({ ...payment, expiry: e.target.value })
            }
            placeholder="MM/YY"
          />
        </div>

        <div style={{ flex: 1 }}>
          <label className="label">CVC</label>
          <input
            className="input"
            value={payment.cvc}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange({ ...payment, cvc: e.target.value })
            }
            placeholder="123"
          />
        </div>
      </div>
    </div>
  );
}

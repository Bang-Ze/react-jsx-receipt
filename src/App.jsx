import "./App.css";

const items = [
  { name: "Iced Latte", quantity: 2, price: 3.5 },
  { name: "Croissant", quantity: 1, price: 2.75 },
  { name: "Blueberry Muffin", quantity: 2, price: 2.25 },
];

const taxRate = 0.08;

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function App() {
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <main className="page">
      <article className="receipt">
        <header className="receipt-header">
          <p className="eyebrow">Freshly brewed, just for you</p>
          <h1>Corner Café</h1>
          <p>24 Market Street · Phnom Penh</p>
        </header>

        <div className="receipt-meta">
          <span>RECEIPT</span>
          <time dateTime="2026-12-14">December 14, 2026</time>
        </div>

        <section aria-label="Items purchased">
          <div className="items-heading">
            <span>ITEM</span>
            <span>AMOUNT</span>
          </div>

          <ul className="item-list">
            {items.map((item) => (
              <li className="item" key={item.name}>
                <div>
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">
                    {item.quantity} × {formatMoney(item.price)}
                  </span>
                </div>
                <span className="item-price">
                  {formatMoney(item.quantity * item.price)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="totals" aria-label="Receipt totals">
          <div className="total-row">
            <span>Subtotal</span>
            <span>{formatMoney(subtotal)}</span>
          </div>
          <div className="total-row">
            <span>Tax ({(taxRate * 100).toFixed(0)}%)</span>
            <span>{formatMoney(tax)}</span>
          </div>
          <div className="total-row grand-total">
            <span>Total</span>
            <span>{formatMoney(total)}</span>
          </div>
        </section>

        <footer className="receipt-footer">
          <p>Thank you for stopping by!</p>
          <span>We hope to see you again soon.</span>
        </footer>
      </article>
    </main>
  );
}

export default App;
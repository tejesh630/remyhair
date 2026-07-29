import { useState } from "react";

const GENDER_OPTIONS = ["Women", "Men"];

function WholesellerPanel({
  budget,
  onBudgetChange,
  deals,
  onAddDeal,
  onRemoveDeal,
  wholesellerCart,
  spent,
  remaining,
  onTransferToMainCart,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
}) {
  const [dealCategory, setDealCategory] = useState("Women");
  const [dealQuantity, setDealQuantity] = useState("");
  const [dealError, setDealError] = useState("");

  const handleAddDeal = () => {
    const qty = parseInt(dealQuantity, 10);
    if (!qty || qty < 1) {
      setDealError("Enter a valid quantity");
      return;
    }
    const exists = deals.find((d) => d.category === dealCategory);
    if (exists) {
      setDealError("Deal for this category already exists. Remove it first.");
      return;
    }
    onAddDeal(dealCategory, qty);
    setDealQuantity("");
    setDealError("");
  };

  const budgetPercent = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const isOverBudget = spent > budget;
  const totalItems = wholesellerCart.reduce((s, i) => s + i.quantity, 0);

  const getDealProgress = (deal) => {
    const added = wholesellerCart
      .filter((item) => item.gender === deal.category)
      .reduce((s, i) => s + i.quantity, 0);
    return { added, target: deal.target, percent: Math.min((added / deal.target) * 100, 100) };
  };

  return (
    <div className="wholeseller-panel">
      <div className="wholeseller-panel-inner">
        <div className="wholeseller-top">
          <div className="wholeseller-budget-section">
            <div className="budget-header">
              <h3>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                </svg>
                Wholeseller Budget
              </h3>
              <button className="wholeseller-close-btn" onClick={onClose}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Exit Wholeseller
              </button>
            </div>

            <div className="budget-input-row">
              <label>Set Budget ($)</label>
              <input
                type="number"
                className="budget-input"
                min="100"
                step="100"
                value={budget}
                onChange={(e) => onBudgetChange(Number(e.target.value))}
              />
            </div>

            <div className={`budget-bar-wrap ${isOverBudget ? "over-budget" : budgetPercent >= 80 ? "warn" : ""}`}>
              <div className="budget-bar-track">
                <div className="budget-bar-fill" style={{ width: `${budgetPercent}%` }} />
              </div>
              <div className="budget-bar-labels">
                <span>Budget: <strong>${budget.toFixed(2)}</strong></span>
                <span>Spent: <strong>${spent.toFixed(2)}</strong></span>
                <span className={isOverBudget ? "remaining-over" : ""}>
                  Remaining: <strong>${remaining.toFixed(2)}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="deal-builder-section">
            <h3>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
              Combinational Deals
            </h3>
            <p className="deal-hint">Set targets for each category. Track progress as you add products.</p>
            <div className="deal-form">
              <select
                className="deal-category-select"
                value={dealCategory}
                onChange={(e) => setDealCategory(e.target.value)}
              >
                {GENDER_OPTIONS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <input
                type="number"
                className="deal-quantity-input"
                placeholder="Qty"
                min="1"
                value={dealQuantity}
                onChange={(e) => {
                  setDealQuantity(e.target.value);
                  setDealError("");
                }}
              />
              <button className="deal-add-btn" onClick={handleAddDeal}>Add</button>
            </div>
            {dealError && <p className="deal-error">{dealError}</p>}

            {deals.length > 0 && (
              <div className="deal-list">
                {deals.map((deal, i) => {
                  const progress = getDealProgress(deal);
                  return (
                    <div key={i} className="deal-card">
                      <div className="deal-card-top">
                        <span className="deal-card-category">{deal.category}</span>
                        <button className="deal-remove-btn" onClick={() => onRemoveDeal(i)}>
                          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                      <div className="deal-card-progress">
                        <div className="deal-progress-bar">
                          <div
                            className={`deal-progress-fill ${progress.percent >= 100 ? "complete" : ""}`}
                            style={{ width: `${progress.percent}%` }}
                          />
                        </div>
                        <span className="deal-progress-text">
                          {progress.added}/{progress.target} products
                          {progress.percent >= 100 && <span className="deal-complete-badge">Done</span>}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {wholesellerCart.length > 0 && (
          <div className="wholeseller-items-section">
            <div className="wholeseller-items-header">
              <h3>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Wholeseller Cart
                <span className="wholeseller-items-count">{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
              </h3>
              <span className="wholeseller-items-total">${spent.toFixed(2)}</span>
            </div>
            <div className="wholeseller-items-list">
              {wholesellerCart.map((item) => (
                <div key={item.id} className="wholeseller-item">
                  <img src={item.image} alt={item.name} className="wholeseller-item-image" />
                  <div className="wholeseller-item-details">
                    <div className="wholeseller-item-top">
                      <span className="wholeseller-item-category">{item.gender} &middot; {item.category}</span>
                      <button className="wholeseller-item-remove" onClick={() => onRemoveItem(item.id)}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                    <h4 className="wholeseller-item-name">{item.name}</h4>
                    <div className="wholeseller-item-bottom">
                      <div className="wholeseller-qty-controls">
                        <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>&minus;</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <span className="wholeseller-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="wholeseller-cart-footer">
              <button className="transfer-btn" onClick={onTransferToMainCart}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
                Add All to Main Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WholesellerPanel;

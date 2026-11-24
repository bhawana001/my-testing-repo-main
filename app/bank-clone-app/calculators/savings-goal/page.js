"use client";

import { useState } from "react";
import BankHeader from "../../BankHeader";
import BankFooter from "../../BankFooter";
import { monthlySavings } from "../../lib";

const usd = (n) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

export default function SavingsGoalPage() {
  const [goal, setGoal] = useState("");
  const [months, setMonths] = useState("");
  const [monthly, setMonthly] = useState(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const m = Number(months);
    if (m < 1) {
      setError("Enter at least 1 month");
      setMonthly(null);
      return;
    }
    setError("");
    setMonthly(monthlySavings(Number(goal), m));
  };

  return (
    <>
      <BankHeader active="Calculators" />

      <main>
        <section className="b-section">
          <div className="b-container">
            <div className="b-calc">
              <div className="b-calc__panel">
                <div className="b-calc__panel-head">Savings Goal Calculator</div>
                <div className="b-calc__body">
                  <div className="b-field-row">
                    <div className="b-field">
                      <label htmlFor="goal">Goal amount</label>
                      <input
                        id="goal"
                        className="b-input"
                        type="number"
                        min="0"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                      />
                    </div>
                    <div className="b-field">
                      <label htmlFor="months">Months to reach goal</label>
                      <input
                        id="months"
                        className="b-input"
                        type="number"
                        min="0"
                        value={months}
                        onChange={(e) => setMonths(e.target.value)}
                      />
                      {error && <div className="b-error">{error}</div>}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="b-btn b-btn--primary"
                    onClick={calculate}
                  >
                    Calculate
                  </button>
                </div>
              </div>

              {monthly !== null && (
                <div className="b-result">
                  <div className="b-result__total">
                    <span style={{ fontWeight: 700 }}>Monthly savings needed:</span>
                    <span className="amount">{usd(monthly)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <BankFooter />
    </>
  );
}

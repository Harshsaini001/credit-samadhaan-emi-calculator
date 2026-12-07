import { useMemo, useState } from 'react';
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, ShieldCheck, ArrowUpRight } from 'lucide-react';

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(Number.isFinite(value) ? value : 0);

export default function App() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(5);

  const result = useMemo(() => {
    const principal = Math.max(0, Number(amount) || 0);
    const annualRate = Math.max(0, Number(rate) || 0);
    const months = Math.max(1, Math.round((Number(years) || 1) * 12));
    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * (1 + monthlyRate) ** months /
        ((1 + monthlyRate) ** months - 1);
    const totalPayment = emi * months;
    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
      months
    };
  }, [amount, rate, years]);

  const updateAmount = (value) => setAmount(Math.min(100000000, Math.max(0, Number(value) || 0)));
  const updateRate = (value) => setRate(Math.min(30, Math.max(0, Number(value) || 0)));
  const updateYears = (value) => setYears(Math.min(30, Math.max(1, Number(value) || 1)));

  const reset = () => {
    setAmount(1000000);
    setRate(10.5);
    setYears(5);
  };

  const principalPercent = result.totalPayment > 0
    ? (Number(amount) / result.totalPayment) * 100 : 0;
  const interestPercent = 100 - principalPercent;

  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="#" aria-label="Credit Samadhaan home">
          <span className="brand-mark"><ShieldCheck size={21} /></span>
          <span>credit<span className="brand-light">samadhaan</span></span>
        </a>
        <span className="top-note">Plan your repayments with confidence</span>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-dot" /> SMART LOAN PLANNING</div>
        <h1>EMI <span>Calculator</span></h1>
        <p>Know your monthly commitment before you borrow. Adjust the details to explore your repayment plan.</p>
      </section>

      <section className="calculator-card" aria-label="EMI calculator">
        <div className="input-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">YOUR LOAN DETAILS</span>
              <h2>Adjust your inputs</h2>
            </div>
            <button className="reset-btn" onClick={reset} type="button"><RotateCcw size={15} /> Reset</button>
          </div>

          <div className="field">
            <div className="field-top">
              <label htmlFor="amount">Loan amount</label>
              <div className="value-box"><IndianRupee size={15} /><input id="amount" type="number" min="0" max="100000000" step="10000" value={amount} onChange={e => updateAmount(e.target.value)} /></div>
            </div>
            <input className="range" aria-label="Loan amount slider" type="range" min="50000" max="10000000" step="10000" value={Math.min(10000000, Math.max(50000, amount))} onChange={e => updateAmount(e.target.value)} />
            <div className="range-labels"><span>₹50K</span><span>₹1 Cr</span></div>
          </div>

          <div className="field">
            <div className="field-top">
              <label htmlFor="rate">Interest rate (per year)</label>
              <div className="value-box"><input id="rate" type="number" min="0" max="30" step="0.1" value={rate} onChange={e => updateRate(e.target.value)} /><Percent size={15} /></div>
            </div>
            <input className="range" aria-label="Annual interest rate slider" type="range" min="0" max="30" step="0.1" value={rate} onChange={e => updateRate(e.target.value)} />
            <div className="range-labels"><span>0%</span><span>30%</span></div>
          </div>

          <div className="field">
            <div className="field-top">
              <label htmlFor="tenure">Loan tenure</label>
              <div className="value-box"><input id="tenure" type="number" min="1" max="30" step="1" value={years} onChange={e => updateYears(e.target.value)} /><span className="suffix">Years</span></div>
            </div>
            <input className="range" aria-label="Loan tenure slider" type="range" min="1" max="30" step="1" value={years} onChange={e => updateYears(e.target.value)} />
            <div className="range-labels"><span>1 year</span><span>30 years</span></div>
          </div>

          <div className="assumption"><ShieldCheck size={16} /> Interest rate is assumed to remain constant throughout the tenure.</div>
        </div>

        <div className="result-panel">
          <div className="result-label"><Calculator size={16} /> YOUR MONTHLY EMI</div>
          <div className="emi-amount">{money(result.emi)}<span>/ month</span></div>
          <div className="result-divider" />
          <div className="breakdown-title">Repayment breakdown</div>
          <div className="bar" role="img" aria-label={`Principal ${principalPercent.toFixed(1)} percent, interest ${interestPercent.toFixed(1)} percent`}>
            <div className="bar-principal" style={{ width: `${principalPercent}%` }} />
            <div className="bar-interest" style={{ width: `${interestPercent}%` }} />
          </div>
          <div className="legend">
            <div><span className="legend-dot principal-dot" /><span>Principal amount</span><strong>{money(Number(amount))}</strong></div>
            <div><span className="legend-dot interest-dot" /><span>Total interest</span><strong>{money(result.totalInterest)}</strong></div>
          </div>
          <div className="total-box">
            <span>Total amount payable</span>
            <strong>{money(result.totalPayment)}</strong>
          </div>
          <div className="tenure-note"><CalendarDays size={15} /> {result.months} monthly instalments over {years} {years === 1 ? 'year' : 'years'}</div>
        </div>
      </section>

      <section className="info-strip">
        <div className="info-icon"><ShieldCheck size={20} /></div>
        <div><strong>A healthier credit profile starts with consistent repayments.</strong><p>Paying EMIs on time is one of the key habits that supports a strong credit history.</p></div>
        <a href="https://creditsamadhaan.com/guides/how-to-improve-cibil-score/" target="_blank" rel="noreferrer" aria-label="Read credit score guide">Read guide <ArrowUpRight size={15} /></a>
      </section>

      <footer> <span>© 2026 Credit Samadhaan</span><span>For estimation only · Actual lender terms may vary</span></footer>
    </main>
  );
}

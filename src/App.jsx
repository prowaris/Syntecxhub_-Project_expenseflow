import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownLeft, ArrowUpRight, Wallet, Plus, Search, Trash2,
  Utensils, CarFront, ShoppingBag, ReceiptText, GraduationCap,
  MoreHorizontal, Sparkles, X
} from "lucide-react";
import { mockApi } from "./api/mockApi";

const STORAGE_KEY = "expenseflow-expenses-v1";
const categories = ["Food", "Transport", "Shopping", "Bills", "Education", "Other"];

const categoryIcons = {
  Food: Utensils,
  Transport: CarFront,
  Shopping: ShoppingBag,
  Bills: ReceiptText,
  Education: GraduationCap,
  Other: MoreHorizontal
};

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value);

function readSavedExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const titleRef = useRef(null);

  // Fetch sample data once; browser-saved data takes priority on later visits.
  useEffect(() => {
    let active = true;
    mockApi.getExpenses()
      .then((data) => {
        if (!active) return;
        const saved = readSavedExpenses();
        setExpenses(saved ?? data);
      })
      .catch(() => setError("Couldn't load demo expenses. Please refresh."))
      .finally(() => {
        if (active) setLoading(false);
      });

    titleRef.current?.focus();
    return () => { active = false; };
  }, []);

  // Persist every expense change locally.
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
      } catch {
        setError("Browser storage is unavailable. Your changes may not persist.");
      }
    }
  }, [expenses, loading]);

  const total = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount), 0),
    [expenses]
  );

  const thisMonthTotal = useMemo(() => {
    const month = new Date().toISOString().slice(0, 7);
    return expenses
      .filter((item) => item.date.startsWith(month))
      .reduce((sum, item) => sum + Number(item.amount), 0);
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return expenses
      .filter((item) => filter === "All" || item.category === filter)
      .filter((item) =>
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      )
      .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  }, [expenses, filter, search]);

  const addExpense = useCallback((event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const numericAmount = Number(amount);

    if (!cleanTitle || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a description and an amount greater than zero.");
      titleRef.current?.focus();
      return;
    }

    setExpenses((current) => [{
      id: Date.now(),
      title: cleanTitle,
      amount: numericAmount,
      category,
      date
    }, ...current]);
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
    setError("");
    titleRef.current?.focus();
  }, [title, amount, category, date]);

  const deleteExpense = useCallback((id) => {
    setExpenses((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearSearch = useCallback(() => setSearch(""), []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="ExpenseFlow home">
          <span className="brand-mark"><Wallet size={21} /></span>
          <span>expense<span className="brand-light">flow</span></span>
        </a>
        <div className="side-label">WORKSPACE</div>
        <a className="nav-item active" href="#dashboard"><span className="nav-dot" /> Overview</a>
        <a className="nav-item" href="#transactions"><ReceiptText size={17} /> Transactions</a>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon"><Sparkles size={17} /></span>
            <strong>Small steps add up.</strong>
            <p>Keep track of your spending and make every rupee count.</p>
          </div>
          <div className="profile">
            <div className="avatar">W</div>
            <div><strong>My Wallet</strong><span>Personal account</span></div>
            <MoreHorizontal size={19} className="profile-more" />
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">PERSONAL FINANCE</p>
            <h1>Overview</h1>
          </div>
          <div className="today-pill"><span className="status-dot" /> Your finances at a glance</div>
        </header>

        <section className="welcome-row">
          <div>
            <h2>Good day <span>👋</span></h2>
            <p>Here’s what’s happening with your expenses.</p>
          </div>
          <div className="date-label">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
        </section>

        <section className="stats-grid" aria-label="Expense summary">
          <article className="stat-card primary-stat">
            <div className="stat-top"><span>Total expenses</span><span className="stat-icon"><Wallet size={18} /></span></div>
            <div className="stat-value">{money(total)}</div>
            <div className="stat-foot"><span className="trend neutral"><ArrowDownLeft size={14} /> All time</span><span>Across {expenses.length} transactions</span></div>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>This month</span><span className="stat-icon green"><ArrowUpRight size={18} /></span></div>
            <div className="stat-value">{money(thisMonthTotal)}</div>
            <div className="stat-foot"><span className="trend green-text">Monthly spending</span><span>Current month</span></div>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Transactions</span><span className="stat-icon purple"><ReceiptText size={18} /></span></div>
            <div className="stat-value">{expenses.length}</div>
            <div className="stat-foot"><span className="trend purple-text">Your activity</span><span>Recorded expenses</span></div>
          </article>
        </section>

        <div className="content-grid">
          <section className="panel add-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">NEW ENTRY</p><h3>Add an expense</h3></div>
              <span className="heading-icon"><Plus size={18} /></span>
            </div>
            <form onSubmit={addExpense} className="expense-form">
              <label htmlFor="expense-title">Description</label>
              <input
                ref={titleRef}
                id="expense-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Coffee with friends"
                maxLength={70}
              />
              <div className="form-two">
                <div><label htmlFor="expense-amount">Amount (₹)</label><input id="expense-amount" type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" /></div>
                <div><label htmlFor="expense-date">Date</label><input id="expense-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
              </div>
              <label htmlFor="expense-category">Category</label>
              <select id="expense-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="submit-btn" type="submit"><Plus size={17} /> Add expense</button>
            </form>
          </section>

          <section className="panel transactions-panel" id="transactions">
            <div className="panel-heading transactions-heading">
              <div><p className="eyebrow">YOUR ACTIVITY</p><h3>Recent transactions</h3></div>
              <span className="count-badge">{filteredExpenses.length} items</span>
            </div>
            <div className="tools-row">
              <div className="search-box"><Search size={16} /><input aria-label="Search transactions" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search expenses..." />{search && <button className="clear-search" onClick={clearSearch} aria-label="Clear search" type="button"><X size={14} /></button>}</div>
              <select aria-label="Filter by category" className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>{categories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            {loading ? (
              <div className="empty-state"><div className="loader" /><p>Loading your transactions...</p></div>
            ) : filteredExpenses.length === 0 ? (
              <div className="empty-state"><div className="empty-icon"><ReceiptText size={22} /></div><strong>No expenses found</strong><p>Add an expense or change your search.</p></div>
            ) : (
              <div className="transaction-list">
                {filteredExpenses.map((item) => {
                  const Icon = categoryIcons[item.category] || MoreHorizontal;
                  return (
                    <article className="transaction" key={item.id}>
                      <div className={`transaction-icon icon-${item.category.toLowerCase()}`}><Icon size={18} /></div>
                      <div className="transaction-info"><strong>{item.title}</strong><span>{item.category} <i>·</i> {new Date(`${item.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div>
                      <strong className="transaction-amount">−{money(Number(item.amount))}</strong>
                      <button className="delete-btn" onClick={() => deleteExpense(item.id)} aria-label={`Delete ${item.title}`} title="Delete expense"><Trash2 size={16} /></button>
                    </article>
                  );
                })}
              </div>
            )}
            <div className="list-footer"><span>Showing {filteredExpenses.length} of {expenses.length} transactions</span><span>Amounts in INR</span></div>
          </section>
        </div>
        <footer className="footer">Made for mindful spending <span>·</span> ExpenseFlow</footer>
      </main>
    </div>
  );
}

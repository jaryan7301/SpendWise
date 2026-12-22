import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Wallet, TrendingUp, ReceiptText, Plus, Search, Pencil, Trash2,
  X, ArrowUpRight, LayoutDashboard, CalendarDays, Filter
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  Tooltip, CartesianGrid
} from "recharts";
import "./App.css";

const API = "http://localhost:5000/api/expenses";
const categories = ["Food", "Travel", "Shopping", "Education", "Other"];
const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = { title: "", amount: "", category: "Food", date: today() };

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const loadExpenses = async () => {
    try {
      setError("");
      const response = await axios.get(API);
      const data = response.data;
      setExpenses(Array.isArray(data) ? data : data.value || []);
    } catch {
      setError("Unable to load expenses. Check that your backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const total = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const average = expenses.length ? total / expenses.length : 0;

  const filteredExpenses = useMemo(() => {
    return expenses.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, search, categoryFilter]);

  const chartData = categories.map(category => ({
    category,
    amount: expenses
      .filter(item => item.category === category)
      .reduce((sum, item) => sum + Number(item.amount || 0), 0)
  }));

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = item => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: item.date.slice(0, 10)
    });
    setShowForm(true);
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) return;

    try {
      setSaving(true);
      const payload = { ...form, amount: Number(form.amount) };
      if (editingId) {
        await axios.put(`${API}/${editingId}`, payload);
      } else {
        await axios.post(API, payload);
      }
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadExpenses();
    } catch {
      setError("Could not save the expense. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const deleteExpense = async id => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      await loadExpenses();
    } catch {
      setError("Could not delete this expense.");
    }
  };

  const money = value => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 2
  }).format(value);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Wallet size={23} /></div>
          <span>Spend<span className="brand-light">Wise</span></span>
        </div>
        <div className="nav-label">MENU</div>
        <div className="nav-item active"><LayoutDashboard size={19} /> Dashboard</div>
        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div><strong>My Account</strong><small>Personal workspace</small></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">PERSONAL FINANCE</p>
            <h1>Dashboard</h1>
            <p className="subtitle">Track your spending and stay in control.</p>
          </div>
          <button className="primary-btn" onClick={openAddForm}>
            <Plus size={18} /> Add Expense
          </button>
        </header>

        {error && <div className="error-banner">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top"><span>Total Expenses</span><div className="stat-icon purple"><Wallet size={20} /></div></div>
            <h2>{money(total)}</h2>
            <p className="stat-note">All recorded expenses</p>
          </div>
          <div className="stat-card">
            <div className="stat-top"><span>Total Transactions</span><div className="stat-icon blue"><ReceiptText size={20} /></div></div>
            <h2>{expenses.length}</h2>
            <p className="stat-note">Recorded transactions</p>
          </div>
          <div className="stat-card">
            <div className="stat-top"><span>Average Expense</span><div className="stat-icon green"><TrendingUp size={20} /></div></div>
            <h2>{money(average)}</h2>
            <p className="stat-note">Average per transaction</p>
          </div>
        </section>

        <section className="chart-card">
          <div className="section-heading">
            <div><h3>Expense Analytics</h3><p>Spending by category</p></div>
            <span className="chart-tag">All time</span>
          </div>
          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 12, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fill: "#8790a2", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8790a2", fontSize: 12 }} />
                <Tooltip formatter={value => money(value)} />
                <Bar dataKey="amount" fill="#6958d9" radius={[7, 7, 0, 0]} maxBarSize={52} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="transactions-card">
          <div className="section-heading transactions-heading">
            <div><h3>Recent Transactions</h3><p>Manage your recorded expenses</p></div>
          </div>
          <div className="filters">
            <div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search expenses..." /></div>
            <div className="filter-box"><Filter size={16} /><select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}><option>All</option>{categories.map(c => <option key={c}>{c}</option>)}</select></div>
          </div>

          {loading ? <div className="empty-state">Loading expenses...</div> :
            filteredExpenses.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon"><ReceiptText size={25} /></div>
                <strong>No expenses found</strong>
                <p>Add an expense or change your search filters.</p>
                <button className="secondary-btn" onClick={openAddForm}><Plus size={16} /> Add your first expense</button>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead><tr><th>EXPENSE</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>ACTIONS</th></tr></thead>
                  <tbody>
                    {filteredExpenses.map(item => (
                      <tr key={item._id}>
                        <td><strong>{item.title}</strong></td>
                        <td><span className={`category-pill ${item.category.toLowerCase()}`}>{item.category}</span></td>
                        <td><span className="date-cell"><CalendarDays size={14} /> {new Date(item.date).toLocaleDateString("en-IN")}</span></td>
                        <td className="amount-cell">{money(item.amount)}</td>
                        <td><div className="actions">
                          <button className="icon-btn" title="Edit" onClick={() => openEditForm(item)}><Pencil size={16} /></button>
                          <button className="icon-btn delete-btn" title="Delete" onClick={() => deleteExpense(item._id)}><Trash2 size={16} /></button>
                        </div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
        </section>
        <footer>SpendWise · Smart Expense Tracker</footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <div><h2>{editingId ? "Edit Expense" : "Add Expense"}</h2><p>Enter your transaction details below.</p></div>
              <button className="icon-btn" onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <label>Expense title<input required minLength="2" maxLength="100" placeholder="e.g. Grocery shopping" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label>
              <label>Amount (₹)<input required type="number" min="0.01" step="0.01" placeholder="Enter amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} /></label>
              <label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
              <label>Date<input required type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></label>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="primary-btn" disabled={saving}>{saving ? "Saving..." : editingId ? "Update Expense" : "Save Expense"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

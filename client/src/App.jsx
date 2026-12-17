import { useEffect, useState, useCallback } from 'react';
import { api } from './api.js';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'];
const empty = { title: '', amount: '', category: 'Food' };

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ total: 0, byCategory: [] });
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [list, sum] = await Promise.all([api.list(filter), api.summary()]);
      setExpenses(list); setSummary(sum); setError('');
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    const body = { ...form, amount: Number(form.amount) };
    try {
      editingId ? await api.update(editingId, body) : await api.create(body);
      setForm(empty); setEditingId(null); await load();
    } catch (err) { setError(err.message); }
  };
  const edit = (x) => { setEditingId(x._id); setForm({ title: x.title, amount: x.amount, category: x.category }); };
  const remove = async (id) => { try { await api.remove(id); await load(); } catch (e) { setError(e.message); } };

  return (
    <main className="app">
      <h1>Expense Tracker</h1>
      {error && <p className="error" role="alert">{error}</p>}

      <section className="cards">
        <div className="card"><small>Total</small><strong>₹{summary.total.toFixed(2)}</strong></div>
        {summary.byCategory.map((c) => (
          <div className="card" key={c._id}><small>{c._id} ({c.count})</small><strong>₹{c.total.toFixed(2)}</strong></div>
        ))}
      </section>

      <form onSubmit={submit} className="form">
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required maxLength={100} />
        <input type="number" step="0.01" min="0.01" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button>{editingId ? 'Update' : 'Add'}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>}
      </form>

      <label>Filter:{' '}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>

      {loading ? <p>Loading…</p> : expenses.length === 0 ? <p>No expenses yet.</p> : (
        <ul className="list">
          {expenses.map((x) => (
            <li key={x._id}>
              <span><b>{x.title}</b> <small>{x.category} · {new Date(x.date).toLocaleDateString()}</small></span>
              <span>₹{x.amount.toFixed(2)} <button onClick={() => edit(x)}>Edit</button> <button onClick={() => remove(x._id)}>Delete</button></span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

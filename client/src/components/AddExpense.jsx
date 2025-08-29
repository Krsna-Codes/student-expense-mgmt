import React, { useState } from 'react';
import api from '../api';

export default function AddExpense(){
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [description, setDescription] = useState('');

  async function submit(e){
    e.preventDefault();
    try {
      await api.post('/expenses', { amount: Number(amount), category, date, description });
      alert('Saved');
      setAmount(''); setDescription('');
      // optional: emit event or update parent (kept simple)
    } catch (err) {
      alert('Error: ' + err?.response?.data?.error || err.message);
    }
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} required />
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        <option>Food</option><option>Travel</option><option>Rent</option><option>Shopping</option><option>Entertainment</option><option>Bills</option><option>Other</option>
      </select>
      <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}

import React from 'react';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';

export default function App(){
  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Student Expense App (MVP)</h1>
      <AddExpense />
      <Dashboard />
    </div>
  );
}

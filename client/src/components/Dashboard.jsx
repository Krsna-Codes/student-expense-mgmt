import React, { useState, useEffect } from 'react';
import api from '../api';
import { PieChart, Pie, Tooltip, Legend } from 'recharts';

export default function Dashboard(){
  const [summary, setSummary] = useState({ total:0, byCat:{}, suggestions:[] });
  const [prediction, setPrediction] = useState(null);

  const year = new Date().getFullYear();
  const month = new Date().getMonth() + 1;

  useEffect(()=> {
    async function load(){
      const s = await api.get(`/analytics/summary?year=${year}&month=${month}`);
      setSummary(s.data);
      const p = await api.get('/analytics/forecast');
      setPrediction(p.data.prediction);
    }
    load();
  }, []);

  const data = Object.entries(summary.byCat||{}).map(([name, value]) => ({ name, value }));
  return (
    <div>
      <h2>This Month</h2>
      <div>Total: ₹{summary.total}</div>

      <div style={{ display:'flex', gap:20, marginTop:10 }}>
        <div>
          <h3>Category Split</h3>
          <PieChart width={320} height={240}>
            <Pie dataKey="value" data={data} cx={160} cy={120} outerRadius={80} label />
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
        <div>
          <h3>Suggestions</h3>
          {summary.suggestions && summary.suggestions.length ? summary.suggestions.map((s,i)=>(
            <div key={i} style={{ marginBottom: 10, padding:8, border:'1px solid #eee' }}>
              <b>{s.category}</b>
              <div>{s.message}</div>
            </div>
          )) : <div>No suggestions</div>}
          <h3 style={{ marginTop: 20 }}>Prediction (next month)</h3>
          <div>{prediction ? `₹${prediction}` : 'Need more data'}</div>
        </div>
      </div>
    </div>
  );
}

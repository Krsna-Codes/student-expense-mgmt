function makeSuggestions({ byCat, total, monthlyBudget }) {
  const suggestions = [];
  const pct = (cat) => ((byCat[cat] || 0) / Math.max(total,1)) * 100;

  if (pct('Food') > 40) {
    const saveEstimate = Math.round((byCat['Food'] || 0) - total * 0.35);
    suggestions.push({
      category: 'Food',
      message: `Food is ${pct('Food').toFixed(1)}% of your spend. Try cooking more/takeaway instead of ordering. Estimated save: ₹${Math.max(0, saveEstimate)}`
    });
  }
  if (pct('Entertainment') > 20) {
    suggestions.push({ category: 'Entertainment', message: `Entertainment is ${pct('Entertainment').toFixed(1)}%. Try free campus events or movie nights.`});
  }
  if (monthlyBudget && total > monthlyBudget) {
    suggestions.push({ category: 'Budget', message: `You exceeded your monthly budget by ₹${(total - monthlyBudget).toFixed(0)}. Set weekly caps.`});
  }
  return suggestions;
}

module.exports = { makeSuggestions };

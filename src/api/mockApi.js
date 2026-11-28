const sampleExpenses = [
  { id: 1, title: "Groceries", amount: 2450, category: "Food", date: "2026-11-25" },
  { id: 2, title: "Internet bill", amount: 799, category: "Bills", date: "2026-11-26" },
  { id: 3, title: "Auto fare", amount: 180, category: "Transport", date: "2026-11-27" },
  { id: 4, title: "Notebook and pens", amount: 320, category: "Education", date: "2026-11-27" }
];

// Simulates a network request. Replace this with fetch() when a real API is available.
export const mockApi = {
  getExpenses: () =>
    new Promise((resolve) => {
      window.setTimeout(() => resolve(sampleExpenses), 550);
    })
};

import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from './components/footer';
import Dashboard from "./pages/dashboard";
import Expenses from "./pages/Expenses";
import Budgets from "./pages/Budgets";
import Reports from "./pages/Report";

function App() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      description: "Groceries",
      amount: 15000,
      category: "Food",
      date: "2024-02-01",
    },
    {
      id: 2,
      description: "Uber ride",
      amount: 4500,
      category: "Transport",
      date: "2024-02-02",
    },
  ]);

  function handleAddExpense(expense) {
    setExpenses((prev) => [
      ...prev,
      {
        ...expense,
        id: prev.length ? prev[prev.length - 1].id + 1 : 1,
      },
    ]);
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                expenses={expenses}
                onDeleteExpense={handleDeleteExpense}
              />
            }
          />
          <Route
            path="/expenses"
            element={
              <Expenses
                expenses={expenses}
                onAddExpense={handleAddExpense}
                onDeleteExpense={handleDeleteExpense}
              />
            }
          />
          <Route
            path="/budgets"
            element={<Budgets expenses={expenses} />}
          />
          <Route
            path="/reports"
            element={<Reports expenses={expenses} />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;



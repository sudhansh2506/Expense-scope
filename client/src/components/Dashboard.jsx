import React, { useEffect, useState } from "react";
import API from "../api/api.js";
import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";
import { Link } from "react-router-dom";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A", "#33AA99"];

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [totalSpent, setTotalSpent] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res1 = await API.get("/expenses");
        setExpenses(res1.data);

        const res2 = await API.get("/expenses/summary");
        setSummary(res2.data.summary);
        setTotalSpent(res2.data.totalSpent);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <nav>
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/profile">Profile</Link>
      </nav>

      <h2>Total Spent: ₹{totalSpent}</h2>

      <h3>Graphical Summary (by Category)</h3>
      <PieChart width={400} height={400}>
        <Pie
          data={summary}
          dataKey="totalAmount"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label
        >
          {summary.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>

      <h3>Expenses List</h3>
      <ul>
        {expenses.map((exp) => (
          <li key={exp._id}>
            {exp.title} - ₹{exp.amount} ({exp.category}) on{" "}
            {new Date(exp.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;

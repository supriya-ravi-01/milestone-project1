import { useState } from "react";
import AddExpense from "./components/addexpense";
import ExpenseList from "./components/expenselist";
import Summary from "./components/summary";
import "./App.css";

function App() {
    const [transactions, setTransactions] = useState([
        { id: 1, title: "Groceries", amount: 50, type: "expense" },
        { id: 2, title: "Salary", amount: 2300, type: "income" },
        { id: 3, title: "Phone", amount: 1000, type: "expense" },
    ]);

    const addTransaction = (t) => setTransactions([...transactions, t]);

    return ( <
        div className = "page" >
        <
        div className = "container" >
        <
        h1 > Expense Tracker < /h1> <
        Summary transactions = { transactions }
        /> <
        ExpenseList transactions = { transactions }
        /> <
        AddExpense onAdd = { addTransaction }
        /> < /
        div > <

        
        /div>
    );
}

export default App;
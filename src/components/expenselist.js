function ExpenseList({ transactions }) {
    return (
        <div className="section">
            <h3 className="heading">History</h3>
            <ul className="list">
                {transactions.map((t) => (
                    <li
                        key={t.id}
                        className={t.type === "income" ? "plus-border" : "minus-border"}
                    >
                        <span>{t.title}</span>
                        <span>
                            {t.type === "income" ? "+" : "-"}
                            {t.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ExpenseList;
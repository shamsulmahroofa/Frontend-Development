
import { ArrowUpRight } from "lucide-react";

function TransactionsTable({
  transactions,
  searchTerm,
  setActivePage
}) {

  const filteredTransactions = transactions.filter((item) =>
    `${item.customer} ${item.product} ${item.id}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <section className="transactions-card">

      <div className="card-heading">

        <div>
          <h3>Recent Transactions</h3>
          <p>Track your latest customer orders</p>
        </div>

        <button
          className="view-all-button"
          onClick={() => setActivePage("Orders")}
        >
          View All <ArrowUpRight size={16} />
        </button>

      </div>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>TRANSACTION ID</th>
              <th>CUSTOMER</th>
              <th>PRODUCT</th>
              <th>DATE</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>

            {filteredTransactions.map((item) => (

              <tr key={item.id}>

                <td className="transaction-id">
                  {item.id}
                </td>

                <td>
                  <div className="customer-cell">

                    <div className="customer-avatar">
                      {item.customer.charAt(0)}
                    </div>

                    <div>
                      <strong>{item.customer}</strong>
                      <span>{item.email}</span>
                    </div>

                  </div>
                </td>

                <td>{item.product}</td>

                <td>{item.date}</td>

                <td className="amount-cell">
                  {item.amount}
                </td>

                <td>
                  <span className={`status ${
                    item.status.toLowerCase()
                  }`}>
                    {item.status}
                  </span>
                </td>

              </tr>

            ))}

            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="6" className="no-results">
                  No matching transactions found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default TransactionsTable;

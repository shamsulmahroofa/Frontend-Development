
import { useState } from "react";
import { Download } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import SalesChart from "./components/SalesChart";
import TransactionsTable from "./components/TransactionsTable";

import {
  transactions,
  dashboardData
} from "./data/dashboardData";

import "./App.css";

function App() {

  const [activePage, setActivePage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [period, setPeriod] = useState("year");

  const currentData = dashboardData[period];

  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* MAIN CONTENT */}

      <main className="main-content">

        <Header
          activePage={activePage}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          setMenuOpen={setMenuOpen}
        />

        <div className="dashboard-content">

          {/* PAGE INTRODUCTION */}

          <div className="welcome-section">

            <div>
              <h1>Dashboard Overview</h1>
              <p>
                Monitor your business performance and growth.
              </p>
            </div>

            <button
              className="export-button"
              onClick={() => window.print()}
            >
              <Download size={17} />
              Export Report
            </button>

          </div>

          {/* STATISTICS */}

          <section className="stats-grid">

            {currentData.stats.map((stat) => (
              <StatCard
                key={stat.title}
                stat={stat}
              />
            ))}

          </section>

          {/* CHARTS */}

          <section className="charts-grid">

            <RevenueChart
              data={currentData.revenueData}
              period={period}
              setPeriod={setPeriod}
              totalRevenue={currentData.totalRevenue}
              revenueChange={currentData.revenueChange}
            />

            <SalesChart />

          </section>

          {/* TRANSACTIONS */}

          <TransactionsTable
            transactions={transactions}
            searchTerm={searchTerm}
            setActivePage={setActivePage}
          />

          {/* FOOTER */}

          <footer className="dashboard-footer">

            <p>
              © 2026 InsightBoard. All rights reserved.
            </p>

            <p>
              Analytics Dashboard · Version 1.0
            </p>

          </footer>

        </div>

      </main>

      {/* MOBILE BACKDROP */}

      {menuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

    </div>
  );
}

export default App;

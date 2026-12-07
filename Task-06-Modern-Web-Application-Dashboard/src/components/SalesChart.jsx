
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

import { MoreHorizontal } from "lucide-react";

const salesData = [
  {
    name: "Online Sales",
    value: 65,
    color: "#4389ee"
  },
  {
    name: "In-store Sales",
    value: 25,
    color: "#9271df"
  },
  {
    name: "Other",
    value: 10,
    color: "#f2a65a"
  }
];

function SalesChart() {

  const CustomTooltip = ({ active, payload }) => {

    if (active && payload && payload.length) {

      return (
        <div className="custom-chart-tooltip">
          <strong>{payload[0].name}</strong>
          <p>{payload[0].value}% of sales</p>
        </div>
      );

    }

    return null;
  };

  return (
    <div className="chart-card sales-card">

      <div className="card-heading">

        <div>
          <h3>Sales Analytics</h3>
          <p>Sales distribution by channel</p>
        </div>

        <button
          className="more-button"
          aria-label="More sales options"
          title="Sales information"
          onClick={() => alert("Sales distribution overview")}
        >
          <MoreHorizontal size={21} />
        </button>

      </div>

      <div className="sales-chart">

        <div className="recharts-sales-container">

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={salesData}
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="88%"
                paddingAngle={3}
                dataKey="value"
                nameKey="name"
                stroke="none"
                animationDuration={900}
              >

                {salesData.map((entry) => (

                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />

                ))}

              </Pie>

              <Tooltip content={<CustomTooltip />} />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="sales-center-label">
          <h2>2,845</h2>
          <span>Total Sales</span>
        </div>

      </div>

      <div className="sales-legend">

        {salesData.map((item) => (

          <div key={item.name}>

            <span
              className="legend-dot"
              style={{ backgroundColor: item.color }}
            ></span>

            <span>{item.name}</span>

            <strong>{item.value}%</strong>

          </div>

        ))}

      </div>

    </div>
  );
}

export default SalesChart;

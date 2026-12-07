
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

import {
  ArrowUpRight,
  ChevronDown
} from "lucide-react";

function RevenueChart({
  data,
  period,
  setPeriod,
  totalRevenue,
  revenueChange
}) {

  const formatValue = (value) => `${value}%`;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-chart-tooltip">
          <strong>{label}</strong>
          <p>Revenue performance: {payload[0].value}%</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="chart-card revenue-card">

      <div className="card-heading">

        <div>
          <h3>Revenue Overview</h3>
          <p>Revenue performance by period</p>
        </div>

        <div className="period-select-wrapper">

          <select
            className="period-select"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            aria-label="Select reporting period"
          >
            <option value="year">This Year</option>
            <option value="sixMonths">Last 6 Months</option>
            <option value="month">This Month</option>
          </select>

          <ChevronDown size={14} />

        </div>

      </div>

      <div className="revenue-summary">

        <h2>{totalRevenue}</h2>

        <span className={
          revenueChange.startsWith("-")
            ? "negative"
            : "positive"
        }>
          <ArrowUpRight size={15} />
          {revenueChange}
        </span>

      </div>

      <div className="recharts-revenue-container">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={data}
            margin={{
              top: 15,
              right: 10,
              left: -15,
              bottom: 5
            }}
          >

            <defs>
              <linearGradient
                id="revenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#4389ee"
                  stopOpacity={0.3}
                />

                <stop
                  offset="95%"
                  stopColor="#4389ee"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#e9edf3"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{
                fontSize: 10,
                fill: "#96a1b0"
              }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />

            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={formatValue}
              tick={{
                fontSize: 9,
                fill: "#96a1b0"
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "#4389ee",
                strokeDasharray: "4 4"
              }}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#4389ee"
              strokeWidth={3}
              fill="url(#revenueGradient)"
              activeDot={{
                r: 6,
                stroke: "#ffffff",
                strokeWidth: 3
              }}
              animationDuration={900}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default RevenueChart;

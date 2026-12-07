
import {
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

function StatCard({ stat }) {

  const Icon = stat.icon;

  return (
    <div className="stat-card">

      <div className="stat-top">

        <span>{stat.title}</span>

        <div className={`stat-icon ${stat.color}`}>
          <Icon size={21} />
        </div>

      </div>

      <h2>{stat.value}</h2>

      <div className="stat-footer">

        <span className={`change ${
          stat.positive ? "positive" : "negative"
        }`}>

          {stat.positive
            ? <ArrowUpRight size={15} />
            : <ArrowDownRight size={15} />
          }

          {stat.change}

        </span>

        <span>{stat.description}</span>

      </div>

    </div>
  );
}

export default StatCard;

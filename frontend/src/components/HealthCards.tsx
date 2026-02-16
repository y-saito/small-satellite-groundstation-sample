import { Cpu, Thermometer, Wifi, Zap } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, CartesianGrid, XAxis, YAxis } from "recharts";

import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import "../styles/health-cards.css";

type Status = "healthy" | "warning" | "critical";

interface HealthCardProps {
  title: string;
  icon: JSX.Element;
  status: Status;
  percentage: number;
  label: string;
  trendData: Array<{ time: string; value: number }>;
}

const statusConfig: Record<
  Status,
  {
    bgColor: string;
    textColor: string;
    borderColor: string;
    dotColor: string;
    lineColor: string;
  }
> = {
  healthy: {
    bgColor: "badge--healthy",
    textColor: "text--healthy",
    borderColor: "border--healthy",
    dotColor: "dot--healthy",
    lineColor: "#22c55e"
  },
  warning: {
    bgColor: "badge--warning",
    textColor: "text--warning",
    borderColor: "border--warning",
    dotColor: "dot--warning",
    lineColor: "#eab308"
  },
  critical: {
    bgColor: "badge--critical",
    textColor: "text--critical",
    borderColor: "border--critical",
    dotColor: "dot--critical",
    lineColor: "#ef4444"
  }
};

function HealthCard({ title, icon, status, percentage, label, trendData }: HealthCardProps) {
  const config = statusConfig[status];

  return (
    <Card>
      <CardHeader className="card__header--row">
        <CardTitle className="muted">{title}</CardTitle>
        <div className="muted">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="metric__row">
          <div className="metric__value">{percentage}%</div>
          <Badge className={`badge__chip ${config.bgColor} ${config.textColor} ${config.borderColor}`}>
            <span className={`badge__dot ${config.dotColor}`}></span>
            {status === "healthy" ? "Healthy" : status === "warning" ? "Warning" : "Critical"}
          </Badge>
        </div>
        <p className="muted text__small">{label}</p>

        <div className="progress">
          <div
            className={`progress__bar ${config.bgColor}`}
            style={{
              width: `${percentage}%`
            }}
          />
        </div>

        <div className="chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} stroke="#64748b" />
              <YAxis hide domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "6px" }}
                labelStyle={{ color: "#e2e8f0" }}
                formatter={(value: number) => `${value}%`}
              />
              <Line type="monotone" dataKey="value" stroke={config.lineColor} dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function HealthCards() {
  const generateTrendData = (baseValue: number, variance: number) =>
    Array.from({ length: 24 }, (_, i) => ({
      time: `${i}h`,
      value: Math.max(0, Math.min(100, baseValue + (Math.random() - 0.5) * variance))
    }));

  const healthData: HealthCardProps[] = [
    {
      title: "Power",
      icon: <Zap size={18} className="text--accent" />,
      status: "healthy",
      percentage: 87,
      label: "Battery charge level",
      trendData: generateTrendData(87, 15)
    },
    {
      title: "Thermal",
      icon: <Thermometer size={18} className="text--accent" />,
      status: "healthy",
      percentage: 62,
      label: "Operating temperature",
      trendData: generateTrendData(62, 12)
    },
    {
      title: "Communications",
      icon: <Wifi size={18} className="text--accent" />,
      status: "warning",
      percentage: 45,
      label: "Signal strength",
      trendData: generateTrendData(45, 20)
    },
    {
      title: "On-Board Computer",
      icon: <Cpu size={18} className="text--accent" />,
      status: "healthy",
      percentage: 78,
      label: "CPU usage",
      trendData: generateTrendData(78, 18)
    }
  ];

  return (
    <div className="grid">
      {healthData.map((item) => (
        <HealthCard key={item.title} {...item} />
      ))}
    </div>
  );
}

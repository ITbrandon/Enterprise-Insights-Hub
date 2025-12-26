import React, { memo, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Activity,
  ArrowUpRight,
  ShoppingCart,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { useAuth } from "../contexts/AuthContext";
import { RevenueChart } from "../components/dashboard/RevenueChart";
import { ActivityChart } from "../components/dashboard/ActivityChart";
import { RecentActivity } from "../components/dashboard/RecentActivity";
import { TopPerformers } from "../components/dashboard/TopPerformers";

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const StatCard = memo(
  ({ title, value, change, changeLabel, icon: Icon }: StatCardProps) => {
    const isPositive = change >= 0;

    return (
      <Card className="relative overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="rounded-lg bg-primary/10 p-2">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <Badge
              variant="secondary"
              className={
                isPositive
                  ? "bg-success/10 text-success hover:bg-success/10"
                  : "bg-destructive/10 text-destructive hover:bg-destructive/10"
              }
            >
              {isPositive ? (
                <TrendingUp className="mr-1 h-3 w-3" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3" />
              )}
              {Math.abs(change)}%
            </Badge>
            <span className="text-muted-foreground">{changeLabel}</span>
          </div>
        </CardContent>
      </Card>
    );
  }
);

StatCard.displayName = "StatCard";

const DashboardPage = () => {
  const { user, isAdmin } = useAuth();

  const stats = useMemo(
    () => [
      {
        title: "Total Revenue",
        value: "$1,284,390",
        change: 12.5,
        changeLabel: "from last month",
        icon: DollarSign,
      },
      {
        title: "Active Users",
        value: "24,589",
        change: 8.2,
        changeLabel: "from last month",
        icon: Users,
      },
      {
        title: "Active Sessions",
        value: "3,421",
        change: -2.4,
        changeLabel: "from last hour",
        icon: Activity,
      },
      {
        title: "Conversions",
        value: "1,842",
        change: 15.3,
        changeLabel: "from last week",
        icon: ShoppingCart,
      },
    ],
    []
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back, {user?.name?.split(" ")[0]}
          </h1>
          <p className="text-sm text-muted-foreground">
            Here's what's happening with your platform today.
          </p>
        </div>
        {isAdmin && (
          <Badge variant="outline" className="w-fit gap-1">
            <ArrowUpRight className="h-3 w-3" />
            Live Data
          </Badge>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RevenueChart />
        </div>
        <div className="lg:col-span-3">
          <ActivityChart />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentActivity />
        <TopPerformers />
      </div>
    </div>
  );
};

export default memo(DashboardPage);

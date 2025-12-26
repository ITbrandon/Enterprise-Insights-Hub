import { memo } from "react";
import { TrendingUp, TrendingDown, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";

interface Performer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  metric: string;
  metricLabel: string;
  progress: number;
  trend: number;
}

const performers: Performer[] = [
  {
    id: "1",
    name: "Emma Thompson",
    role: "Sales Lead",
    avatar: "ET",
    metric: "$284,200",
    metricLabel: "Revenue",
    progress: 92,
    trend: 15.2,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Account Executive",
    avatar: "MC",
    metric: "$198,500",
    metricLabel: "Revenue",
    progress: 78,
    trend: 8.4,
  },
  {
    id: "3",
    name: "Jessica Williams",
    role: "Sales Manager",
    avatar: "JW",
    metric: "$156,800",
    metricLabel: "Revenue",
    progress: 65,
    trend: -2.1,
  },
  {
    id: "4",
    name: "David Rodriguez",
    role: "Business Dev",
    avatar: "DR",
    metric: "$142,300",
    metricLabel: "Revenue",
    progress: 58,
    trend: 12.8,
  },
  {
    id: "5",
    name: "Sophie Laurent",
    role: "Key Accounts",
    avatar: "SL",
    metric: "$128,900",
    metricLabel: "Revenue",
    progress: 52,
    trend: 5.6,
  },
];

const PerformerRow = memo(({ performer }: { performer: Performer }) => {
  const isPositive = performer.trend >= 0;

  return (
    <div className="flex items-center gap-4 py-3">
      <Avatar className="h-9 w-9">
        <AvatarFallback className="bg-primary/10 text-xs text-primary">
          {performer.avatar}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{performer.name}</p>
            <p className="text-xs text-muted-foreground">{performer.role}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">{performer.metric}</p>
            <div className="flex items-center justify-end gap-1 text-xs">
              {isPositive ? (
                <TrendingUp className="h-3 w-3 text-success" />
              ) : (
                <TrendingDown className="h-3 w-3 text-destructive" />
              )}
              <span
                className={isPositive ? "text-success" : "text-destructive"}
              >
                {Math.abs(performer.trend)}%
              </span>
            </div>
          </div>
        </div>
        <Progress value={performer.progress} className="mt-2 h-1.5" />
      </div>
    </div>
  );
});

PerformerRow.displayName = "PerformerRow";

const TopPerformersComponent = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium">Top Performers</CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="divide-y divide-border">
          {performers.map((performer) => (
            <PerformerRow key={performer.id} performer={performer} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export const TopPerformers = memo(TopPerformersComponent);
TopPerformers.displayName = "TopPerformers";

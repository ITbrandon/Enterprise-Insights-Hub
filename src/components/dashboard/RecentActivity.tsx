import { memo } from "react";
import {
  UserPlus,
  CreditCard,
  FileText,
  Settings,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { ScrollArea } from "../../components/ui/scroll-area";

interface Activity {
  id: string;
  type: "user" | "payment" | "report" | "setting" | "alert";
  title: string;
  description: string;
  time: string;
  user: {
    name: string;
    avatar: string;
  };
}

const activityIcons = {
  user: UserPlus,
  payment: CreditCard,
  report: FileText,
  setting: Settings,
  alert: AlertTriangle,
};

const activityColors = {
  user: "bg-chart-1/10 text-chart-1",
  payment: "bg-chart-2/10 text-chart-2",
  report: "bg-chart-4/10 text-chart-4",
  setting: "bg-muted text-muted-foreground",
  alert: "bg-warning/10 text-warning",
};

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "user",
    title: "New user registered",
    description: "john.doe@company.com joined the platform",
    time: "2 min ago",
    user: { name: "John Doe", avatar: "JD" },
  },
  {
    id: "2",
    type: "payment",
    title: "Payment received",
    description: "Enterprise plan subscription - $2,400",
    time: "15 min ago",
    user: { name: "Acme Corp", avatar: "AC" },
  },
  {
    id: "3",
    type: "alert",
    title: "High CPU usage detected",
    description: "Server us-east-1 reached 92% capacity",
    time: "32 min ago",
    user: { name: "System", avatar: "SY" },
  },
  {
    id: "4",
    type: "report",
    title: "Monthly report generated",
    description: "December 2024 analytics report is ready",
    time: "1 hour ago",
    user: { name: "Analytics", avatar: "AN" },
  },
  {
    id: "5",
    type: "setting",
    title: "Settings updated",
    description: "Email notifications preferences changed",
    time: "2 hours ago",
    user: { name: "Sarah Chen", avatar: "SC" },
  },
  {
    id: "6",
    type: "user",
    title: "Team member invited",
    description: "alex.morgan@company.com was invited",
    time: "3 hours ago",
    user: { name: "Admin", avatar: "AD" },
  },
];

const ActivityItem = memo(({ activity }: { activity: Activity }) => {
  const Icon = activityIcons[activity.type];
  const colorClass = activityColors[activity.type];

  return (
    <div className="flex items-start gap-3 py-3">
      <div className={`rounded-lg p-2 ${colorClass}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium truncate">{activity.title}</p>
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {activity.time}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground truncate">
          {activity.description}
        </p>
      </div>
    </div>
  );
});

ActivityItem.displayName = "ActivityItem";

const RecentActivityComponent = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium">Recent Activity</CardTitle>
        <Badge variant="secondary" className="font-normal">
          Live
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-80 px-6">
          <div className="divide-y divide-border">
            {mockActivities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export const RecentActivity = memo(RecentActivityComponent);
RecentActivity.displayName = "RecentActivity";

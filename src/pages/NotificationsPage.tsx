import { memo, useState, useCallback } from "react";
import {
  Bell,
  Check,
  Trash2,
  UserPlus,
  AlertTriangle,
  CreditCard,
  Shield,
  Settings,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ScrollArea } from "../components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { cn } from "../lib/utils";

interface Notification {
  id: string;
  type: "user" | "alert" | "payment" | "security" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const iconMap = {
  user: UserPlus,
  alert: AlertTriangle,
  payment: CreditCard,
  security: Shield,
  system: Settings,
};

const colorMap = {
  user: "bg-chart-1/10 text-chart-1",
  alert: "bg-warning/10 text-warning",
  payment: "bg-chart-2/10 text-chart-2",
  security: "bg-chart-4/10 text-chart-4",
  system: "bg-muted text-muted-foreground",
};

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "user",
    title: "New team member joined",
    description: "Alex Morgan joined the Engineering team",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: "2",
    type: "alert",
    title: "High CPU usage detected",
    description: "Server us-east-1 reached 92% CPU capacity",
    time: "15 minutes ago",
    read: false,
  },
  {
    id: "3",
    type: "payment",
    title: "Payment received",
    description: "Enterprise subscription renewed - $2,400",
    time: "1 hour ago",
    read: false,
  },
  {
    id: "4",
    type: "security",
    title: "New login detected",
    description: "Login from new device in San Francisco, CA",
    time: "2 hours ago",
    read: true,
  },
  {
    id: "5",
    type: "system",
    title: "Scheduled maintenance",
    description: "System maintenance scheduled for Dec 28, 2024",
    time: "3 hours ago",
    read: true,
  },
  {
    id: "6",
    type: "user",
    title: "Role updated",
    description: "Your role has been updated to Admin",
    time: "Yesterday",
    read: true,
  },
];

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter === "read") return n.read;
    return true;
  });

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Notifications
            </h1>
            <p className="text-sm text-muted-foreground">
              Stay updated on important events
            </p>
          </div>
          {unreadCount > 0 && (
            <Badge variant="secondary">{unreadCount} unread</Badge>
          )}
        </div>
        <Button variant="outline" onClick={markAllRead} className="gap-2">
          <Check className="h-4 w-4" />
          Mark all as read
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
              <TabsTrigger value="read">Read</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[600px]">
            {filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Bell className="h-12 w-12 text-muted-foreground/30" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">
                  No notifications
                </p>
                <p className="text-xs text-muted-foreground">
                  You're all caught up!
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredNotifications.map((notification) => {
                  const Icon = iconMap[notification.type];
                  const colorClass = colorMap[notification.type];

                  return (
                    <div
                      key={notification.id}
                      className={cn(
                        "flex items-start gap-4 p-4 transition-colors hover:bg-muted/50",
                        !notification.read && "bg-primary/5"
                      )}
                    >
                      <div className={cn("rounded-lg p-2", colorClass)}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p
                              className={cn(
                                "text-sm",
                                !notification.read && "font-medium"
                              )}
                            >
                              {notification.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {notification.description}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {notification.time}
                            </p>
                          </div>
                          <div className="flex gap-1">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => markAsRead(notification.id)}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default memo(NotificationsPage);

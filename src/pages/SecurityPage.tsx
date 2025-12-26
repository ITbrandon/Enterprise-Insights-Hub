import { memo } from "react";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Globe,
  Key,
  Lock,
  Monitor,
  Smartphone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";

interface SecurityEvent {
  id: string;
  type: "success" | "warning" | "error";
  title: string;
  description: string;
  time: string;
  location: string;
  device: string;
}

const securityEvents: SecurityEvent[] = [
  {
    id: "1",
    type: "success",
    title: "Successful login",
    description: "Login from recognized device",
    time: "Today, 10:30 AM",
    location: "San Francisco, CA",
    device: "MacBook Pro",
  },
  {
    id: "2",
    type: "warning",
    title: "New device detected",
    description: "First login from this device",
    time: "Yesterday, 3:15 PM",
    location: "New York, NY",
    device: "iPhone 15 Pro",
  },
  {
    id: "3",
    type: "success",
    title: "Password changed",
    description: "Password successfully updated",
    time: "Dec 22, 2024",
    location: "San Francisco, CA",
    device: "MacBook Pro",
  },
  {
    id: "4",
    type: "error",
    title: "Failed login attempt",
    description: "Incorrect password (3 attempts)",
    time: "Dec 20, 2024",
    location: "Unknown",
    device: "Unknown",
  },
];

const eventIcons = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertTriangle,
};

const eventColors = {
  success: "text-success",
  warning: "text-warning",
  error: "text-destructive",
};

const SecurityPage = () => {
  const securityScore = 85;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Security</h1>
        <p className="text-sm text-muted-foreground">
          Monitor and manage your account security
        </p>
      </div>

      {/* Security Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Security Score
          </CardTitle>
          <CardDescription>
            Your overall security posture based on enabled features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative h-32 w-32">
              <svg className="h-32 w-32 -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="hsl(var(--muted))"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${(securityScore / 100) * 352} 352`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">{securityScore}</span>
                <span className="text-xs text-muted-foreground">of 100</span>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Two-Factor Authentication</span>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    Enabled
                  </Badge>
                </div>
                <Progress value={100} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Password Strength</span>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    Strong
                  </Badge>
                </div>
                <Progress value={90} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Recovery Options</span>
                  <Badge variant="outline" className="bg-warning/10 text-warning">
                    Partial
                  </Badge>
                </div>
                <Progress value={60} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Features */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-chart-1/10 p-2">
                <Key className="h-5 w-5 text-chart-1" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">Two-Factor Auth</h3>
                <p className="text-sm text-muted-foreground">
                  Authenticator app enabled
                </p>
                <Button variant="outline" size="sm" className="mt-3">
                  Manage
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-chart-2/10 p-2">
                <Lock className="h-5 w-5 text-chart-2" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">Password</h3>
                <p className="text-sm text-muted-foreground">
                  Last changed 3 months ago
                </p>
                <Button variant="outline" size="sm" className="mt-3">
                  Change
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-chart-4/10 p-2">
                <Monitor className="h-5 w-5 text-chart-4" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">Active Sessions</h3>
                <p className="text-sm text-muted-foreground">
                  3 devices currently active
                </p>
                <Button variant="outline" size="sm" className="mt-3">
                  View All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Events */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Security Events</CardTitle>
          <CardDescription>
            Activity log for your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {securityEvents.map((event) => {
              const Icon = eventIcons[event.type];
              const colorClass = eventColors[event.type];

              return (
                <div
                  key={event.id}
                  className="flex items-start gap-4 rounded-lg border border-border p-4"
                >
                  <Icon className={`h-5 w-5 mt-0.5 ${colorClass}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {event.description}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {event.time}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Globe className="h-3 w-3" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1">
                        {event.device.includes("iPhone") ? (
                          <Smartphone className="h-3 w-3" />
                        ) : (
                          <Monitor className="h-3 w-3" />
                        )}
                        {event.device}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default memo(SecurityPage);

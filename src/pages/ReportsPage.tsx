import { memo } from "react";
import {
  FileText,
  Download,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

interface Report {
  id: string;
  name: string;
  type: string;
  generatedAt: string;
  status: "completed" | "processing" | "failed";
  size: string;
}

const reports: Report[] = [
  {
    id: "1",
    name: "Monthly Revenue Report",
    type: "Financial",
    generatedAt: "Dec 25, 2024 at 10:30 AM",
    status: "completed",
    size: "2.4 MB",
  },
  {
    id: "2",
    name: "User Activity Summary",
    type: "Analytics",
    generatedAt: "Dec 24, 2024 at 3:15 PM",
    status: "completed",
    size: "1.8 MB",
  },
  {
    id: "3",
    name: "Q4 Performance Metrics",
    type: "Performance",
    generatedAt: "Dec 24, 2024 at 9:00 AM",
    status: "processing",
    size: "-",
  },
  {
    id: "4",
    name: "Security Audit Log",
    type: "Security",
    generatedAt: "Dec 23, 2024 at 2:45 PM",
    status: "completed",
    size: "4.1 MB",
  },
  {
    id: "5",
    name: "Customer Acquisition Report",
    type: "Marketing",
    generatedAt: "Dec 22, 2024 at 11:00 AM",
    status: "failed",
    size: "-",
  },
  {
    id: "6",
    name: "Infrastructure Usage Report",
    type: "Technical",
    generatedAt: "Dec 21, 2024 at 5:30 PM",
    status: "completed",
    size: "3.2 MB",
  },
];

const statusConfig = {
  completed: {
    icon: CheckCircle,
    label: "Completed",
    className: "bg-success/10 text-success border-success/20",
  },
  processing: {
    icon: Clock,
    label: "Processing",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  failed: {
    icon: AlertCircle,
    label: "Failed",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

const ReportsPage = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
          <p className="text-sm text-muted-foreground">
            View and download generated reports
          </p>
        </div>
        <Button className="gap-2">
          <FileText className="h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Reports Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => {
          const status = statusConfig[report.status];
          const StatusIcon = status.icon;

          return (
            <Card key={report.id} className="relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-sm font-medium">
                        {report.name}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {report.type}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {report.generatedAt}
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={status.className}>
                    <StatusIcon className="mr-1 h-3 w-3" />
                    {status.label}
                  </Badge>
                  {report.status === "completed" && (
                    <span className="text-xs text-muted-foreground">
                      {report.size}
                    </span>
                  )}
                </div>

                {report.status === "completed" && (
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <Download className="h-3 w-3" />
                    Download
                  </Button>
                )}
                {report.status === "failed" && (
                  <Button variant="outline" size="sm" className="w-full">
                    Retry
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default memo(ReportsPage);

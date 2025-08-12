import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  variant?: "default" | "success" | "warning" | "danger";
}

export function StatsCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  variant = "default" 
}: StatsCardProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case "success":
        return "border-success/20 bg-success-muted";
      case "warning":
        return "border-primary/20 bg-primary-muted";
      case "danger":
        return "border-danger/20 bg-danger-muted";
      default:
        return "border-border bg-card";
    }
  };

  const getIconClasses = () => {
    switch (variant) {
      case "success":
        return "text-success";
      case "warning":
        return "text-primary";
      case "danger":
        return "text-danger";
      default:
        return "text-primary";
    }
  };

  const getChangeClasses = () => {
    if (!change) return "";
    const isPositive = change.startsWith("+");
    return isPositive ? "text-success" : "text-danger";
  };

  return (
    <Card className={`transition-all hover:shadow-md ${getVariantClasses()}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${getIconClasses()}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {change && (
          <p className={`text-xs ${getChangeClasses()}`}>
            {change} par rapport au mois dernier
          </p>
        )}
      </CardContent>
    </Card>
  );
}
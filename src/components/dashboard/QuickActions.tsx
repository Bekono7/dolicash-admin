import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Plus, 
  Users, 
  PhoneCall, 
  FileText,
  Download,
  AlertTriangle
} from "lucide-react";

export function QuickActions() {
  const actions = [
    {
      label: "Nouveau prêt",
      icon: Plus,
      variant: "default" as const,
      action: () => console.log("Nouveau prêt")
    },
    {
      label: "Ajouter client",
      icon: Users,
      variant: "outline" as const,
      action: () => console.log("Ajouter client")
    },
    {
      label: "Relances en retard",
      icon: PhoneCall,
      variant: "outline" as const,
      action: () => console.log("Relances")
    },
    {
      label: "Générer rapport",
      icon: FileText,
      variant: "outline" as const,
      action: () => console.log("Rapport")
    },
    {
      label: "Export données",
      icon: Download,
      variant: "outline" as const,
      action: () => console.log("Export")
    },
    {
      label: "Alertes sécurité",
      icon: AlertTriangle,
      variant: "outline" as const,
      action: () => console.log("Alertes")
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Actions rapides</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              className="flex flex-col h-20 gap-2 p-4"
              onClick={action.action}
            >
              <action.icon className="w-5 h-5" />
              <span className="text-xs text-center">{action.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
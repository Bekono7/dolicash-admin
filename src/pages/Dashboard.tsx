import { StatsCard } from "@/components/dashboard/StatsCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Banknote, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Euro
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const recentLoans = [
    { id: "PR001", client: "Jean Dupont", amount: "3.3M FCFA", status: "approved", date: "2024-01-15" },
    { id: "PR002", client: "Marie Martin", amount: "2M FCFA", status: "pending", date: "2024-01-15" },
    { id: "PR003", client: "Pierre Durand", amount: "5.3M FCFA", status: "approved", date: "2024-01-14" },
    { id: "PR004", client: "Sophie Moreau", amount: "1.6M FCFA", status: "rejected", date: "2024-01-14" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge variant="default" className="bg-success text-success-foreground">Approuvé</Badge>;
      case "pending":
        return <Badge variant="outline" className="border-primary text-primary">En attente</Badge>;
      case "rejected":
        return <Badge variant="outline" className="border-danger text-danger">Rejeté</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Aperçu de l'activité DoliCash
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Clients actifs"
          value="1,247"
          change="+12%"
          icon={Users}
          variant="success"
        />
        <StatsCard
          title="Prêts en cours"
          value="342"
          change="+8%"
          icon={Banknote}
          variant="default"
        />
        <StatsCard
          title="Montant total"
          value="1.6B FCFA"
          change="+15%"
          icon={Euro}
          variant="success"
        />
        <StatsCard
          title="Retards de paiement"
          value="23"
          change="-5%"
          icon={AlertTriangle}
          variant="danger"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Recent Loans */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Banknote className="w-5 h-5 text-primary" />
                Prêts récents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentLoans.map((loan) => (
                  <div key={loan.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {loan.client.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{loan.client}</p>
                        <p className="text-sm text-muted-foreground">{loan.id} • {loan.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-foreground">{loan.amount}</span>
                      {getStatusBadge(loan.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <QuickActions />
          
          {/* Status Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">État du système</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-success" />
                <div>
                  <p className="font-medium text-foreground">Système opérationnel</p>
                  <p className="text-sm text-muted-foreground">Tous les services fonctionnent</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">23 relances en attente</p>
                  <p className="text-sm text-muted-foreground">À traiter aujourd'hui</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-success" />
                <div>
                  <p className="font-medium text-foreground">Performance +15%</p>
                  <p className="text-sm text-muted-foreground">Ce mois vs précédent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
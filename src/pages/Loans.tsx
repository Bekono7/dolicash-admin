import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Banknote, 
  Search, 
  Plus, 
  MoreHorizontal, 
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  Euro
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Loans() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loans = [
    {
      id: "PR001",
      client: "Jean Dupont",
      clientId: "U001",
      amount: 5000,
      rate: 8.5,
      duration: 24,
      status: "active",
      startDate: "2023-12-01",
      endDate: "2025-12-01",
      remainingAmount: 3200,
      nextPayment: "2024-02-01",
      monthlyPayment: 235
    },
    {
      id: "PR002",
      client: "Marie Martin",
      clientId: "U002",
      amount: 3000,
      rate: 9.2,
      duration: 12,
      status: "pending",
      startDate: "2024-01-15",
      endDate: "2025-01-15",
      remainingAmount: 3000,
      nextPayment: "-",
      monthlyPayment: 275
    },
    {
      id: "PR003",
      client: "Pierre Durand",
      clientId: "U003",
      amount: 8000,
      rate: 7.8,
      duration: 36,
      status: "overdue",
      startDate: "2023-06-15",
      endDate: "2026-06-15",
      remainingAmount: 6100,
      nextPayment: "2024-01-10",
      monthlyPayment: 245
    },
    {
      id: "PR004",
      client: "Sophie Moreau",
      clientId: "U004",
      amount: 12000,
      rate: 7.2,
      duration: 48,
      status: "completed",
      startDate: "2022-03-01",
      endDate: "2024-01-01",
      remainingAmount: 0,
      nextPayment: "-",
      monthlyPayment: 285
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-success text-success-foreground">
            <CheckCircle className="w-3 h-3 mr-1" />
            Actif
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="outline" className="border-primary text-primary">
            <Clock className="w-3 h-3 mr-1" />
            En attente
          </Badge>
        );
      case "overdue":
        return (
          <Badge variant="outline" className="border-danger text-danger">
            <AlertTriangle className="w-3 h-3 mr-1" />
            En retard
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="outline" className="border-muted-foreground text-muted-foreground">
            <CheckCircle className="w-3 h-3 mr-1" />
            Terminé
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount);
  };

  const filteredLoans = loans.filter(loan => {
    const matchesSearch = loan.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         loan.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || loan.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Banknote className="w-8 h-8 text-primary" />
            Gestion des prêts
          </h1>
          <p className="text-muted-foreground">
            Suivi et gestion de tous les prêts accordés
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Nouveau prêt
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Prêts actifs</p>
                <p className="text-2xl font-bold text-foreground">342</p>
                <p className="text-xs text-success">+8% ce mois</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Montant total</p>
                <p className="text-2xl font-bold text-foreground">1.6B FCFA</p>
                <p className="text-xs text-success">+15% ce mois</p>
              </div>
              <Euro className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">En retard</p>
                <p className="text-2xl font-bold text-danger">23</p>
                <p className="text-xs text-danger">-5% ce mois</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-danger" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Taux moyen</p>
                <p className="text-2xl font-bold text-foreground">8.2%</p>
                <p className="text-xs text-muted-foreground">Stable</p>
              </div>
              <TrendingDown className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres et recherche</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par client ou ID prêt..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="active">Actifs</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="overdue">En retard</SelectItem>
                <SelectItem value="completed">Terminés</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Loans Table */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des prêts ({filteredLoans.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prêt</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Taux</TableHead>
                <TableHead>Durée</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Reste à payer</TableHead>
                <TableHead>Prochain paiement</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLoans.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{loan.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {loan.startDate} → {loan.endDate}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-primary">
                          {loan.client.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{loan.client}</p>
                        <p className="text-sm text-muted-foreground">{loan.clientId}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(loan.amount)}
                  </TableCell>
                  <TableCell>{loan.rate}%</TableCell>
                  <TableCell>{loan.duration} mois</TableCell>
                  <TableCell>{getStatusBadge(loan.status)}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold text-foreground">
                        {formatCurrency(loan.remainingAmount)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(loan.monthlyPayment)}/mois
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {loan.nextPayment !== "-" && (
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">{loan.nextPayment}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Voir détails</DropdownMenuItem>
                        <DropdownMenuItem>Échéancier</DropdownMenuItem>
                        <DropdownMenuItem>Modifier conditions</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Envoyer relance</DropdownMenuItem>
                        <DropdownMenuItem className="text-danger">
                          Suspendre prêt
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
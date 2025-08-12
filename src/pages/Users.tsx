import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Users as UsersIcon, 
  Search,
  Filter, 
  MoreHorizontal, 
  UserPlus, 
  Eye,
  Edit,
  Ban,
  CheckCircle,
  XCircle,
  AlertTriangle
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

export default function Users() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const users = [
    { 
      id: "U001", 
      name: "Jean Dupont", 
      email: "jean.dupont@email.com", 
      phone: "06.12.34.56.78",
      status: "active", 
      creditScore: 750,
      totalLoans: 3,
      totalAmount: "9.9M FCFA",
      joinDate: "2023-06-15",
      lastActivity: "2024-01-15"
    },
    { 
      id: "U002", 
      name: "Marie Martin", 
      email: "marie.martin@email.com", 
      phone: "06.98.76.54.32",
      status: "pending", 
      creditScore: 680,
      totalLoans: 1,
      totalAmount: "2M FCFA",
      joinDate: "2024-01-10",
      lastActivity: "2024-01-14"
    },
    { 
      id: "U003", 
      name: "Pierre Durand", 
      email: "pierre.durand@email.com", 
      phone: "06.11.22.33.44",
      status: "suspended", 
      creditScore: 520,
      totalLoans: 2,
      totalAmount: "5.3M FCFA",
      joinDate: "2023-08-20",
      lastActivity: "2024-01-12"
    },
    { 
      id: "U004", 
      name: "Sophie Moreau", 
      email: "sophie.moreau@email.com", 
      phone: "06.55.66.77.88",
      status: "active", 
      creditScore: 820,
      totalLoans: 5,
      totalAmount: "16.5M FCFA",
      joinDate: "2023-03-12",
      lastActivity: "2024-01-15"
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
            <AlertTriangle className="w-3 h-3 mr-1" />
            En attente
          </Badge>
        );
      case "suspended":
        return (
          <Badge variant="outline" className="border-danger text-danger">
            <XCircle className="w-3 h-3 mr-1" />
            Suspendu
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCreditScoreColor = (score: number) => {
    if (score >= 750) return "text-success";
    if (score >= 650) return "text-primary";
    return "text-danger";
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <UsersIcon className="w-8 h-8 text-primary" />
            Gestion des utilisateurs
          </h1>
          <p className="text-muted-foreground">
            Gérez les clients et leurs informations
          </p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          Nouvel utilisateur
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total utilisateurs</p>
                <p className="text-2xl font-bold text-foreground">1,247</p>
              </div>
              <UsersIcon className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Actifs</p>
                <p className="text-2xl font-bold text-success">1,089</p>
              </div>
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">En attente</p>
                <p className="text-2xl font-bold text-primary">135</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Suspendus</p>
                <p className="text-2xl font-bold text-danger">23</p>
              </div>
              <XCircle className="w-8 h-8 text-danger" />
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
                placeholder="Rechercher par nom ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant={statusFilter === "all" ? "default" : "outline"}
                onClick={() => setStatusFilter("all")}
              >
                Tous
              </Button>
              <Button 
                variant={statusFilter === "active" ? "default" : "outline"}
                onClick={() => setStatusFilter("active")}
              >
                Actifs
              </Button>
              <Button 
                variant={statusFilter === "pending" ? "default" : "outline"}
                onClick={() => setStatusFilter("pending")}
              >
                En attente
              </Button>
              <Button 
                variant={statusFilter === "suspended" ? "default" : "outline"}
                onClick={() => setStatusFilter("suspended")}
              >
                Suspendus
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des utilisateurs ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Utilisateur</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Score crédit</TableHead>
                <TableHead>Prêts</TableHead>
                <TableHead>Montant total</TableHead>
                <TableHead>Dernière activité</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm text-foreground">{user.email}</p>
                      <p className="text-sm text-muted-foreground">{user.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getCreditScoreColor(user.creditScore)}`}>
                      {user.creditScore}
                    </span>
                  </TableCell>
                  <TableCell>{user.totalLoans} prêt(s)</TableCell>
                  <TableCell className="font-semibold">{user.totalAmount}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {user.lastActivity}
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
                        <DropdownMenuItem className="gap-2">
                          <Eye className="w-4 h-4" />
                          Voir détails
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Edit className="w-4 h-4" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2 text-danger">
                          <Ban className="w-4 h-4" />
                          Suspendre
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
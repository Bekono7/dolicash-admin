import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  PhoneCall, 
  Search, 
  Plus, 
  Send,
  Mail,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  Calendar,
  User,
  Euro
} from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function Reminders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const reminders = [
    {
      id: "R001",
      client: "Jean Dupont",
      clientId: "U001",
      loanId: "PR001",
      type: "payment",
      status: "pending",
      dueDate: "2024-01-18",
      amount: 235,
      daysOverdue: 3,
      method: "email",
      lastContact: "2024-01-15",
      attempts: 2,
      priority: "high"
    },
    {
      id: "R002",
      client: "Pierre Durand",
      clientId: "U003",
      loanId: "PR003",
      type: "payment",
      status: "sent",
      dueDate: "2024-01-10",
      amount: 245,
      daysOverdue: 8,
      method: "sms",
      lastContact: "2024-01-16",
      attempts: 4,
      priority: "urgent"
    },
    {
      id: "R003",
      client: "Marie Martin",
      clientId: "U002",
      loanId: "PR002",
      type: "document",
      status: "completed",
      dueDate: "2024-01-20",
      amount: 0,
      daysOverdue: 0,
      method: "phone",
      lastContact: "2024-01-14",
      attempts: 1,
      priority: "low"
    },
    {
      id: "R004",
      client: "Sophie Moreau",
      clientId: "U004",
      loanId: "PR004",
      type: "renewal",
      status: "pending",
      dueDate: "2024-01-25",
      amount: 0,
      daysOverdue: 0,
      method: "email",
      lastContact: "2024-01-12",
      attempts: 1,
      priority: "medium"
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="border-primary text-primary">
            <Clock className="w-3 h-3 mr-1" />
            En attente
          </Badge>
        );
      case "sent":
        return (
          <Badge className="bg-primary text-primary-foreground">
            <Send className="w-3 h-3 mr-1" />
            Envoyé
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-success text-success-foreground">
            <CheckCircle className="w-3 h-3 mr-1" />
            Terminé
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge className="bg-danger text-danger-foreground">Urgent</Badge>;
      case "high":
        return <Badge className="bg-primary text-primary-foreground">Élevé</Badge>;
      case "medium":
        return <Badge variant="outline">Moyen</Badge>;
      case "low":
        return <Badge variant="outline" className="text-muted-foreground">Faible</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "email":
        return <Mail className="w-4 h-4" />;
      case "sms":
        return <MessageSquare className="w-4 h-4" />;
      case "phone":
        return <PhoneCall className="w-4 h-4" />;
      default:
        return <Send className="w-4 h-4" />;
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount === 0) return "-";
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount);
  };

  const filteredReminders = reminders.filter(reminder => {
    const matchesSearch = reminder.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reminder.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || reminder.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <PhoneCall className="w-8 h-8 text-primary" />
            Gestion des relances
          </h1>
          <p className="text-muted-foreground">
            Suivi et automatisation des relances clients
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle relance
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle relance</DialogTitle>
              <DialogDescription>
                Configurez une nouvelle relance pour un client.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="client">Client</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un client" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="U001">Jean Dupont</SelectItem>
                    <SelectItem value="U002">Marie Martin</SelectItem>
                    <SelectItem value="U003">Pierre Durand</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Type de relance</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Type de relance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payment">Paiement en retard</SelectItem>
                    <SelectItem value="document">Documents manquants</SelectItem>
                    <SelectItem value="renewal">Renouvellement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="method">Méthode</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Méthode de contact" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="phone">Téléphone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message"
                  placeholder="Tapez votre message ici..."
                  className="min-h-[100px]"
                />
              </div>
              <Button className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Envoyer la relance
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Relances actives</p>
                <p className="text-2xl font-bold text-foreground">47</p>
                <p className="text-xs text-primary">+12 cette semaine</p>
              </div>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Taux de réponse</p>
                <p className="text-2xl font-bold text-success">78%</p>
                <p className="text-xs text-success">+5% ce mois</p>
              </div>
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Urgentes</p>
                <p className="text-2xl font-bold text-danger">8</p>
                <p className="text-xs text-danger">À traiter aujourd'hui</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-danger" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Montant total</p>
                <p className="text-2xl font-bold text-foreground">8.2M FCFA</p>
                <p className="text-xs text-muted-foreground">En attente</p>
              </div>
              <Euro className="w-8 h-8 text-primary" />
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
                placeholder="Rechercher par client ou ID relance..."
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
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="sent">Envoyées</SelectItem>
                <SelectItem value="completed">Terminées</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reminders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des relances ({filteredReminders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Relance</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priorité</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Retard</TableHead>
                <TableHead>Méthode</TableHead>
                <TableHead>Tentatives</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReminders.map((reminder) => (
                <TableRow key={reminder.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{reminder.id}</p>
                      <p className="text-sm text-muted-foreground">
                        Échéance: {reminder.dueDate}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{reminder.client}</p>
                        <p className="text-sm text-muted-foreground">{reminder.loanId}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {reminder.type === "payment" && "Paiement"}
                      {reminder.type === "document" && "Document"}
                      {reminder.type === "renewal" && "Renouvellement"}
                    </Badge>
                  </TableCell>
                  <TableCell>{getPriorityBadge(reminder.priority)}</TableCell>
                  <TableCell>{getStatusBadge(reminder.status)}</TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(reminder.amount)}
                  </TableCell>
                  <TableCell>
                    {reminder.daysOverdue > 0 ? (
                      <span className="text-danger font-medium">
                        {reminder.daysOverdue} jours
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getMethodIcon(reminder.method)}
                      <span className="capitalize">{reminder.method}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {reminder.attempts} tentative(s)
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button size="sm" variant="outline">
                        <Send className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <PhoneCall className="w-4 h-4" />
                      </Button>
                    </div>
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
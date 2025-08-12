import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Search, 
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Users,
  Globe,
  Lock,
  Unlock,
  Ban,
  Clock,
  TrendingUp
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Security() {
  const [searchTerm, setSearchTerm] = useState("");
  const [logTypeFilter, setLogTypeFilter] = useState("all");

  const securityLogs = [
    {
      id: "SEC001",
      timestamp: "2024-01-15 14:30:25",
      event: "login_success",
      user: "admin@dolicash.com",
      ip: "192.168.1.100",
      severity: "info",
      description: "Connexion administrateur réussie",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      id: "SEC002",
      timestamp: "2024-01-15 14:25:12",
      event: "login_failed",
      user: "unknown@email.com",
      ip: "203.0.113.45",
      severity: "warning",
      description: "Tentative de connexion avec identifiants incorrects",
      userAgent: "Unknown Bot Agent"
    },
    {
      id: "SEC003",
      timestamp: "2024-01-15 14:20:08",
      event: "data_access",
      user: "manager@dolicash.com",
      ip: "192.168.1.105",
      severity: "info",
      description: "Accès aux données client PR001",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"
    },
    {
      id: "SEC004",
      timestamp: "2024-01-15 14:15:33",
      event: "suspicious_activity",
      user: "user@suspicious.com",
      ip: "198.51.100.42",
      severity: "critical",
      description: "Tentatives multiples d'accès non autorisé",
      userAgent: "Automated Scanner v2.1"
    },
    {
      id: "SEC005",
      timestamp: "2024-01-15 14:10:17",
      event: "config_change",
      user: "admin@dolicash.com",
      ip: "192.168.1.100",
      severity: "warning",
      description: "Modification des paramètres de sécurité",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }
  ];

  const threatAlerts = [
    {
      id: "THR001",
      type: "bruteforce",
      severity: "high",
      status: "active",
      source: "203.0.113.45",
      description: "Tentatives de force brute détectées",
      occurrences: 15,
      firstSeen: "2024-01-15 14:20:00",
      lastSeen: "2024-01-15 14:45:00"
    },
    {
      id: "THR002",
      type: "anomaly",
      severity: "medium",
      status: "investigating",
      source: "198.51.100.42",
      description: "Activité inhabituelle détectée",
      occurrences: 8,
      firstSeen: "2024-01-15 13:30:00",
      lastSeen: "2024-01-15 14:15:00"
    },
    {
      id: "THR003",
      type: "unauthorized_access",
      severity: "critical",
      status: "blocked",
      source: "Unknown",
      description: "Tentative d'accès non autorisé aux données",
      occurrences: 3,
      firstSeen: "2024-01-15 12:45:00",
      lastSeen: "2024-01-15 12:50:00"
    }
  ];

  const activeUsers = [
    {
      id: "US001",
      email: "admin@dolicash.com",
      role: "Admin",
      lastActivity: "2024-01-15 14:45:00",
      ip: "192.168.1.100",
      location: "Paris, France",
      status: "active",
      sessionDuration: "2h 15m"
    },
    {
      id: "US002",
      email: "manager@dolicash.com",
      role: "Manager",
      lastActivity: "2024-01-15 14:20:00",
      ip: "192.168.1.105",
      location: "Lyon, France",
      status: "active",
      sessionDuration: "45m"
    },
    {
      id: "US003",
      email: "operator@dolicash.com",
      role: "Operator",
      lastActivity: "2024-01-15 13:30:00",
      ip: "192.168.1.110",
      location: "Marseille, France",
      status: "idle",
      sessionDuration: "3h 20m"
    }
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge className="bg-danger text-danger-foreground">Critique</Badge>;
      case "high":
        return <Badge className="bg-primary text-primary-foreground">Élevé</Badge>;
      case "warning":
        return <Badge variant="outline" className="border-primary text-primary">Attention</Badge>;
      case "medium":
        return <Badge variant="outline" className="border-primary text-primary">Moyen</Badge>;
      case "info":
        return <Badge variant="outline">Info</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-success text-success-foreground">
            <Activity className="w-3 h-3 mr-1" />
            Actif
          </Badge>
        );
      case "blocked":
        return (
          <Badge variant="outline" className="border-danger text-danger">
            <Ban className="w-3 h-3 mr-1" />
            Bloqué
          </Badge>
        );
      case "investigating":
        return (
          <Badge variant="outline" className="border-primary text-primary">
            <Eye className="w-3 h-3 mr-1" />
            Investigation
          </Badge>
        );
      case "idle":
        return (
          <Badge variant="outline" className="text-muted-foreground">
            <Clock className="w-3 h-3 mr-1" />
            Inactif
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getEventIcon = (event: string) => {
    switch (event) {
      case "login_success":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "login_failed":
        return <XCircle className="w-4 h-4 text-danger" />;
      case "data_access":
        return <Eye className="w-4 h-4 text-primary" />;
      case "suspicious_activity":
        return <AlertTriangle className="w-4 h-4 text-danger" />;
      case "config_change":
        return <Lock className="w-4 h-4 text-primary" />;
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const filteredLogs = securityLogs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = logTypeFilter === "all" || log.event === logTypeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            Supervision de la sécurité
          </h1>
          <p className="text-muted-foreground">
            Surveillance et audit de la sécurité du système
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Rapport complet
          </Button>
          <Button>
            <TrendingUp className="w-4 h-4 mr-2" />
            Analyse des tendances
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Alertes actives</p>
                <p className="text-2xl font-bold text-danger">3</p>
                <p className="text-xs text-danger">2 critiques</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-danger" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Utilisateurs actifs</p>
                <p className="text-2xl font-bold text-success">8</p>
                <p className="text-xs text-success">Sessions sécurisées</p>
              </div>
              <Users className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tentatives bloquées</p>
                <p className="text-2xl font-bold text-primary">47</p>
                <p className="text-xs text-primary">Dernières 24h</p>
              </div>
              <Ban className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Score sécurité</p>
                <p className="text-2xl font-bold text-success">94%</p>
                <p className="text-xs text-success">Excellent</p>
              </div>
              <Shield className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="logs" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="logs">Logs de sécurité</TabsTrigger>
          <TabsTrigger value="threats">Alertes de menaces</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs actifs</TabsTrigger>
        </TabsList>

        {/* Security Logs */}
        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Filtres et recherche</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher dans les logs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={logTypeFilter} onValueChange={setLogTypeFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Type d'événement" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les événements</SelectItem>
                    <SelectItem value="login_success">Connexions réussies</SelectItem>
                    <SelectItem value="login_failed">Échecs de connexion</SelectItem>
                    <SelectItem value="data_access">Accès aux données</SelectItem>
                    <SelectItem value="suspicious_activity">Activité suspecte</SelectItem>
                    <SelectItem value="config_change">Changements config</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Journal de sécurité ({filteredLogs.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Événement</TableHead>
                    <TableHead>Utilisateur</TableHead>
                    <TableHead>IP / Localisation</TableHead>
                    <TableHead>Sévérité</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Horodatage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getEventIcon(log.event)}
                          <span className="font-medium">{log.event}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-foreground">{log.user}</p>
                          <p className="text-sm text-muted-foreground">{log.id}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-muted-foreground" />
                          <span className="font-mono text-sm">{log.ip}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getSeverityBadge(log.severity)}</TableCell>
                      <TableCell>
                        <p className="text-sm">{log.description}</p>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {log.timestamp}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Threat Alerts */}
        <TabsContent value="threats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alertes de sécurité actives</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Menace</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Sévérité</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Occurrences</TableHead>
                    <TableHead>Période</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {threatAlerts.map((threat) => (
                    <TableRow key={threat.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-foreground">{threat.id}</p>
                          <p className="text-sm text-muted-foreground">{threat.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-muted-foreground" />
                          <span className="font-mono text-sm">{threat.source}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getSeverityBadge(threat.severity)}</TableCell>
                      <TableCell>{getStatusBadge(threat.status)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{threat.occurrences}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        <div>
                          <p>Premier: {threat.firstSeen}</p>
                          <p>Dernier: {threat.lastSeen}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Ban className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Active Users */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sessions utilisateurs actives</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Utilisateur</TableHead>
                    <TableHead>Rôle</TableHead>
                    <TableHead>IP / Localisation</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Durée session</TableHead>
                    <TableHead>Dernière activité</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {user.email.substring(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{user.email}</p>
                            <p className="text-sm text-muted-foreground">{user.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.role}</Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Globe className="w-4 h-4 text-muted-foreground" />
                            <span className="font-mono text-sm">{user.ip}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{user.location}</p>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell>{user.sessionDuration}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {user.lastActivity}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-danger">
                            <Unlock className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
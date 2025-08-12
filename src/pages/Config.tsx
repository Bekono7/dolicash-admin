import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Settings, 
  Save, 
  RefreshCw,
  Percent,
  Calendar,
  DollarSign,
  AlertTriangle,
  Info,
  CheckCircle
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function Config() {
  const { toast } = useToast();
  const [hasChanges, setHasChanges] = useState(false);

  // États pour les différentes configurations
  const [interestRates, setInterestRates] = useState({
    personal_low: 7.5,
    personal_medium: 8.5,
    personal_high: 12.0,
    business_low: 6.5,
    business_medium: 8.0,
    business_high: 11.0
  });

  const [loanConditions, setLoanConditions] = useState({
    min_amount: 1000,
    max_amount: 50000,
    min_duration: 6,
    max_duration: 60,
    min_income: 1500,
    max_debt_ratio: 35
  });

  const [automationSettings, setAutomationSettings] = useState({
    auto_approval: true,
    auto_reminders: true,
    credit_check: true,
    document_verification: true,
    sms_notifications: false,
    email_notifications: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    two_factor_auth: true,
    session_timeout: 30,
    failed_login_attempts: 3,
    password_expiry: 90,
    audit_logging: true,
    ip_whitelist: false
  });

  const handleSave = () => {
    // Simulation de sauvegarde
    toast({
      title: "Configuration sauvegardée",
      description: "Les modifications ont été appliquées avec succès.",
    });
    setHasChanges(false);
  };

  const handleReset = () => {
    // Reset aux valeurs par défaut
    setHasChanges(false);
    toast({
      title: "Configuration réinitialisée",
      description: "Les paramètres ont été remis aux valeurs par défaut.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Settings className="w-8 h-8 text-primary" />
            Configuration du système
          </h1>
          <p className="text-muted-foreground">
            Paramétrage des taux, conditions et règles métier
          </p>
        </div>
        <div className="flex gap-2">
          {hasChanges && (
            <Badge variant="outline" className="border-primary text-primary">
              <AlertTriangle className="w-3 h-3 mr-1" />
              Modifications non sauvegardées
            </Badge>
          )}
          <Button variant="outline" onClick={handleReset}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Réinitialiser
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save className="w-4 h-4" />
            Sauvegarder
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Taux d'intérêt */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Percent className="w-5 h-5 text-primary" />
              Taux d'intérêt
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Prêts personnels</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="personal_low">Risque faible</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="personal_low"
                      type="number"
                      step="0.1"
                      value={interestRates.personal_low}
                      onChange={(e) => {
                        setInterestRates(prev => ({ ...prev, personal_low: parseFloat(e.target.value) }));
                        setHasChanges(true);
                      }}
                      className="text-right"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="personal_medium">Risque moyen</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="personal_medium"
                      type="number"
                      step="0.1"
                      value={interestRates.personal_medium}
                      onChange={(e) => {
                        setInterestRates(prev => ({ ...prev, personal_medium: parseFloat(e.target.value) }));
                        setHasChanges(true);
                      }}
                      className="text-right"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="personal_high">Risque élevé</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="personal_high"
                      type="number"
                      step="0.1"
                      value={interestRates.personal_high}
                      onChange={(e) => {
                        setInterestRates(prev => ({ ...prev, personal_high: parseFloat(e.target.value) }));
                        setHasChanges(true);
                      }}
                      className="text-right"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Prêts professionnels</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="business_low">Risque faible</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="business_low"
                      type="number"
                      step="0.1"
                      value={interestRates.business_low}
                      onChange={(e) => {
                        setInterestRates(prev => ({ ...prev, business_low: parseFloat(e.target.value) }));
                        setHasChanges(true);
                      }}
                      className="text-right"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="business_medium">Risque moyen</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="business_medium"
                      type="number"
                      step="0.1"
                      value={interestRates.business_medium}
                      onChange={(e) => {
                        setInterestRates(prev => ({ ...prev, business_medium: parseFloat(e.target.value) }));
                        setHasChanges(true);
                      }}
                      className="text-right"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="business_high">Risque élevé</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="business_high"
                      type="number"
                      step="0.1"
                      value={interestRates.business_high}
                      onChange={(e) => {
                        setInterestRates(prev => ({ ...prev, business_high: parseFloat(e.target.value) }));
                        setHasChanges(true);
                      }}
                      className="text-right"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conditions de prêt */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              Conditions de prêt
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="min_amount">Montant minimum</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="min_amount"
                  type="number"
                  value={loanConditions.min_amount}
                  onChange={(e) => {
                    setLoanConditions(prev => ({ ...prev, min_amount: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">FCFA</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="max_amount">Montant maximum</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="max_amount"
                  type="number"
                  value={loanConditions.max_amount}
                  onChange={(e) => {
                    setLoanConditions(prev => ({ ...prev, max_amount: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">FCFA</span>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="min_duration">Durée minimum</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="min_duration"
                  type="number"
                  value={loanConditions.min_duration}
                  onChange={(e) => {
                    setLoanConditions(prev => ({ ...prev, min_duration: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">mois</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="max_duration">Durée maximum</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="max_duration"
                  type="number"
                  value={loanConditions.max_duration}
                  onChange={(e) => {
                    setLoanConditions(prev => ({ ...prev, max_duration: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">mois</span>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="min_income">Revenu minimum</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="min_income"
                  type="number"
                  value={loanConditions.min_income}
                  onChange={(e) => {
                    setLoanConditions(prev => ({ ...prev, min_income: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">FCFA/mois</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="max_debt_ratio">Taux d'endettement max</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="max_debt_ratio"
                  type="number"
                  value={loanConditions.max_debt_ratio}
                  onChange={(e) => {
                    setLoanConditions(prev => ({ ...prev, max_debt_ratio: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Automatisation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-primary" />
              Automatisation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto_approval">Approbation automatique</Label>
                <p className="text-sm text-muted-foreground">
                  Approuver automatiquement les prêts à faible risque
                </p>
              </div>
              <Switch
                id="auto_approval"
                checked={automationSettings.auto_approval}
                onCheckedChange={(checked) => {
                  setAutomationSettings(prev => ({ ...prev, auto_approval: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto_reminders">Relances automatiques</Label>
                <p className="text-sm text-muted-foreground">
                  Envoyer des relances automatiquement
                </p>
              </div>
              <Switch
                id="auto_reminders"
                checked={automationSettings.auto_reminders}
                onCheckedChange={(checked) => {
                  setAutomationSettings(prev => ({ ...prev, auto_reminders: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="credit_check">Vérification crédit</Label>
                <p className="text-sm text-muted-foreground">
                  Vérifier automatiquement le score de crédit
                </p>
              </div>
              <Switch
                id="credit_check"
                checked={automationSettings.credit_check}
                onCheckedChange={(checked) => {
                  setAutomationSettings(prev => ({ ...prev, credit_check: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="document_verification">Vérification documents</Label>
                <p className="text-sm text-muted-foreground">
                  Valider automatiquement les documents
                </p>
              </div>
              <Switch
                id="document_verification"
                checked={automationSettings.document_verification}
                onCheckedChange={(checked) => {
                  setAutomationSettings(prev => ({ ...prev, document_verification: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email_notifications">Notifications email</Label>
                <p className="text-sm text-muted-foreground">
                  Envoyer des notifications par email
                </p>
              </div>
              <Switch
                id="email_notifications"
                checked={automationSettings.email_notifications}
                onCheckedChange={(checked) => {
                  setAutomationSettings(prev => ({ ...prev, email_notifications: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sms_notifications">Notifications SMS</Label>
                <p className="text-sm text-muted-foreground">
                  Envoyer des notifications par SMS
                </p>
              </div>
              <Switch
                id="sms_notifications"
                checked={automationSettings.sms_notifications}
                onCheckedChange={(checked) => {
                  setAutomationSettings(prev => ({ ...prev, sms_notifications: checked }));
                  setHasChanges(true);
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Sécurité */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Paramètres de sécurité
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="two_factor_auth">Authentification 2FA</Label>
                <p className="text-sm text-muted-foreground">
                  Exiger une double authentification
                </p>
              </div>
              <Switch
                id="two_factor_auth"
                checked={securitySettings.two_factor_auth}
                onCheckedChange={(checked) => {
                  setSecuritySettings(prev => ({ ...prev, two_factor_auth: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="session_timeout">Timeout session</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="session_timeout"
                  type="number"
                  value={securitySettings.session_timeout}
                  onChange={(e) => {
                    setSecuritySettings(prev => ({ ...prev, session_timeout: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">min</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="failed_login_attempts">Tentatives de connexion</Label>
              <Input
                id="failed_login_attempts"
                type="number"
                value={securitySettings.failed_login_attempts}
                onChange={(e) => {
                  setSecuritySettings(prev => ({ ...prev, failed_login_attempts: parseInt(e.target.value) }));
                  setHasChanges(true);
                }}
                className="text-right"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Label htmlFor="password_expiry">Expiration mot de passe</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="password_expiry"
                  type="number"
                  value={securitySettings.password_expiry}
                  onChange={(e) => {
                    setSecuritySettings(prev => ({ ...prev, password_expiry: parseInt(e.target.value) }));
                    setHasChanges(true);
                  }}
                  className="text-right"
                />
                <span className="text-sm text-muted-foreground">jours</span>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="audit_logging">Audit des logs</Label>
                <p className="text-sm text-muted-foreground">
                  Enregistrer toutes les actions
                </p>
              </div>
              <Switch
                id="audit_logging"
                checked={securitySettings.audit_logging}
                onCheckedChange={(checked) => {
                  setSecuritySettings(prev => ({ ...prev, audit_logging: checked }));
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="ip_whitelist">Whitelist IP</Label>
                <p className="text-sm text-muted-foreground">
                  Restreindre l'accès par IP
                </p>
              </div>
              <Switch
                id="ip_whitelist"
                checked={securitySettings.ip_whitelist}
                onCheckedChange={(checked) => {
                  setSecuritySettings(prev => ({ ...prev, ip_whitelist: checked }));
                  setHasChanges(true);
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Info Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground mb-2">Information importante</h4>
              <p className="text-sm text-muted-foreground">
                Les modifications des taux d'intérêt et des conditions de prêt s'appliquent uniquement 
                aux nouveaux prêts. Les prêts existants conservent leurs conditions initiales. 
                Les paramètres de sécurité sont appliqués immédiatement à tous les utilisateurs.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
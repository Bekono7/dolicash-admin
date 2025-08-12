# 📚 Documentation API DoliCash

## 🌐 Base URL
```
http://localhost:8000/api
```

---

## 🔐 Authentification

### Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "admin@dolicash.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "Admin DoliCash",
      "email": "admin@dolicash.com",
      "role": "admin"
    },
    "token": "1|abc123def456..."
  }
}
```

### Logout
**POST** `/auth/logout`

**Headers:** `Authorization: Bearer {token}`

**Response:**
```json
{
  "success": true,
  "message": "Déconnexion réussie"
}
```

---

## 👥 Gestion des Utilisateurs

### Liste des utilisateurs
**GET** `/users`

**Query Parameters:**
- `page` (optional): Numéro de page
- `search` (optional): Recherche par nom, email ou ID
- `status` (optional): Filtre par statut (active, pending, suspended)

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Jean Dupont",
      "email": "jean.dupont@email.com",
      "phone": "+225 0123456789",
      "address": "123 Rue de la Paix, Abidjan",
      "status": "active",
      "credit_score": 750,
      "monthly_income": 500000,
      "id_number": "CI123456789",
      "total_loans": 3,
      "total_amount": 15000000,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "links": {
    "first": "http://localhost:8000/api/users?page=1",
    "last": "http://localhost:8000/api/users?page=5",
    "prev": null,
    "next": "http://localhost:8000/api/users?page=2"
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 5,
    "per_page": 15,
    "to": 15,
    "total": 75
  }
}
```

### Détails d'un utilisateur
**GET** `/users/{id}`

**Response:**
```json
{
  "data": {
    "id": 1,
    "name": "Jean Dupont",
    "email": "jean.dupont@email.com",
    "phone": "+225 0123456789",
    "address": "123 Rue de la Paix, Abidjan",
    "status": "active",
    "credit_score": 750,
    "monthly_income": 500000,
    "id_number": "CI123456789",
    "total_loans": 3,
    "total_amount": 15000000,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z",
    "loans": [
      {
        "id": 1,
        "loan_id": "LOAN123456",
        "amount": 5000000,
        "status": "active",
        "remaining_amount": 3000000
      }
    ],
    "reminders": [
      {
        "id": 1,
        "reminder_id": "REM123456",
        "type": "payment",
        "status": "pending",
        "due_date": "2024-02-15"
      }
    ]
  }
}
```

### Créer un utilisateur
**POST** `/users`

**Body:**
```json
{
  "name": "Marie Martin",
  "email": "marie.martin@email.com",
  "phone": "+225 0987654321",
  "address": "456 Avenue des Fleurs, Yamoussoukro",
  "credit_score": 680,
  "monthly_income": 350000,
  "id_number": "CI987654321",
  "password": "password123"
}
```

**Response:**
```json
{
  "data": {
    "id": 2,
    "name": "Marie Martin",
    "email": "marie.martin@email.com",
    "phone": "+225 0987654321",
    "address": "456 Avenue des Fleurs, Yamoussoukro",
    "status": "pending",
    "credit_score": 680,
    "monthly_income": 350000,
    "id_number": "CI987654321",
    "total_loans": 0,
    "total_amount": 0,
    "created_at": "2024-01-16T14:20:00Z",
    "updated_at": "2024-01-16T14:20:00Z"
  }
}
```

### Modifier un utilisateur
**PUT** `/users/{id}`

**Body:**
```json
{
  "name": "Marie Martin",
  "email": "marie.martin@email.com",
  "phone": "+225 0987654321",
  "address": "456 Avenue des Fleurs, Yamoussoukro",
  "credit_score": 720,
  "monthly_income": 400000
}
```

**Response:**
```json
{
  "data": {
    "id": 2,
    "name": "Marie Martin",
    "email": "marie.martin@email.com",
    "phone": "+225 0987654321",
    "address": "456 Avenue des Fleurs, Yamoussoukro",
    "status": "active",
    "credit_score": 720,
    "monthly_income": 400000,
    "id_number": "CI987654321",
    "total_loans": 0,
    "total_amount": 0,
    "created_at": "2024-01-16T14:20:00Z",
    "updated_at": "2024-01-16T15:30:00Z"
  }
}
```

### Changer le statut d'un utilisateur
**PATCH** `/users/{id}/status`

**Body:**
```json
{
  "status": "suspended"
}
```

**Response:**
```json
{
  "data": {
    "id": 2,
    "name": "Marie Martin",
    "email": "marie.martin@email.com",
    "status": "suspended",
    "updated_at": "2024-01-16T16:45:00Z"
  }
}
```

### Supprimer un utilisateur
**DELETE** `/users/{id}`

**Response:**
```json
{
  "success": true,
  "message": "Utilisateur supprimé avec succès"
}
```

---

## 💰 Gestion des Prêts

### Liste des prêts
**GET** `/loans`

**Query Parameters:**
- `page` (optional): Numéro de page
- `status` (optional): Filtre par statut
- `user_id` (optional): Filtre par utilisateur

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "loan_id": "LOAN123456",
      "user_id": 1,
      "amount": 5000000,
      "interest_rate": 8.5,
      "duration_months": 24,
      "monthly_payment": 250000,
      "total_amount": 6000000,
      "remaining_amount": 3000000,
      "status": "active",
      "start_date": "2024-01-01",
      "end_date": "2025-12-31",
      "next_payment_date": "2024-02-01",
      "purpose": "Achat de matériel informatique",
      "created_at": "2024-01-01T09:00:00Z",
      "updated_at": "2024-01-01T09:00:00Z",
      "user": {
        "id": 1,
        "name": "Jean Dupont",
        "email": "jean.dupont@email.com"
      }
    }
  ],
  "links": {
    "first": "http://localhost:8000/api/loans?page=1",
    "last": "http://localhost:8000/api/loans?page=3",
    "prev": null,
    "next": "http://localhost:8000/api/loans?page=2"
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 3,
    "per_page": 15,
    "to": 15,
    "total": 45
  }
}
```

### Détails d'un prêt
**GET** `/loans/{id}`

**Response:**
```json
{
  "data": {
    "id": 1,
    "loan_id": "LOAN123456",
    "user_id": 1,
    "amount": 5000000,
    "interest_rate": 8.5,
    "duration_months": 24,
    "monthly_payment": 250000,
    "total_amount": 6000000,
    "remaining_amount": 3000000,
    "status": "active",
    "start_date": "2024-01-01",
    "end_date": "2025-12-31",
    "next_payment_date": "2024-02-01",
    "purpose": "Achat de matériel informatique",
    "documents": [
      "contrat.pdf",
      "justificatifs.pdf"
    ],
    "created_at": "2024-01-01T09:00:00Z",
    "updated_at": "2024-01-01T09:00:00Z",
    "user": {
      "id": 1,
      "name": "Jean Dupont",
      "email": "jean.dupont@email.com",
      "phone": "+225 0123456789"
    },
    "reminders": [
      {
        "id": 1,
        "reminder_id": "REM123456",
        "type": "payment",
        "status": "pending",
        "due_date": "2024-02-01"
      }
    ]
  }
}
```

### Créer un prêt
**POST** `/loans`

**Body:**
```json
{
  "user_id": 1,
  "amount": 3000000,
  "interest_rate": 7.5,
  "duration_months": 18,
  "purpose": "Rénovation de la maison",
  "documents": [
    "devis_renovation.pdf",
    "plan_maison.pdf"
  ]
}
```

**Response:**
```json
{
  "data": {
    "id": 2,
    "loan_id": "LOAN789012",
    "user_id": 1,
    "amount": 3000000,
    "interest_rate": 7.5,
    "duration_months": 18,
    "monthly_payment": 200000,
    "total_amount": 3600000,
    "remaining_amount": 3600000,
    "status": "pending",
    "start_date": "2024-01-16",
    "end_date": "2025-07-16",
    "next_payment_date": "2024-02-16",
    "purpose": "Rénovation de la maison",
    "documents": [
      "devis_renovation.pdf",
      "plan_maison.pdf"
    ],
    "created_at": "2024-01-16T16:00:00Z",
    "updated_at": "2024-01-16T16:00:00Z"
  }
}
```

### Approuver un prêt
**PATCH** `/loans/{id}/approve`

**Response:**
```json
{
  "data": {
    "id": 2,
    "loan_id": "LOAN789012",
    "status": "active",
    "start_date": "2024-01-16",
    "end_date": "2025-07-16",
    "next_payment_date": "2024-02-16",
    "updated_at": "2024-01-16T16:30:00Z"
  }
}
```

### Rejeter un prêt
**PATCH** `/loans/{id}/reject`

**Body:**
```json
{
  "reason": "Documents insuffisants pour justifier le montant demandé"
}
```

**Response:**
```json
{
  "data": {
    "id": 2,
    "loan_id": "LOAN789012",
    "status": "rejected",
    "rejection_reason": "Documents insuffisants pour justifier le montant demandé",
    "updated_at": "2024-01-16T16:45:00Z"
  }
}
```

### Statistiques des prêts
**GET** `/loans/statistics`

**Response:**
```json
{
  "data": {
    "total_loans": 45,
    "active_loans": 32,
    "pending_loans": 8,
    "overdue_loans": 3,
    "rejected_loans": 2,
    "total_amount": 150000000,
    "total_remaining": 90000000,
    "average_loan_amount": 3333333,
    "total_interest_earned": 15000000
  }
}
```

---

## 🔔 Gestion des Relances

### Liste des relances
**GET** `/reminders`

**Query Parameters:**
- `page` (optional): Numéro de page
- `status` (optional): Filtre par statut
- `priority` (optional): Filtre par priorité
- `type` (optional): Filtre par type

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "reminder_id": "REM123456",
      "user_id": 1,
      "loan_id": 1,
      "type": "payment",
      "priority": "high",
      "status": "pending",
      "method": "email",
      "message": "Rappel de paiement : Votre échéance de 250,000 FCFA est due le 01/02/2024",
      "amount": 250000,
      "due_date": "2024-02-01",
      "attempts": 0,
      "created_at": "2024-01-25T10:00:00Z",
      "updated_at": "2024-01-25T10:00:00Z",
      "user": {
        "id": 1,
        "name": "Jean Dupont",
        "email": "jean.dupont@email.com"
      },
      "loan": {
        "id": 1,
        "loan_id": "LOAN123456",
        "amount": 5000000
      }
    }
  ],
  "links": {
    "first": "http://localhost:8000/api/reminders?page=1",
    "last": "http://localhost:8000/api/reminders?page=2",
    "prev": null,
    "next": "http://localhost:8000/api/reminders?page=2"
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 2,
    "per_page": 15,
    "to": 15,
    "total": 25
  }
}
```

### Détails d'une relance
**GET** `/reminders/{id}`

**Response:**
```json
{
  "data": {
    "id": 1,
    "reminder_id": "REM123456",
    "user_id": 1,
    "loan_id": 1,
    "type": "payment",
    "priority": "high",
    "status": "pending",
    "method": "email",
    "message": "Rappel de paiement : Votre échéance de 250,000 FCFA est due le 01/02/2024",
    "amount": 250000,
    "due_date": "2024-02-01",
    "attempts": 0,
    "sent_at": null,
    "completed_at": null,
    "created_at": "2024-01-25T10:00:00Z",
    "updated_at": "2024-01-25T10:00:00Z",
    "user": {
      "id": 1,
      "name": "Jean Dupont",
      "email": "jean.dupont@email.com",
      "phone": "+225 0123456789"
    },
    "loan": {
      "id": 1,
      "loan_id": "LOAN123456",
      "amount": 5000000,
      "remaining_amount": 3000000
    }
  }
}
```

### Créer une relance
**POST** `/reminders`

**Body:**
```json
{
  "user_id": 1,
  "loan_id": 1,
  "type": "payment",
  "priority": "urgent",
  "method": "sms",
  "message": "URGENT : Paiement en retard de 250,000 FCFA. Contactez-nous immédiatement.",
  "amount": 250000,
  "due_date": "2024-02-01"
}
```

**Response:**
```json
{
  "data": {
    "id": 2,
    "reminder_id": "REM789012",
    "user_id": 1,
    "loan_id": 1,
    "type": "payment",
    "priority": "urgent",
    "status": "pending",
    "method": "sms",
    "message": "URGENT : Paiement en retard de 250,000 FCFA. Contactez-nous immédiatement.",
    "amount": 250000,
    "due_date": "2024-02-01",
    "attempts": 0,
    "created_at": "2024-01-26T14:00:00Z",
    "updated_at": "2024-01-26T14:00:00Z"
  }
}
```

### Envoyer une relance
**PATCH** `/reminders/{id}/send`

**Response:**
```json
{
  "success": true,
  "message": "Relance envoyée avec succès",
  "data": {
    "id": 1,
    "status": "sent",
    "sent_at": "2024-01-26T15:30:00Z",
    "attempts": 1
  }
}
```

### Marquer comme terminée
**PATCH** `/reminders/{id}/complete`

**Response:**
```json
{
  "data": {
    "id": 1,
    "status": "completed",
    "completed_at": "2024-01-26T16:00:00Z",
    "updated_at": "2024-01-26T16:00:00Z"
  }
}
```

### Statistiques des relances
**GET** `/reminders/statistics`

**Response:**
```json
{
  "data": {
    "total_reminders": 25,
    "pending_reminders": 8,
    "sent_reminders": 12,
    "completed_reminders": 5,
    "urgent_reminders": 3,
    "today_reminders": 2,
    "overdue_reminders": 1,
    "success_rate": 60.0,
    "average_attempts": 1.2
  }
}
```

---

## ❌ Codes d'Erreur

### Erreur 400 - Bad Request
```json
{
  "success": false,
  "message": "Données invalides",
  "errors": {
    "email": ["L'email est requis"],
    "amount": ["Le montant doit être supérieur à 1000"]
  }
}
```

### Erreur 401 - Unauthorized
```json
{
  "success": false,
  "message": "Token d'authentification invalide"
}
```

### Erreur 403 - Forbidden
```json
{
  "success": false,
  "message": "Accès refusé"
}
```

### Erreur 404 - Not Found
```json
{
  "success": false,
  "message": "Ressource non trouvée"
}
```

### Erreur 422 - Validation Error
```json
{
  "success": false,
  "message": "Erreur de validation",
  "errors": {
    "email": ["Cet email est déjà utilisé"],
    "phone": ["Le format du téléphone est invalide"]
  }
}
```

### Erreur 500 - Server Error
```json
{
  "success": false,
  "message": "Erreur interne du serveur"
}
```

---

## 📋 Codes de Statut

### Utilisateurs
- `active` : Utilisateur actif
- `pending` : En attente de validation
- `suspended` : Compte suspendu

### Prêts
- `pending` : En attente d'approbation
- `approved` : Approuvé
- `active` : Prêt actif
- `completed` : Prêt terminé
- `overdue` : En retard de paiement
- `defaulted` : En défaut
- `rejected` : Rejeté

### Relances
- `pending` : En attente d'envoi
- `sent` : Envoyée
- `completed` : Terminée
- `failed` : Échec d'envoi

### Priorités des Relances
- `low` : Faible
- `medium` : Moyenne
- `high` : Élevée
- `urgent` : Urgente

### Types de Relances
- `payment` : Paiement
- `document` : Document
- `verification` : Vérification

### Méthodes d'Envoi
- `email` : Email
- `sms` : SMS
- `phone` : Appel téléphonique

---

## 🔧 Headers Requis

### Authentification
```
Authorization: Bearer {token}
```

### Content-Type
```
Content-Type: application/json
```

### Accept
```
Accept: application/json
```

---

## 📊 Pagination

Toutes les listes utilisent la pagination Laravel avec 15 éléments par page par défaut.

**Paramètres de pagination:**
- `page` : Numéro de page (défaut: 1)
- `per_page` : Éléments par page (défaut: 15)

**Structure de réponse paginée:**
```json
{
  "data": [...],
  "links": {
    "first": "http://localhost:8000/api/resource?page=1",
    "last": "http://localhost:8000/api/resource?page=5",
    "prev": null,
    "next": "http://localhost:8000/api/resource?page=2"
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 5,
    "per_page": 15,
    "to": 15,
    "total": 75
  }
}
``` 
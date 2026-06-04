# Guide de Gestion des Dépenses

## Concept Clé : Relation Projet — Département — Dépense

Dans le SAD, chaque dépense est liée à la fois à un **Projet (Activité)** et à un **Département**. Cette double liaison permet un suivi précis des coûts.

---

## Structure des Données

### 1. Activité (Projet)
Une activité représente un projet ou une initiative de l'entreprise.

**Exemple :**
```typescript
{
  id: 'a1',
  title: 'Déploiement ERP Finance',
  department: 'Direction Financière',
  budget: 45000000,      // Budget alloué au projet
  spent: 29250000,      // Total des dépenses validées
  ...
}
```

### 2. Département
Un département regroupe plusieurs activités et possède un budget global.

**Exemple :**
```typescript
{
  id: 'd2',
  name: 'Direction Financière',
  manager: 'Jean-Baptiste Nguemo',
  budget: 120000000,    // Budget global du département
  activitiesCount: 3,
  ...
}
```

### 3. Dépense (Expense)
Une dépense individuelle est rattachée à une activité spécifique.

**Exemple :**
```typescript
{
  id: 'e1',
  activityId: 'a1',                    // Lien vers le projet
  activityTitle: 'Déploiement ERP Finance',
  department: 'Direction Financière',  // Lien vers le département
  amount: 8500000,                     // Montant de la dépense
  category: 'services',                 // Type de dépense
  date: '2025-03-15',
  description: 'Licence annuelle ERP',
  createdBy: 'Jean-Baptiste Nguemo',
  status: 'valide',                    // en_attente | valide | rejete
  receipt: 'facture_erp_001.pdf',     // Justificatif
}
```

---

## Comment Renseigner une Dépense

### Étape 1 : Sélectionner l'Activité (Projet)

Dans le formulaire de nouvelle dépense, sélectionnez d'abord l'activité concernée :

```
Activité / Projet
├─ Déploiement ERP Finance — Direction Financière
├─ Formation personnel RH — Ressources Humaines
├─ Audit interne Q1 2025 — Direction Générale
├─ Campagne marketing digital — Marketing
└─ ...
```

**Pourquoi ?**  
Le département est **automatiquement associé** à l'activité. Cela garantit la cohérence des données.

### Étape 2 : Choisir la Catégorie

Sélectionnez le type de dépense :

| Catégorie | Description | Exemples |
|-----------|-------------|----------|
| **Personnel** | Salaires, heures sup, primes | Heures supplémentaires développeurs |
| **Matériel** | Équipements, fournitures | Serveurs, supports pédagogiques |
| **Services** | Prestations externes, licences | Licence ERP, consultant ISO |
| **Déplacement** | Voyages, hébergement | Déplacement auditeur |
| **Autre** | Dépenses non classées | Frais divers |

### Étape 3 : Saisir le Montant

Entrez le montant en **FCFA** (Franc CFA).

**Exemple :** `8500000` (8,5 millions FCFA)

### Étape 4 : Décrire la Dépense

Donnez une description claire et précise.

**Bon exemple :** "Licence annuelle ERP — Module Finance"
**Mauvais exemple :** "Achat"

### Étape 5 : Ajouter un Justificatif (Optionnel)

Référencez le document justificatif :
- Numéro de facture
- Nom du fichier
- Référence bon de commande

**Exemple :** `facture_erp_001.pdf`

### Étape 6 : Soumettre pour Validation

La dépense passe par un workflow de validation :

1. **En attente** : La dépense est soumise, en attente d'approbation
2. **Validée** : La dépense est approuvée et comptabilisée
3. **Rejetée** : La dépense est refusée

---

## Flux de Données

```
Département (Direction Financière)
    └─ Budget global : 120 000 000 FCFA
        └─ Activité : Déploiement ERP Finance
            └─ Budget : 45 000 000 FCFA
                ├─ Dépense e1 : 8 500 000 FCFA (services)
                ├─ Dépense e2 : 2 500 000 FCFA (services)
                └─ Total dépenses : 29 250 000 FCFA
```

---

## Règles de Gestion

### 1. Cohérence Département
Le département d'une dépense doit correspondre au département de l'activité associée. Ce lien est **automatique** lors de la sélection de l'activité.

### 2. Budget
- Le budget d'une activité est la somme de ses dépenses validées
- Le budget d'un département est la somme des budgets de ses activités
- Une alerte est déclenchée si le budget consommé dépasse 80%

### 3. Validation
Seules les dépenses **validées** sont comptabilisées dans le budget consommé. Les dépenses en attente ou rejetées n'impactent pas le budget.

---

## Exemples Concrets

### Exemple 1 : Dépense pour un projet informatique

**Contexte :** Projet "Développement application mobile" — Département Informatique

**Dépense à saisir :**
- **Activité :** Développement application mobile
- **Département :** Informatique (automatique)
- **Catégorie :** Services
- **Montant :** 5 000 000 FCFA
- **Description :** Développement backend
- **Justificatif :** facture_dev_001.pdf

### Exemple 2 : Dépense pour une formation RH

**Contexte :** Projet "Formation personnel RH" — Département Ressources Humaines

**Dépense à saisir :**
- **Activité :** Formation personnel RH
- **Département :** Ressources Humaines (automatique)
- **Catégorie :** Matériel
- **Montant :** 450 000 FCFA
- **Description :** Supports pédagogiques et matériel
- **Justificatif :** bon_commande_042.pdf

---

## Suivi et Analyse

### Par Projet
Chaque activité affiche :
- Budget alloué
- Dépenses validées
- Taux de consommation

### Par Département
Chaque département affiche :
- Budget global
- Dépenses par activité
- Performance globale

### Par Catégorie
Analyse des dépenses par type :
- Personnel : X FCFA
- Matériel : X FCFA
- Services : X FCFA
- Déplacement : X FCFA
- Autre : X FCFA

---

## Résumé

Pour renseigner une dépense :

1. **Sélectionnez l'activité** → le département est automatique
2. **Choisissez la catégorie** → type de dépense
3. **Entrez le montant** → en FCFA
4. **Décrivez la dépense** → description claire
5. **Ajoutez un justificatif** → référence facture
6. **Soumettez** → workflow de validation

Cette structure permet un suivi précis à la fois par **projet** et par **département**, facilitant le pilotage budgétaire et la prise de décision.

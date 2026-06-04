# Règles Strictes du Projet SAD

## 1. TailwindCSS - Interdiction des classes `max-w-*`

**Règle** : Ne jamais utiliser les classes utilitaires `max-w-*` de TailwindCSS.

**Justification** : Ces classes imposent des largeurs fixes qui brisent la flexibilité du design et la responsivité naturelle.

**Alternative** : Utiliser :
- `w-full` avec `max-width` en CSS personnalisé si nécessaire
- Grid/Flexbox avec des ratios naturels
- `container` avec des breakpoints personnalisés

**Exemple à éviter** :
```tsx
// ❌ INTERDIT
<div className="max-w-sm">...</div>
<div className="max-w-3xl">...</div>
```

**Exemple correct** :
```tsx
// ✅ CORRECT
<div className="w-full">...</div>
<div className="w-full md:w-1/2">...</div>
```

---

## 2. Principe SOLID

### Single Responsibility Principle (SRP)
Chaque composant/fonction doit avoir une seule responsabilité.
- Séparer UI, logique métier, et récupération de données
- Un composant ne doit faire qu'une chose

### Open/Closed Principle (OCP)
Les composants doivent être ouverts à l'extension mais fermés à la modification.
- Utiliser des props pour étendre le comportement
- Éviter de modifier le code existant pour ajouter des fonctionnalités

### Liskov Substitution Principle (LSP)
Les sous-types doivent être substituables à leurs types de base.
- Respecter les contrats d'interface
- Utiliser des types TypeScript stricts

### Interface Segregation Principle (ISP)
Les interfaces doivent être spécifiques et non polluées.
- Créer des interfaces ciblées
- Éviter les interfaces "fourre-tout"

### Dependency Inversion Principle (DIP)
Dépendre des abstractions, pas des implémentations.
- Utiliser des services/interfaces pour la logique métier
- Injecter les dépendances via props ou context

---

## 3. Mobile First

**Règle** : Concevoir d'abord pour mobile, puis étendre pour les écrans plus larges.

**Pratiques** :
- Écrire les styles de base pour mobile (sans préfixe de breakpoint)
- Ajouter `md:`, `lg:`, `xl:` uniquement pour les améliorations sur écrans plus larges
- Prioriser l'accessibilité tactile (taille minimale 44px pour les éléments interactifs)
- Optimiser les layouts verticaux sur mobile

**Exemple** :
```tsx
// ✅ CORRECT - Mobile first
<div className="flex flex-col md:flex-row gap-4">
  {/* Layout vertical sur mobile, horizontal sur md+ */}
</div>
```

---

## 4. Responsivité

**Règle** : L'interface doit s'adapter parfaitement à tous les écrans (320px à 4K+).

**Pratiques** :
- Utiliser des unités relatives (%, fr, auto) plutôt que fixes (px)
- Prévoir des layouts fluides avec Grid et Flexbox
- Tester sur breakpoints : mobile (320-640px), tablette (641-1024px), desktop (1025px+)
- Cacher les éléments non essentiels sur mobile avec `hidden md:block`
- Adapter la taille du texte et des espacements selon l'écran

**Exemple** :
```tsx
// ✅ CORRECT
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 1 colonne mobile, 2 tablette, 3 desktop */}
</div>
```

---

## Checklist de Revue de Code

- [ ] Aucune classe `max-w-*` utilisée
- [ ] Chaque composant a une responsabilité unique
- [ ] Les interfaces TypeScript sont spécifiques et non polluées
- [ ] Les styles de base sont pour mobile (sans préfixe)
- [ ] Les breakpoints sont utilisés correctement (md:, lg:, xl:)
- [ ] Le layout est fluide et s'adapte à tous les écrans
- [ ] Les éléments interactifs ont une taille suffisante sur mobile

# APP_SPEC.md : LeMot - Spécifications Techniques et Design

Ce document est la source de vérité pour le développement de la Progressive Web App "LeMot".

## 1. Concept et Vision

- **Application** : Dictionnaire inversé "LeMot".
- **Objectif** : Permettre à un utilisateur de retrouver un mot à partir d'une description ou d'une idée floue.
- **Exemple de flux** : `INPUT: "le truc pour fermer les bouteilles de vin"` -> `OUTPUT: "Bouchon", "Tire-bouchon", "Scellé"`.

## 2. Design System : "Améthyste Minimaliste"

- **Palette de Couleurs** :
  - **Fond** : Dégradé radial `from-[#1e1b4b]` (Midnight Purple) `via-[#0f172a]` `to-[#020617]` (Deep Black).
  - **Accent** : Violet néon `#7c3aed` pour les éléments interactifs (boutons, lueurs, focus).
  - **Verre (Glassmorphism)** : `bg-white/5`, `backdrop-blur-2xl`, `border border-white/10`.
- **Typographie** :
  - **Police** : `Geist` (ou `Inter` en fallback).
  - **Graisses** : 400 (corps de texte), 700 (titres).
  - **Espacement** : `letter-spacing: -0.02em`.
- **Formes** :
  - **Rayon de courbure** : `24px` (`rounded-3xl`) pour tous les éléments interactifs (cartes, barre de recherche, boutons).
- **Animations (Framer Motion)** :
  - **Transitions** : Type `spring` avec un rebond doux pour l'apparition des éléments.
  - **Layout** : La barre de recherche doit transitionner vers le haut de manière fluide lors de l'affichage des résultats, sans aucune saccade.

## 3. Stack Technique et Architecture

- **Framework** : Next.js 14+ (App Router).
- **Langage** : TypeScript (mode `strict`).
- **Styling** : Tailwind CSS.
- **Icônes** : Lucide React.
- **Animations** : Framer Motion.
- **Backend & Déploiement** :
  - **Hébergement** : Firebase Hosting.
  - **Logique Serverless** : Firebase Functions (pour la future intégration de l'API LLM).
- **Structure des Fichiers** :
  - `src/app/` : Routes, layouts et pages principales.
  - `src/components/` : Composants réutilisables (SearchBar, ResultCard).
  - `src/hooks/` : Hooks personnalisés (ex: `useSearch`).
  - `src/lib/` : Logique non-UI, données mockées, et intégrations API.
  - `public/` : Assets statiques, `manifest.json`, `service-worker.js`.

## 4. Spécifications Fonctionnelles

- **Page d'Accueil (État initial)** :
  - Une unique barre de recherche centrale.
  - Effet de lueur (glow) discret de couleur accent (`#7c3aed`).
  - Placeholder : "Décrivez ce que vous cherchez..."
  - Recherche déclenchée par la touche "Entrée" ou un clic sur une icône de flèche.

- **Page de Résultats** :
  - Transition animée (la barre de recherche glisse vers le haut).
  - Affichage de **3 cartes de résultats maximum**.
  - **Contenu d'une carte** :
    - **Mot** : `H1`, blanc.
    - **Nature du mot** : Italique, couleur lavande (`#a78bfa`).
    - **Définition** : Corps de texte, gris clair, 150 caractères maximum.
  - **État "Aucun résultat"** : Message clair et designé "Aucun mot ne correspond à votre recherche."

- **API (`/api/search`)** :
  - **Route Next.js API** : `src/app/api/search/route.ts`.
  - **Mode Mock (par défaut)** : Si aucune clé API pour un LLM n'est fournie, l'API retourne un jeu de données statiques depuis un fichier JSON.
    - *Exemple de données mockées* : `[{ "mot": "Évanescent", "nature": "Adjectif", "definition": "Qui disparaît progressivement, qui est fugace." }, ...]`.
  - **Préparation pour le futur** : La structure doit permettre une intégration facile d'un LLM (Gemini, Claude) sans refactorisation majeure.

- **Progressive Web App (PWA)** :
  - `manifest.json` complet : Nom de l'app, icônes, couleur de thème, etc.
  - Meta-tags pour l'expérience "fullscreen" sur iOS (`apple-mobile-web-app-capable`).
  - Service Worker pour la mise en cache de base (consultation offline).

## 5. Plan de Développement (Step-by-Step)

1.  **Phase 0 : Configuration de l'environnement**
    *   Mettre à jour le fichier `.idx/dev.nix` pour installer Node.js, Firebase Tools et les extensions VS Code recommandées.
    *   Initialiser un projet Next.js 14+ avec TypeScript, Tailwind CSS, et ESLint.
    *   Installer les dépendances : `framer-motion`, `lucide-react`.

2.  **Phase 1 : Design System et Layout Global**
    *   Configurer `tailwind.config.ts` avec la palette de couleurs, la typographie et le `border-radius`.
    *   Implémenter le layout principal (`src/app/layout.tsx`) avec le fond en dégradé et la police `Geist`.
    *   Créer les meta-tags PWA dans le layout.

3.  **Phase 2 : Page d'Accueil et Barre de Recherche**
    *   Développer le composant `SearchBar.tsx`.
    *   Intégrer `SearchBar` dans la page d'accueil (`src/app/page.tsx`).
    *   Gérer l'état de la recherche (input de l'utilisateur).

4.  **Phase 3 : Logique API et Données Mockées**
    *   Créer le fichier de données mockées (`src/lib/mock-data.json`).
    *   Implémenter la route API `/api/search/route.ts` qui retourne ces données.
    *   Créer le hook `useSearch.ts` pour appeler l'API depuis le client.

5.  **Phase 4 : Affichage des Résultats**
    *   Développer le composant `ResultCard.tsx`.
    *   Sur la page principale, implémenter la logique d'affichage des résultats ou de l'état "aucun résultat".
    *   Animer l'affichage des cartes avec `Framer Motion`.

6.  **Phase 5 : Finalisation PWA et Déploiement**
    *   Générer le `manifest.json` et les icônes de l'application.
    *   Configurer Firebase (`firebase.json`, `.firebaserc`).
    *   Déployer une première version sur Firebase Hosting.


{ pkgs, ... }: {
  # Utiliser le channel Nix le plus à jour pour avoir accès aux dernières versions des paquets.
  channel = "unstable";

  # Paquets nécessaires pour notre environnement de développement.
  packages = [
    # Node.js version 20.x pour le développement web moderne.
    pkgs.nodejs_20

    # Outils de la CLI Firebase pour le déploiement et l'interaction avec les services Firebase.
    pkgs.firebase-tools

    # Client de terminal pour tester les APIs (utile pour le /api/search).
    pkgs.curl
  ];

  # Extensions VS Code pour améliorer l'expérience de développement.
  idx = {
    extensions = [
      # Support essentiel pour Tailwind CSS dans l'éditeur.
      "bradlc.vscode-tailwindcss"
      # Outil de linting pour la qualité du code TypeScript/JavaScript.
      "dbaeumer.vscode-eslint"
      # Coloration syntaxique et intellisense pour les fichiers .nix.
      "jnoortheen.nix-ide"
    ];

    # Configuration du workspace au démarrage.
    workspace = {
      # À la première création du workspace, installer les dépendances npm.
      onCreate = {
        install-deps = "npm install";
      };

      # À chaque démarrage du workspace, lancer le serveur de développement Next.js.
      onStart = {
        start-dev-server = "npm run dev";
      };
    };

    # Configuration de la prévisualisation web.
    previews = {
      enable = true;
      previews = {
        # Prévisualisation pour notre application web Next.js.
        web = {
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };
  };
}

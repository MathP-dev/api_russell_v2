# API Russel

## Prérequis
- Node.js (v16 ou supérieur recommandé)
- npm (installé avec Node.js)
- MongoDB Community Server (installé en local)
- (Optionnel) MongoDB Compass pour visualiser la base de données

## Installation

1. **Cloner le projet**
   ```
   git clone <url-du-repo>
   cd api_russel_v2
   ```

2. **Installer les dépendances**
   ```
   npm install
   ```

3. **Configurer l'environnement**
   - Le fichier `.env` est déjà configuré pour utiliser une base locale :
     ```
     URI_MONGO=mongodb://localhost:27017/russel
     JWT_SECRET=<une_chaine_secrete>
     PORT=8888
     ```
   - Tu peux modifier le port ou le secret si besoin.

4. **Démarrer MongoDB**
   - Assure-toi que le serveur MongoDB est lancé sur ta machine (par défaut sur le port 27017).
   - Si tu as installé MongoDB comme service, il démarre automatiquement. Sinon, lance-le avec :
     ```
     mongod
     ```

5. **(Optionnel) Insérer des données de test**
   - Pour insérer un utilisateur de test, exécute :
     ```
     node seedUser.js
     ```
   - Cela crée un utilisateur :
     - email : `admin@example.com`
     - mot de passe : `admin`

6. **Lancer l'API**
   ```
   npm run dev
   ```
   ou
   ```
   node app.js
   ```

7. **Accéder à la documentation Swagger**
   - Rendez-vous sur : [http://localhost:8888/api-docs](http://localhost:8888/api-docs)

## Données de test et fonctionnement de la base

- **Base locale** :
  - Toutes les données sont stockées dans la base locale `russel` (MongoDB).
  - Le correcteur n'a pas besoin d'identifiants, tout fonctionne en local.

- **Données de test** :
  - Pour ajouter des utilisateurs, utilise le script `seedUser.js` ou passe par les routes d'inscription (`/users/register`).
  - Tu peux aussi insérer des données manuellement via MongoDB Compass.

- **Remarque** :
  - Si tu veux repartir d'une base vide, supprime les collections dans Compass ou via un script.

## Problèmes fréquents
- Si tu as une erreur de connexion à MongoDB, vérifie que le serveur est bien lancé et que l'URI dans `.env` est correcte.
- Si tu ne vois pas la base dans Compass, clique sur "Actualiser" ou reconnecte-toi à `mongodb://localhost:27017`.

---

N'hésite pas à me contacter si tu rencontres un souci lors de l'installation ou des tests !

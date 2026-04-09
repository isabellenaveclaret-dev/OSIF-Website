# OSIF Barcelona Website Walkthrough

I have successfully created the website for the **Orquesta Sinfónica del Instituto Francés de Barcelona**.

## What Was Accomplished
* **Project Setup**: Initialized React and Vite with a pristine global CSS structure (using Vanilla CSS for a premium feel), routing via React Router, and pre-installed `lucide-react` for any future iconography.
* **Modern Design**: Implemented a responsive design using tailored CSS variables for a clean, premium visual aesthetic.
* **Public Pages**:
  * **Home**: Features a gradient hero section with the orchestra's bio extracted directly from your Instagram, and a customizable grid of musicians.
  * **Conciertos (Events)**: Dynamically lists upcoming events against past events.
  * **Reclutamiento (Join Us)**: A clean list of available chair positions highlighting where musicians are needed.
  * **Contacto**: A functioning form that currently routes to mock output (easily adjustable to Supabase).
* **Admin Dashboard**: Created a responsive, tabbed admin panel with a unified data table overview. It prompts for a mock login and handles CRUD tables for Musicians, Events, and Recruitment.
* **Data Layer (Supabase Ready)**: Set up a unified [api.js](file:///home/isabelle/Documents/Perso/archives%20perso/Website%20OSIF/src/lib/api.js) abstraction. It comes with populated mock data that matches the Supabase schema provided in the root [supabase_schema.sql](file:///home/isabelle/Documents/Perso/archives%20perso/Website%20OSIF/supabase_schema.sql) file. Once you input the credentials in `.env`, the app automatically switches to live data context.

## Verification
* ✔️ Executed `npm run build` locally, ensuring zero compilation errors.
* ✔️ Tested routing paths (`/events`, `/join`, `/contact`, `/admin`).

## How to Test
1. **Run the local server:** `npm run dev`
2. **Access Admin:** Go to `/admin` and click "Entrar" to test the admin layout.
3. **Database Setup:** When ready to use an actual Database, check [README.md](file:///home/isabelle/Documents/Perso/archives%20perso/Website%20OSIF/README.md) on how to insert the schema via [supabase_schema.sql](file:///home/isabelle/Documents/Perso/archives%20perso/Website%20OSIF/supabase_schema.sql) and set your `.env` variables.
4. **Deploying**: Vercel deployment instructions are fully documented within the [README.md](file:///home/isabelle/Documents/Perso/archives%20perso/Website%20OSIF/README.md).

## Config of email:
Comment recevoir de vrais e-mails ?
Pour que le formulaire envoie le message directement dans les boîtes de réception des administrateurs, vous devez configurer un véritable service d'envoi d'e-mails (comme Gmail, SendGrid, Brevo, AWS SES, etc.).

Vous devez créer un fichier nommé .env à la racine de votre projet (là où se trouve le 

package.json
) et y ajouter vos identifiants SMTP :
# Fichier: .env (à la racine)

# Exemple avec Gmail (Nécessite de générer un "Mot de passe d'application" dans votre compte Google)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre.email@gmail.com
SMTP_PASS=votre_mot_de_passe_d_application

## Multilinguisme
2. Comment ajouter concrètement les traductions ?
Voici les étapes pour traduire votre bannière depuis l'interface Administrateur :

Allez sur votre page d'administration (/admin) et cliquez sur l'onglet Banners.
Cliquez sur le bouton Editar (Éditer) à côté de votre bannière.
Le formulaire de modification va s'ouvrir. Juste sous le titre "Editar Banner", vous verrez une barre avec 4 onglets : ES, EN, FR, CA.
Par défaut, l'onglet ES est sélectionné. C'est ici que vous définissez la base (le titre, le bouton, le message en espagnol).
Maintenant, cliquez sur l'onglet EN. Vous verrez que les champs de texte se vident (parce que l'anglais n'existe pas encore). Tapez votre traduction anglaise dans les champs (Título, Texto botón, Mensaje).
Cliquez ensuite sur FR et faites de même avec le français.
Cliquez enfin sur CA et faites de même avec le catalan.
N'oubliez pas d'appuyer sur le bouton bleu Guardar (Sauvegarder) en bas du formulaire pour tout enregistrer !
3. Résultat final
Une fois que vous aurez cliqué sur Guardar, allez sur la page d'accueil de votre site. Regardez votre bannière, et amusez-vous à cliquer sur les langues ES, FR, CA, EN en haut à droite du site public. Vous verrez que la bannière changera instantanément la langue de son texte en puisant les données que vous venez de taper !

(PS : Cette logique avec les onglets de langues ES, EN, FR, CA fonctionne exactement de la même manière si vous créez de futurs Patrocinadores (Sponsors), Músicos ou Eventos !)

## Brancher la BD
Connecter Supabase : Il faudra mettre vos clés (VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY) que vous trouverez dans votre compte Supabase à l'intérieur du fichier racine .env que nous avons paramétré précédemment.
Câbler l'AdminDashboard : Actuellement, nos boutons "Guardar" dans l'Admin ne font qu'actualiser l'écran. Il faut que je mette à jour le code de 

AdminDashboard.jsx
 pour qu'ils envoient l'ordre "UPDATE" ou "INSERT" à la vraie base de données Supabase.
Voulez-vous que je câble dès maintenant toutes les fonctions du panneau d'administration pour qu'elles se synchronisent correctement vers Supabase à la sauvegarde ? (Elles échoueront poliment en local tant que vous n'aurez pas mis vos clés, mais votre site sera prêt à 100% !)


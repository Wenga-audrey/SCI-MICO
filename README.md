# Site Sci Mico

Site vitrine statique de Sci Mico, marque foncière et technique de Mimballa Corporation.

## Présentation

Le site présente les expertises suivantes :

- bornage et implantation ;
- levés topographiques ;
- plans cadastraux et dossiers techniques ;
- morcellement et lotissement ;
- immatriculation foncière ;
- accompagnement immobilier ;
- travaux publics, terrassement et construction BTP.

## Ouvrir le site

Ouvrir `index.html` directement, ou démarrer un serveur local :

```powershell
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Structure

- `index.html` : présentation générale ;
- `services.html` : expertises détaillées ;
- `realisations.html` : réalisations avec filtres ;
- `a-propos.html` : société, engagements et équipe ;
- `contact.html` : coordonnées et demande d’étude ;
- `css/style.css` : identité visuelle et mise en page ;
- `js/main.js` : navigation, animations, filtres et formulaire ;
- `img/` : logo et éléments visuels.

## Contenu à compléter

- Ajouter les vraies photographies des projets dans `realisations.html`.
- Ajouter les photographies et fonctions réelles de l’équipe dans `a-propos.html`.
- Modifier les horaires dans `js/main.js`, bloc `CONFIG`.
- Ajouter les coordonnées finales si elles changent dans `js/main.js`.

Le site ne nécessite aucune dépendance ni base de données. Le formulaire construit un message puis l’envoie via WhatsApp ou l’application de courriel choisie par le visiteur.

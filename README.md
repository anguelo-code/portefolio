# Portfolio cybersécurité

Portfolio Next.js en français, conçu pour une candidature en alternance en cybersécurité. La direction visuelle associe cartographie réseau, instruments aéronautiques et documentation de mission, sans avatar ni image de personnage.

## Développement

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Personnalisation

- `src/data/profile.ts` : identité, liens, adresse de contact, CV et identifiant GitHub.
- `src/data/skills.ts` : catégories et compétences.
- `src/data/projects.ts` : missions, objectifs, technologies, compétences développées, visuels et dépôts.
- `src/data/certifications.ts` : certifications obtenues ou envisagées.
- `src/data/timeline.ts` : étapes du parcours, de la formation à l’objectif professionnel.
- `src/data/volunteering.ts` : expériences de bénévolat et engagements.
- `public/images/` : fond aéronautique/cyber choisi et schémas de projets techniques.

Le fond global utilise `public/images/site-background.png`, choisi pour afficher une cartographie aéronautique et cyber derrière l’ensemble de la page. Les voiles des sections maintiennent le contraste et la lisibilité.

Renseignez le prénom, le nom, les liens LinkedIn/GitHub et l’adresse e-mail dans `src/data/profile.ts`. Déposez le CV sous `public/cv.pdf` puis définissez `cvUrl` à `/cv.pdf`.

Les entrées de `src/data/projects.ts` sont des modèles à personnaliser : remplacez-les par des réalisations effectivement menées, décrivez votre contribution et ajoutez leur URL GitHub avant publication. Chaque mission est présentée avec son objectif, ses technologies et ses compétences à documenter.

Quand `githubUsername` est renseigné dans `src/data/profile.ts`, la page affiche les trois derniers dépôts publics non forkés via l’API publique GitHub, avec une revalidation horaire. Aucun dépôt fictif n’est affiché si le compte n’est pas encore configuré ou si l’API est indisponible.

Le formulaire prépare un message dans l’application e-mail du visiteur (`mailto:`) et ne stocke aucune donnée. Le bouton reste désactivé tant que l’adresse e-mail n’est pas configurée. Pour un envoi serveur, connectez un fournisseur de formulaires ou une route API avant la mise en production.

## Vérification et déploiement

```bash
npm run lint
npm run build
```

Le projet peut être déployé sur Vercel avec les réglages Next.js par défaut.

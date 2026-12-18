# Site personnel - Mohamed Ben Salah

Mini-projet **Programmation Web I** (1ère année Génie Informatique, IIT Sfax) : création d'un site web personnel.

## Auteur
- **Nom :** Mohamed Ben Salah
- **Formation :** Élève ingénieur en génie logiciel (1ère année) - IIT Sfax
- **Email :** mohamedbensalah971@gmail.com

## Objectif
Présenter mon profil personnel, mon parcours académique, mes compétences, mes expériences, mes projets et mes activités à travers un site web statique.

## Technologies utilisées
- HTML5 (balises sémantiques : `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- CSS3 (feuille de style commune, responsive)
- JavaScript (niveau débutant : `var`, fonctions, `if`, `for`, `getElementById`, `onclick`, `onsubmit`)

Aucun framework, aucune bibliothèque, aucune étape de build.

## Arborescence du projet

```text
site-personnel/
├── index.html                 # Page d'accueil
├── A_COMPLETER.md             # Liste des éléments à compléter
├── README.md                  # Ce fichier
├── css/
│   └── style.css              # Feuille de style commune
├── js/
│   ├── contact.js             # Validation du formulaire de contact (mailto)
│   └── quiz.js                # Correction du quiz (note + réponses)
├── images/
│   ├── diplome-placeholder.svg
│   ├── evenement-placeholder.svg
│   ├── passion-placeholder.svg
│   ├── profil-placeholder.svg
│   └── projet-placeholder.svg
└── pages/
    ├── competences.html       # Compétences informatiques
    ├── contact.html           # Formulaire de contact
    ├── evenements.html        # Événements et formations
    ├── experiences.html       # Stages et expériences
    ├── matieres.html          # Matières, TP et projets
    ├── parcours.html          # Parcours académique
    ├── passions.html          # Passions, sports, qualités
    ├── quiz.html              # Quiz développement web
    └── temoignage.html        # Témoignage sur l'IIT
```

## Pages du site
1. **Accueil** (`index.html`) : présentation, biographie, liens réseaux sociaux.
2. **Parcours** (`pages/parcours.html`) : diplômes et parcours académique.
3. **Compétences** (`pages/competences.html`) : langages, frameworks, SGBD, outils, méthodes agiles.
4. **Expériences** (`pages/experiences.html`) : stages et expériences.
5. **Événements** (`pages/evenements.html`) : manifestations, formations, événements.
6. **Matières** (`pages/matieres.html`) : matières étudiées, TP et projets.
7. **Passions** (`pages/passions.html`) : passions, sports, qualités.
8. **Quiz** (`pages/quiz.html`) : quiz de 12 questions sur le développement web.
9. **Contact** (`pages/contact.html`) : formulaire mailto validé en JavaScript.
10. **Témoignage IIT** (`pages/temoignage.html`) : témoignage sur l'IIT (à compléter).

## Lancer le site en local
1. Ouvrir le dossier `site-personnel`.
2. Double-cliquer sur `index.html` (ou ouvrir avec un navigateur).
3. Naviguer avec le menu.

Aucun serveur ni installation n'est nécessaire.

## Fonctionnement du JavaScript

### Quiz (`js/quiz.js`)
- La fonction `corrigerQuiz()` est appelée quand on clique sur le bouton **Valider** (`onclick`).
- Un tableau `bonnesReponses` contient la bonne réponse de chaque question.
- Une boucle `for` parcourt toutes les questions.
- Pour chaque question, le script lit les boutons radio avec `document.getElementsByName()`.
- Si la réponse cochée est égale à la bonne réponse, le score augmente.
- Le résultat est affiché dans la page avec `document.getElementById()` et `innerHTML`.
- La liste des réponses correctes est affichée sous la note.

### Contact (`js/contact.js`)
- La fonction `validerContact()` est appelée à l'envoi du formulaire (`onsubmit`).
- Le script récupère les valeurs des champs avec `document.getElementById()`.
- Il vérifie que les champs ne sont pas vides et que l'email contient `@` et `.`.
- En cas d'erreur, un message s'affiche et le focus est mis sur le champ concerné.
- Si tout est valide, un lien `mailto:` est construit avec `encodeURIComponent()` puis ouvert avec `window.location.href`.
- La fonction retourne `false` pour empêcher le rechargement de la page.

## Contenu à compléter
Voir le fichier `A_COMPLETER.md` pour la liste détaillée des éléments à compléter (photos, passions, sports, témoignage, matières, lien GitHub, etc.).

## Hébergement GitHub Pages (déployé)
- **Dépôt :** https://github.com/mohamedbensalah971-hue/site-personnel
- **Site :** https://mohamedbensalah971-hue.github.io/site-personnel/
- **Configuration :** Settings > Pages > Deploy from a branch > `main` / `/ (root)` (build type : legacy).
- **Vérification (18/12/2026) :** build `built` (commit `b02c6a8`) ; les 10 pages et tous les assets (CSS, JS, images) répondent en HTTP 200.

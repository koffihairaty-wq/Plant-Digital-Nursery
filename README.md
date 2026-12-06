# Plant-Digital-Nursery
Brief DFS 2 : Projet pédagogique interactif sur la croissance et le développement des végétaux 

*Présentation du projet
Plant Digital Nursery est un site web réalisé dans le cadre de notre formation à la Digital Farming School.
Ce projet consiste à présenter les différentes étapes de réalisation d'une pépinière de poivrons, tout en mettant en évidence l'apport des outils numériques dans le suivi des cultures.
Nous avons choisi d'utiliser principalement des images et des vidéos afin de rendre le contenu plus attractif et plus facile à comprendre.

* Objectifs
- Présenter les étapes de réalisation d'une pépinière de poivrons.
- Montrer l'intérêt des drones et des capteurs en agriculture.
- Faciliter l'accès aux informations à travers une interface interactive.
- Mettre en pratique nos connaissances en développement web.

* Technologies utilisées
- HTML5 : structuration des pages.
- CSS3 : mise en forme, animations et responsive design.
- JavaScript : manipulation du DOM et gestion du formulaire.
- Figma : conception des maquettes.
- GitHub : gestion du projet et travail collaboratif.

* Organisation du projet

```text
Plant Digital Nursery/
css/style.css
js/script.js
illustrations/images/videos
index.html
pepiniere.html
vue-du-ciel.html
README.md

* Présentation des pages
1- Accueil
Cette page présente le projet, les membres du binôme et les différentes étapes de la pépinière. Elle comporte également un formulaire permettant aux visiteurs de rejoindre l'aventure.

2- Pépinière
Cette page présente les six étapes de la conduite d'une pépinière :
- Semence
- Préparation
- Semis
- Germination
- Croissance
- Repiquage
Chaque étape est expliquée à travers des textes, des illustrations et des vidéos pédagogiques.

3- Vue du ciel
Cette page présente l'utilisation des drones pour la reconnaissance des parcelles et des capteurs pour le suivi des conditions de développement des plants.

* Choix techniques

Pour la structure des pages, nous avons utilisé les balises sémantiques de HTML5.
Nous avons centralisé la mise en forme des trois pages dans un seul fichier CSS afin de conserver une cohérence graphique et de limiter la répétition du code.
Flexbox et CSS Grid ont été utilisés pour organiser et aligner les différents éléments des pages.
Les variables CSS nous ont permis de définir les couleurs principales du site.

* Fonctionnalités
- Navigation entre les différentes pages.
- Accès direct aux étapes de la pépinière grâce aux ancres HTML.
- Lecture des vidéos pédagogiques.
- Effets au survol des éléments.
- Défilement fluide.
- Maintien de la barre de navigation pendant le défilement.
- Affichage d'un message personnalisé après la validation du formulaire.
La barre de navigation reste visible grâce à la propriété CSS position: sticky.

Le formulaire est géré en JavaScript à travers la manipulation du DOM et la gestion de l'événement `submit`. Les informations saisies ne sont pas enregistrées dans une base de données.

* Responsive design
Nous avons utilisé les Media Queries pour adapter le site aux différentes tailles d'écran.
Les adaptations sont principalement définies à partir de trois points de rupture :
- 1024 px
- 768 px
- 480 px
Elles concernent principalement la navigation, les images, les vidéos et la disposition des contenus.

* Difficultés rencontrées
Au cours du développement, nous avons rencontré quelques difficultés, notamment dans le positionnement des éléments, le dimensionnement des vidéos et l'adaptation du site aux différentes tailles d'écran.
Pour conserver les proportions des vidéos et éviter le recadrage des sous-titres, nous avons utilisé la propriété `object-fit: contain`.

L'utilisation de Flexbox et de CSS Grid nous a permis de résoudre les problèmes d'alignement.

* Maquettes Figma
Lien Figma : https://www.figma.com/proto/4dEBiwx66OTLBVFdwlzQ7s/Sans-titre?page-id=0%3A1&node-id=21-10&p=f&viewport=-1301%2C-103%2C0.4&t=v7WiVOUOIgvIzrK1-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A2.

* Perspectives d'amélioration
Nous envisageons par la suite d'intégrer les données réelles des capteurs et les images obtenues par drone afin de permettre un meilleur suivi de notre pépinière.

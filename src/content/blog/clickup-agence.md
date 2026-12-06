---
title: "ClickUp pour une agence : la structure type (espaces, gabarits, automatisations)"
seoTitle: "ClickUp pour une agence : la structure type en 5 niveaux"
description: "Comment structurer ClickUp dans une agence de 10 à 50 personnes : espaces, dossiers par client, statuts, champs, gabarits et automatisations, avec les limites réelles."
date: 2026-12-10
category: Outils
readingTime: 9
draft: false
faq:
  - q: "Faut-il un espace ClickUp par client ?"
    a: "En général, non. Un espace par client multiplie les réglages à maintenir (statuts, champs, vues) et le forfait gratuit est limité à 5 espaces. Un espace « Clients » avec un dossier par client garde la même structure partout et reste lisible à 30 clients."
  - q: "Les clients peuvent-ils voir leurs tâches dans ClickUp ?"
    a: "Oui, comme invités. On les invite sur leur dossier ou leur liste seulement, avec le droit de commenter. Chaque forfait payant inclut un nombre de places d'invités ; au-delà, ClickUp facture une place de membre supplémentaire."
  - q: "Combien coûte ClickUp pour une agence de 20 personnes ?"
    a: "Selon la page de prix consultée le 6 décembre 2026, le forfait Business coûte 17 USD par utilisateur et par mois en facturation annuelle, soit environ 340 USD par mois pour 20 personnes. Le forfait Core est à 9 USD, mais avec 10 fois moins d'actions d'automatisation. Vérifiez la page de prix avant d'acheter : les forfaits changent souvent."
  - q: "ClickUp peut-il remplacer Make ou Zapier ?"
    a: "Pour ce qui se passe à l'intérieur de ClickUp (changer un statut, assigner, appliquer un gabarit, publier un commentaire), les automatisations natives suffisent. Dès qu'il faut relier ClickUp à votre comptabilité, à un formulaire externe ou à un outil de rapport, il faut un connecteur comme Make ou Zapier."
  - q: "Par quoi commencer quand on migre vers ClickUp ?"
    a: "Par un seul client et un seul type de projet. Construisez la structure, les statuts et le gabarit sur ce cas réel, faites-le tourner deux semaines, corrigez, puis seulement après copiez le modèle aux autres clients."
---

Trois ans après l'achat de ClickUp, l'agence a 14 espaces, 40 statuts différents et des tâches « À faire » qui datent de 2024. Chacun a monté son coin à sa façon, personne ne trouve rien, et l'équipe retourne aux courriels et au tableur. Le problème n'est pas l'outil : c'est l'absence de structure de départ.

Ce guide donne **une structure ClickUp type pour une agence de 10 à 50 personnes** : comment découper les espaces, quels statuts et champs créer, quels gabarits préparer et quelles automatisations activer en premier, avec les limites réelles des forfaits.

<div class="tldr">
<p class="tldr-k">En bref</p>
<ul>
<li>Un espace par type de travail (clients, ventes, interne), pas un espace par client.</li>
<li>Un dossier par client, une liste par mandat, et les mêmes statuts partout.</li>
<li>Trois gabarits suffisent pour démarrer : nouveau client, nouveau projet, livrable.</li>
<li>Les automatisations natives couvrent l'intérieur de ClickUp ; pour relier d'autres outils, il faut Make ou Zapier.</li>
</ul>
</div>

## Comment ClickUp est organisé : les 5 niveaux

ClickUp range tout dans une hiérarchie fixe ([ClickUp, *Intro to the Hierarchy*](https://help.clickup.com/hc/en-us/articles/13856392825367-Intro-to-the-Hierarchy)) :

| Niveau | Ce que c'est | Dans une agence |
| --- | --- | --- |
| Espace de travail (Workspace) | Toute l'organisation. ClickUp en recommande un seul. | L'agence |
| Espace (Space) | Un type de travail, avec ses propres réglages | Clients, Ventes, Interne |
| Dossier (Folder) | Un regroupement de listes, facultatif | Un client |
| Liste (List) | Les tâches d'un même projet | Un mandat ou un projet |
| Tâche et sous-tâche | Le travail à faire | Un livrable et ses étapes |

Les statuts se définissent au niveau de l'espace et sont hérités par les dossiers et les listes, qui peuvent les remplacer si besoin ([ClickUp, *Intro to Spaces*](https://help.clickup.com/hc/en-us/articles/6309466958103)). C'est la raison principale de ne pas créer un espace par client : chaque espace a ses propres réglages, et 30 espaces veulent dire 30 réglages à maintenir. Sur le forfait gratuit, le nombre d'espaces est d'ailleurs limité à 5.

## La structure type d'une agence

<figure class="schema">
<ol>
<li><strong>Espace Clients</strong> Un dossier par client (« Boulangerie Sainte-Rose »), avec une liste par mandat (« Mandat récurrent 2026 », « Refonte du site »).</li>
<li><strong>Espace Ventes</strong> Une liste « Demandes entrantes » et une liste « Soumissions envoyées », avec les statuts du cycle de vente.</li>
<li><strong>Espace Interne</strong> Administration, recrutement, marketing de l'agence, processus à documenter.</li>
<li><strong>Dossier Gabarits</strong> Dans l'espace Clients, les modèles de dossier, de liste et de tâche, jamais modifiés à la main.</li>
</ol>
<figcaption>Une structure ClickUp type pour une agence de 10 à 50 personnes</figcaption>
</figure>

Ce découpage répond aux trois questions qu'on pose tous les jours : « où en est ce client ? » (son dossier), « qu'est-ce que je fais aujourd'hui ? » (la vue « Mes tâches », qui traverse tous les espaces) et « qu'est-ce qui entre ? » (l'espace Ventes).

## Les statuts : les mêmes pour tous les clients

Des statuts communs permettent de voir d'un coup d'œil tout ce qui attend le client, tous mandats confondus. Pour l'espace Clients :

| Statut | Signification | Qui fait avancer |
| --- | --- | --- |
| À faire | Prêt à démarrer, brief complet | Chargé de compte |
| En cours | En production | Équipe |
| Révision interne | Relu par un collègue avant envoi | Équipe |
| À approuver | Envoyé au client, en attente de réponse | Client |
| À corriger | Commentaires reçus, nouvelle ronde | Équipe |
| Approuvé | Validé par l'approbateur nommé | Client |
| Livré | Mis en ligne ou remis, prêt à facturer | Chargé de compte |

Le statut « À approuver » est le plus utile : filtré sur toute l'agence, il montre exactement ce qui bloque du côté des clients. Notre guide sur l'[approbation des livrables client](/blogue/approbation-livrables-client/) détaille le circuit qui va avec.

## Les champs personnalisés à créer

Cinq champs couvrent l'essentiel. Plus, et personne ne les remplit.

- **Type de livrable** (liste déroulante) : publication, visuel, page web, rapport, campagne.
- **Heures estimées** (nombre) : pour comparer au temps réellement passé.
- **Ronde de révision** (nombre) : incrémentée à chaque retour « À corriger ».
- **Facturable** (case à cocher) : distingue le travail au mandat du travail hors mandat.
- **Approbateur client** (texte ou contact) : la personne nommée dans le brief.

Le suivi du temps est inclus dès le forfait Core, et les feuilles de temps à partir du forfait Business, selon la page de prix. Si vos heures sont saisies dans ClickUp, notre guide sur la [feuille de temps en agence](/blogue/feuille-de-temps-agence/) montre comment les faire remplir sans surveiller l'équipe.

<div class="inline-cta">
<p><strong>Votre ClickUp est devenu un fouillis ?</strong> On remet en place une structure claire et on relie ClickUp à vos formulaires, votre comptabilité et vos rapports, en 21 jours.</p>
<a class="btn btn-primary" href="/#histoire">Voir comment ça marche →</a>
</div>

## Les 3 gabarits qui font gagner le plus de temps

Les gabarits sont disponibles sur tous les forfaits, pour les espaces, dossiers, listes, tâches, documents et checklists ([ClickUp, *Intro to templates*](https://help.clickup.com/hc/en-us/articles/6326144923159-Intro-to-templates)).

1. **Gabarit de dossier « Nouveau client »** : une liste « Accueil » avec les étapes de notre [checklist d'onboarding client](/blogue/onboarding-client-agence/), une liste « Accès » et un document « Fiche client ». Un nouveau client est prêt en une minute.
2. **Gabarit de liste par type de projet** : site web, campagne, mandat récurrent mensuel. Chaque gabarit contient les tâches habituelles, leurs durées et leurs dépendances. ClickUp permet d'enregistrer les dates de début et d'échéance des tâches avec le gabarit.
3. **Gabarit de tâche « Livrable »** : description structurée (objectif, format, approbateur), checklist de révision interne et champs préremplis.

Le brief du client devrait arriver directement dans ces gabarits plutôt que dans un courriel. Notre guide sur le [brief client](/blogue/brief-client-agence/) explique comment un formulaire crée le projet tout seul.

## Les automatisations natives à activer en premier

Une automatisation ClickUp se compose d'un déclencheur (par exemple « quand le statut change »), de conditions facultatives et d'actions ([ClickUp, *Automations overview*](https://help.clickup.com/hc/en-us/articles/6312102752791-Automations-overview)). Cinq automatisations couvrent la majorité des besoins d'une agence :

| Déclencheur | Action | Effet |
| --- | --- | --- |
| Tâche créée dans une liste client | Appliquer le gabarit « Livrable » | Chaque tâche démarre complète |
| Statut passe à « Révision interne » | Assigner le relecteur | Plus de livrable oublié avant envoi |
| Statut passe à « À approuver » | Commenter en mentionnant le chargé de compte | L'envoi au client part le jour même |
| Statut passe à « À corriger » | Ajouter un commentaire de suivi et remettre l'assigné | La correction ne reste pas en suspens |
| Statut passe à « Livré » | Prévenir la personne qui facture | La facture part sans attendre la fin du mois |

Deux limites à connaître. Les conditions (par exemple « seulement si le type de livrable est une page web ») sont réservées au forfait Business et plus. Et chaque action exécutée compte dans un quota mensuel par espace de travail ; une fois le quota atteint, les automatisations se mettent en pause jusqu'au mois suivant.

## Ce que coûte ClickUp pour une agence

Prix relevés sur la [page de prix de ClickUp](https://clickup.com/pricing) le 6 décembre 2026, en dollars américains, facturation annuelle :

| Forfait | Prix par utilisateur et par mois | Actions d'automatisation par mois | Pour 20 personnes |
| --- | --- | --- | --- |
| Gratuit | 0 $ | 100 | 0 $ |
| Core | 9 $ | 1 000 | 180 $ par mois |
| Business | 17 $ | 10 000 | 340 $ par mois |

*Calcul : prix par utilisateur × 20. La page affiche aussi des prix réguliers de 12 $ et 25 $ : vérifiez le prix en facturation mensuelle avant d'acheter. Les forfaits Enterprise et Max ne sont pas détaillés ici.*

Pour une agence qui veut des automatisations avec conditions, les feuilles de temps et des approbations sur fichiers sans limite d'utilisation, le forfait Business est en pratique le point de départ. Vos clients peuvent être invités sans payer de place : le forfait Business inclut 5 places d'invités par membre, le forfait Core en inclut 2 par membre ([ClickUp, *Pricing per user role and plan*](https://help.clickup.com/hc/en-us/articles/6303244318999-Billing-for-guest-seats)).

## Ce que ClickUp ne fait pas bien seul

- **Les liens avec vos autres outils.** Créer une facture dans votre logiciel comptable, alimenter un rapport client ou recevoir un formulaire externe demande un connecteur. Notre comparatif [Make ou Zapier](/blogue/make-ou-zapier-agence/) aide à choisir.
- **Les formulaires avancés.** La logique conditionnelle des formulaires ClickUp est réservée aux forfaits Enterprise et Max sur la page de prix actuelle. Un formulaire externe comme Tally fait le travail pour moins cher.
- **La discipline.** Aucun outil ne survit à une équipe qui crée ses propres statuts. Nommez une personne responsable de la structure, la seule autorisée à créer des espaces et des statuts.

## La checklist de mise en place en une semaine

- [ ] Jour 1 : créer les 3 espaces et les statuts communs de l'espace Clients
- [ ] Jour 2 : créer les 5 champs personnalisés et le dossier Gabarits
- [ ] Jour 3 : construire les gabarits sur un vrai client et un vrai projet
- [ ] Jour 4 : activer les 5 automatisations et vérifier le quota d'actions
- [ ] Jour 5 : inviter le client pilote comme invité avec droit de commentaire
- [ ] Deux semaines plus tard : corriger ce qui coince, puis copier le modèle aux autres clients

Commencer petit sur un client réel vaut mieux que migrer 30 clients d'un coup sur une structure que personne n'a testée.

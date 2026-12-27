# Plan éditorial du blogue AxioPilot

Lu par la tâche planifiée du dimanche (13 h 43, heure de Montréal). Elle prend les 2 premiers sujets « à écrire »
dans l'ordre, et passe leur statut à « publié AAAA-MM-JJ » avec le slug réel.

## Cible depuis le 6 décembre 2026 : gestion immobilière (décision de Kevin)

Les articles s'adressent désormais aux **sociétés de gestion immobilière du Québec** (propriétaires-gestionnaires,
gestionnaires de copropriétés et d'immeubles locatifs, 5 à 50 employés) : directeurs, gestionnaires d'immeubles,
adjointes administratives. Les sujets « agences marketing » non publiés sont abandonnés.

Ces règles complètent `INSTRUCTIONS.md` et priment sur lui quand il parle d'agence :

- Lire « gestionnaire immobilier » partout où `INSTRUCTIONS.md` dit « fondateur d'agence » (qualité, FAQ, ton).
- Le sujet est toujours **le travail manuel entre les outils, les équipes, les locataires, les propriétaires et les
  entrepreneurs**. Ne jamais présenter comme manquante une fonction que les logiciels de gestion immobilière
  (Buildium, AppFolio, Yardi, DoorLoop, BuildingStack, etc.) offrent déjà : perception des loyers, demandes
  d'entretien en ligne, sélection des locataires, réponse téléphonique. Si un logiciel le fait, le dire.
- Les problèmes décrits sont présentés comme des situations fréquentes, jamais comme des faits mesurés, sauf
  source citée. Aucun chiffre inventé ; les exemples chiffrés sont marqués « exemple fictif » avec le calcul.
- Ne jamais écrire qu'AxioPilot « s'intègre » à un logiciel précis. Pour les API et connecteurs, ne citer que la
  documentation officielle de l'éditeur, datée, avec les limites par forfait.
- Contenu juridique ou fiscal (bail, avis, TAL, Code civil, RL-31, Loi 25, RBQ) : uniquement des sources
  officielles (tal.gouv.qc.ca, legisquebec.gouv.qc.ca, revenuquebec.ca, rbq.gouv.qc.ca, cai.gouv.qc.ca,
  educaloi.qc.ca), avec la date de consultation et la phrase « Ce guide n'est pas un avis juridique ». Si la
  règle ne peut pas être vérifiée sur une source officielle, reporter le sujet.
- Encadré `inline-cta` : parler de gestion immobilière (ex. : « Vos demandes d'entrepreneurs se suivent encore par
  courriel ? On relie vos outils existants pour que le suivi se fasse seul. »), sans prix, sans promesse de délai
  d'intégration, lien vers `/#histoire`.
- Liens internes : 2 minimum vers des articles de gestion immobilière déjà publiés (pas encore visibles = interdits).
  Tant qu'il n'en existe pas 2, mettre 1 lien vers l'article existant le plus pertinent (ex. : make-ou-zapier-agence,
  relance-factures-impayees-agence) ou aucun, plutôt qu'un lien forcé. Le lien ajouté depuis un article existant
  (étape 7) vise de préférence un article de gestion immobilière déjà publié.
- Slugs : mot-clé sans « agence ».

Règle anti-cannibalisation : un mot-clé principal = un seul article. Avant d'écrire,
vérifier qu'aucun article publié ne vise déjà le même mot-clé.

## Sujets gestion immobilière (à écrire dans l'ordre)

| # | Statut | Mot-clé principal | Angle / promesse de l'article | Liens internes à faire |
|---|---|---|---|---|
| 25 | publié 2026-12-15 (avis-modification-bail) | avis de modification du bail | Calendrier et délais légaux (Québec) pour les avis de renouvellement, et comment ne rater aucun envoi sur 200 logements (sources TAL ; utile dès janvier) | |
| 26 | publié 2026-12-17 (suivi-entrepreneurs-gestion-immobiliere) | suivi des entrepreneurs gestion immobilière | Relancer les entrepreneurs sans courir après : registre unique, statuts, relances, photo de fin de travaux | avis de modification du bail |
| 27 | publié 2026-12-22 (releve-31) | relevé 31 | Produire les RL-31 sans ressaisie : quoi transmettre, date limite, où sont les données (sources Revenu Québec) | avis de modification du bail |
| 28 | publié 2026-12-24 (rapport-mensuel-proprietaire) | rapport mensuel propriétaire | Le rapport aux propriétaires (ou au CA de copropriété) que vous ne montez plus à la main : contenu, sources, envoi | suivi des entrepreneurs |
| 29 | publié 2026-12-29 (approbation-depenses-proprietaire) | approbation des dépenses propriétaire | Faire approuver une soumission d'entrepreneur par le propriétaire ou le CA sans 6 courriels | suivi des entrepreneurs, rapport propriétaire |
| 30 | publié 2026-12-31 (licence-rbq-entrepreneur) | licence rbq entrepreneur | Vérifier licences RBQ et assurances des entrepreneurs, et suivre les dates d'expiration (sources RBQ) | suivi des entrepreneurs |
| 31 | à écrire | avis aux locataires travaux | Prévenir les locataires d'une coupure d'eau ou de travaux : délais légaux, modèles d'avis, envoi groupé | avis de modification du bail |
| 32 | à écrire | double saisie gestion immobilière | Où la même information est tapée 2 ou 3 fois (logiciel, comptabilité, tableur) et comment l'éviter | rapport propriétaire |
| 33 | à écrire | roulement de logement | Checklist de relocation entre deux locataires : clés, inspection, travaux, annonce, sans rien oublier | suivi des entrepreneurs, avis aux locataires |
| 34 | à écrire | loi 25 gestion immobilière | Renseignements personnels des locataires : ce que la Loi 25 exige concrètement d'un gestionnaire (sources CAI) | double saisie |
| 35 | à écrire | coût d'une tâche manuelle gestion immobilière | Calculer ce que coûte une tâche répétitive dans un portefeuille de 300 portes (exemple fictif chiffré) | double saisie |
| 36 | à écrire | logiciel de gestion immobilière québec | Ce que Buildium, AppFolio, Yardi, DoorLoop et BuildingStack font vraiment, et ce qui reste à la main autour (docs officielles datées, aucun classement payé) | double saisie, coût tâche manuelle |
| 37 | à écrire | demandes des locataires hors logiciel | Les demandes qui arrivent par courriel, texto, concierge : les ramener au même endroit sans changer de logiciel | suivi des entrepreneurs, logiciel |
| 38 | à écrire | inspection de logement | Inspection d'entrée et de sortie : grille, photos datées, rapport envoyé automatiquement | roulement de logement |
| 39 | à écrire | assemblée de copropriété | Préparer convocation, documents et procès-verbal de l'assemblée annuelle sans y passer une semaine (sources Code civil) | rapport propriétaire, approbation des dépenses |
| 40 | à écrire | api buildium | Relier Buildium à d'autres outils : ce que permet l'API selon le forfait, ce qu'il faut vérifier avant (doc officielle datée) | logiciel de gestion immobilière |
| 41 | à écrire | adjointe administrative gestion immobilière | Embaucher une adjointe de plus ou automatiser : comment trancher avec ses propres chiffres | coût tâche manuelle |
| 42 | à écrire | 1er juillet gestionnaire immobilier | Préparer la période des déménagements : calendrier de mars à juillet, entrepreneurs, clés, communications | roulement de logement, avis aux locataires |

## Historique : sujets « agences marketing » (cible abandonnée le 6 décembre 2026)

| # | Statut | Mot-clé principal | Angle / promesse de l'article | Liens internes à faire |
|---|---|---|---|---|
| 0 | publié 2026-11-04 (onboarding-client-agence) | onboarding client agence | Checklist des 10 étapes à automatiser | |
| 0 | publié 2026-11-05 (automatiser-rapport-client-agence) | rapport client agence | Automatiser le rapport mensuel | |
| 0 | publié 2026-11-06 (soumission-agence-repondre-rapidement) | soumission agence | Répondre à une soumission en moins d'une heure | |
| 0 | publié 2026-11-10 (heures-non-facturables-agence) | heures non facturables agence | Où elles partent, 6 façons de les réduire | |
| 1 | publié 2026-11-12 (relance-factures-impayees-agence) | relance facture impayée | Calendrier de relance + modèles de courriels + automatisation | heures non facturables, soumission |
| 2 | publié 2026-11-17 (rentabilite-client-agence) | rentabilité par client agence | Calculer la marge réelle de chaque client (méthode + gabarit) | heures non facturables, rapport client |
| 3 | publié 2026-11-19 (collecte-acces-clients-agence) | collecte des accès clients | Récupérer accès Google Ads, Meta, GA4, site sans 15 courriels | onboarding |
| 4 | publié 2026-11-24 (depassement-mandat-agence) | dépassement de mandat agence | Repérer et facturer le « scope creep » avant qu'il mange la marge | heures non facturables, rentabilité |
| 5 | publié 2026-11-26 (make-ou-zapier-agence) | make ou zapier agence | Comparatif honnête pour une agence de 10 à 50 personnes (prix en CAD) | onboarding, rapport client |
| 6 | publié 2026-12-01 (feuille-de-temps-agence) | feuille de temps agence | Faire remplir les feuilles de temps sans police interne | heures non facturables |
| 7 | publié 2026-12-03 (brief-client-agence) | brief client agence | Formulaire de brief qui alimente directement le projet | onboarding, soumission |
| 8 | publié 2026-12-08 (approbation-livrables-client) | approbation livrables client | Réduire les allers-retours de révisions et les approbations perdues | dépassement de mandat |
| 9 | publié 2026-12-10 (clickup-agence) | clickup agence | Structure ClickUp type pour une agence (espaces, gabarits, automatisations) | onboarding, brief |
| 10 | abandonné 2026-12-06 (cible changée) | réunion de suivi client | Remplacer le statut hebdo par une mise à jour automatique | rapport client |
| 11 | abandonné 2026-12-06 (cible changée) | taux d'utilisation agence | Mesurer et améliorer le taux d'utilisation de l'équipe | heures non facturables, feuille de temps |
| 12 | abandonné 2026-12-06 (cible changée) | mandat récurrent agence | Suivre la consommation d'heures d'un retainer en temps réel | rentabilité, dépassement |
| 13 | abandonné 2026-12-06 (cible changée) | offboarding client agence | Fin de mandat propre : accès, fichiers, bilan, porte ouverte | onboarding |
| 14 | abandonné 2026-12-06 (cible changée) | crm petite agence | HubSpot, Pipedrive ou ClickUp : quoi choisir à 10-50 personnes | soumission |
| 15 | abandonné 2026-12-06 (cible changée) | coût d'une tâche manuelle | Calculer ce que coûte vraiment une tâche répétitive (exemple chiffré) | heures non facturables |
| 16 | abandonné 2026-12-06 (cible changée) | embaucher ou automatiser | Coordonnateur de plus ou automatisation : comment trancher | coût tâche manuelle |
| 17 | abandonné 2026-12-06 (cible changée) | loi 25 agence marketing | Ce que la Loi 25 change pour les outils et automatisations d'une agence (sources officielles uniquement) | collecte des accès |
| 18 | abandonné 2026-12-06 (cible changée) | contrat client agence signature électronique | Générer et faire signer contrats et mandats automatiquement | soumission, onboarding |
| 19 | abandonné 2026-12-06 (cible changée) | demandes clients agence | Centraliser les demandes (courriel, Slack, texto) sans rien perdre | approbation livrables |
| 20 | abandonné 2026-12-06 (cible changée) | rapport google ads automatisé | Looker Studio pas à pas pour un rapport Google Ads client | rapport client |
| 21 | abandonné 2026-12-06 (cible changée) | leads entrants agence | Qualifier et répondre aux demandes entrantes en moins d'une heure | soumission, crm |
| 22 | abandonné 2026-12-06 (cible changée) | subvention transformation numérique québec | Aides disponibles pour automatiser une PME québécoise (chiffres et programmes vérifiés sur les sites officiels, sinon ne pas publier) | coût tâche manuelle |
| 23 | abandonné 2026-12-06 (cible changée) | ia agence marketing tâches | Ce que l'IA automatise vraiment bien en agence aujourd'hui, et ce qu'elle rate | heures non facturables |
| 24 | abandonné 2026-12-06 (cible changée) | processus agence documenter | Documenter ses processus avant de les automatiser (méthode en 1 journée) | clickup |

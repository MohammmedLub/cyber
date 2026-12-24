# TotalEnergies × INTEC — leerproject / projet d'apprentissage

**NL** · Een tweetalige website (Nederlands/Frans) die mijn werk als *Local IT / on-site support* bij TotalEnergies verbindt met mijn opleiding **Cybersecurity Engineer** bij INTEC BRUSSEL: het bedrijf, de producten, de systemen, de processen, echte (geanonimiseerde) problemen, de mensen en rollen, en de skills die ik nodig heb.

**FR** · Un site bilingue (néerlandais/français) qui relie mon travail de *Local IT / support sur site* chez TotalEnergies à ma formation **Cybersecurity Engineer** chez INTEC BRUSSEL : l'entreprise, les produits, les systèmes, les processus, des problèmes réels (anonymisés), les personnes et les rôles, et les compétences dont j'ai besoin.

> Persoonlijk leerproject — niet verbonden aan of goedgekeurd door TotalEnergies of INTEC BRUSSEL.
> Projet personnel — non affilié à TotalEnergies ni à INTEC BRUSSEL, ni approuvé par eux.

## Inhoud / Contenu

| # | NL | FR |
|---|----|----|
| 01 | Start | Accueil |
| 02 | Mijn doel (de juiste prompt) | Mon objectif (le bon prompt) |
| 03 | **Over mij**: profiel en skills | **À propos de moi** : profil et compétences |
| 04 | Het bedrijf (segmenten, cijfers, België) | L'entreprise (secteurs, chiffres, Belgique) |
| 05 | Producten & klanten | Produits & clients |
| 06 | IT-landschap & systemen + levenscyclus laptop | Paysage IT & systèmes + cycle de vie du portable |
| 07 | Processen (ITIL, P1–P4, onboarding, offboarding, CMDB) | Processus (ITIL, P1–P4, onboarding, offboarding, CMDB) |
| 08 | **Procesmodel** (6 procesfamilies + RACI) | **Cartographie des processus** (6 familles + RACI) |
| 09 | **14 protocollen (SOP's)** om af te vinken | **14 protocoles (SOP)** à cocher |
| 10 | **Procesmodellen (BPMN)**: 14 interactieve diagrammen met swimlanes, beslissingen en wachttijden; per stap werkwijze, nagebouwd scherm, document/veld en risico; PDF NL/FR in `docs/`; **🇧🇪 BE-versie** per protocol (taal, feestdagen, GDPR/GBA, NIS2/CCB, CAO 81, WEEE, welzijn op het werk) | **Modèles de processus (BPMN)** : 14 diagrammes interactifs avec couloirs, décisions et délais ; par étape méthode, écran reconstitué, document/champ et risque ; PDF NL/FR dans `docs/` ; **🇧🇪 version BE** par protocole (langue, jours fériés, RGPD/APD, NIS2/CCB, CCT 81, DEEE, bien-être au travail) |
| 11 | Problemen & oplossingen (6 cases) | Problèmes & solutions (6 cas) |
| 12 | **Probleembibliotheek**: 25 incidenten met diagnose, commando's, oplossing, escalatie, SOP, INTEC-module, lab en snelle check; filter + zoeken | **Bibliothèque des problèmes** : 25 incidents avec diagnostic, commandes, solution, escalade, SOP, module INTEC, lab et test rapide ; filtre + recherche |
| 13 | **Incident-simulator** (keuzes + score) | **Simulateur d'incidents** (choix + score) |
| 14 | Mensen & netwerk | Personnes & réseau |
| 15 | INTEC ↔ TotalEnergies (POP-modules, 3-luik) | INTEC ↔ TotalEnergies (modules POP, 3 volets) |
| 16 | **Labs per INTEC-module** (bewijs voor portfolio) | **Labs par module INTEC** (preuve pour portfolio) |
| 17 | Competenties (interactief) | Compétences (interactif) |
| 18 | **Skill-check** (12 vragen, score per module) | **Test de compétences** (12 questions, score par module) |
| 19 | Leerplan 12 weken | Plan de 12 semaines |
| 20 | **Business case** + waardecalculator + pitch | **Business case** + calculateur de valeur + pitch |
| 21 | **Doelen**: C1 NL/FR/EN, certificaten, doelrollen | **Objectifs** : C1 NL/FR/EN, certifications, postes visés |
| 22 | Klaar voor het gesprek (pitch + STAR) | Prêt pour l'entretien (pitch + STAR) |
| 23 | Woordenlijst NL/FR/EN | Glossaire NL/FR/EN |

**`it-map.html`** (NL/FR/EN): interactieve kaart van toestellen, netwerk, identiteit, beveiliging en bedrijfsdiensten + 5 cases met nagebouwde schermen / carte interactive des appareils, réseau, identité, sécurité et services métier + 5 cas avec écrans reconstitués.

**`workplace/`** (EN/FR/NL/AR): virtuele IT-werkplek met 12 missies; alle tools delen één set verzonnen gegevens / bureau IT virtuel, 12 missions, données fictives partagées.

**`pipeline/`**: zet een incidentexport lokaal om in anonieme totalen / transforme localement un export d'incidents en totaux anonymes. Zie / voir `docs/AUDIT.md`, `docs/PROGRESS.md`.

Taal kiezen / choisir la langue: knop rechtsboven, of `index.html?lang=nl` / `index.html?lang=fr`.

## Openen / Ouvrir

Geen installatie nodig: open `index.html` in een browser. / Aucune installation : ouvrir `index.html` dans un navigateur.

## Koppelen aan je website / Relier à ton site

**1. GitHub Pages (gratis hosting / hébergement gratuit)**
Repository → *Settings* → *Pages* → *Deploy from a branch* → kies de branch en `/ (root)`. Daarna staat de site op:

```
https://mohammmedlub.github.io/cyber/TOTALENERGIES-INTEC/
```

**2. Een link of knop op je website / Un lien ou bouton sur ton site**

```html
<a href="https://mohammmedlub.github.io/cyber/TOTALENERGIES-INTEC/?lang=nl">Project TotalEnergies × INTEC (NL)</a>
<a href="https://mohammmedlub.github.io/cyber/TOTALENERGIES-INTEC/?lang=fr">Projet TotalEnergies × INTEC (FR)</a>
```

**3. Insluiten / Intégrer (iframe)**

```html
<iframe src="https://mohammmedlub.github.io/cyber/TOTALENERGIES-INTEC/?lang=nl"
        title="TotalEnergies × INTEC" style="width:100%;height:90vh;border:0"></iframe>
```

**4. Kopiëren / Copier** — de map `TOTALENERGIES-INTEC/` is volledig zelfstandig (HTML + CSS + JS, geen build). Je kunt ze in elke andere website of repository plaatsen.

## Inhoud aanpassen / Modifier le contenu

Alle teksten staan in `assets/content.js`, `assets/content-pro.js`, `assets/content-problems.js`, `assets/content-bpmn.js` en `assets/content-bpmn-be.js`. Elke tekst is `L(\`Nederlands\`, \`Français\`)`. Pas daar aan; de pagina past zich automatisch aan.

Toutes les textes sont dans `assets/content.js`, au format `L(\`néerlandais\`, \`français\`)`.

## Vertrouwelijkheid / Confidentialité (belangrijk / important)

Deze repository is **publiek**. Daarom:

- ✅ wel: publieke bedrijfsinformatie (met bronnen), publieke productnamen (Intune, Entra ID, ServiceNow…), algemeen geformuleerde ervaring;
- ❌ niet: namen of e-mailadressen van collega's of INTEC-personeel, toestelnummers, serienummers, interne portalen of links, interne projectnamen, telefoonnummers, exports uit Intune/Entra/ServiceNow, screenshots van interne tools.

Ce dépôt est **public**. Aucune donnée interne (noms, e-mails, numéros d'appareils, liens internes, exports, captures d'écran d'outils internes) ne doit y être ajoutée.

## Bronnen / Sources

- TotalEnergies at a glance — https://totalenergies.com/company/identity/totalenergies-at-a-glance
- TotalEnergies employees — https://totalenergies.com/company/strength/employees
- TotalEnergies in Belgium — https://totalenergies.com/belgium
- Antwerp platform — https://totalenergies.com/company/projects/oil/antwerp-refining-petrochemical-platform-belgium
- Form 20-F FY2025 (SEC) — https://www.sec.gov/Archives/edgar/data/879764/000110465926035876/tot-20251231xex15d1.htm
- INTEC BRUSSEL — POP *Cybersecurity Engineer*, procedure 3-luik, cursus Sociale vaardigheden (cursusmateriaal, niet publiek gedeeld / supports de cours, non publiés)


## PDF's opnieuw maken / Régénérer les PDF

Open `index.html?print=bpmn,protocollen&lang=nl` (of `lang=fr`) en druk af naar PDF (liggend/paysage). Zo krijg je alle diagrammen met elke stap uitgeklapt. Voeg `&be=1` toe voor de BE-versie.

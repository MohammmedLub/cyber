# TotalEnergies × INTEC — leerproject / projet d'apprentissage

**NL** · Een tweetalige website (Nederlands/Frans) die mijn werk als *Local IT / on-site support* bij TotalEnergies verbindt met mijn opleiding **Cybersecurity Engineer** bij INTEC BRUSSEL: het bedrijf, de producten, de systemen, de processen, echte (geanonimiseerde) problemen, de mensen en rollen, en de skills die ik nodig heb.

**FR** · Un site bilingue (néerlandais/français) qui relie mon travail de *Local IT / support sur site* chez TotalEnergies à ma formation **Cybersecurity Engineer** chez INTEC BRUSSEL : l'entreprise, les produits, les systèmes, les processus, des problèmes réels (anonymisés), les personnes et les rôles, et les compétences dont j'ai besoin.

> Persoonlijk leerproject — niet verbonden aan of goedgekeurd door TotalEnergies of INTEC BRUSSEL.
> Projet personnel — non affilié à TotalEnergies ni à INTEC BRUSSEL, ni approuvé par eux.

## Inhoud / Contenu

| # | NL | FR |
|---|----|----|
| 01 | Start | Accueil |
| 02 | Het bedrijf (segmenten, cijfers, België) | L'entreprise (secteurs, chiffres, Belgique) |
| 03 | Producten & klanten | Produits & clients |
| 04 | IT-landschap & systemen + levenscyclus laptop | Paysage IT & systèmes + cycle de vie du portable |
| 05 | Processen (ITIL, P1–P4, onboarding, offboarding, CMDB) | Processus (ITIL, P1–P4, onboarding, offboarding, CMDB) |
| 06 | Problemen & oplossingen (6 cases) | Problèmes & solutions (6 cas) |
| 07 | Mensen & netwerk (rollen, netwerkplan, berichten) | Personnes & réseau (rôles, plan de réseau, messages) |
| 08 | INTEC ↔ TotalEnergies (alle POP-modules, 3-luikprocedure) | INTEC ↔ TotalEnergies (tous les modules du POP, procédure en 3 volets) |
| 09 | Competenties (interactief + competentiekaart) | Compétences (interactif + carte de compétences) |
| 10 | Leerplan 12 weken (afvinken) | Plan de 12 semaines (à cocher) |
| 11 | Klaar voor het gesprek (pitch + STAR) | Prêt pour l'entretien (pitch + STAR) |
| 12 | Woordenlijst NL/FR/EN (zoekbaar) | Glossaire NL/FR/EN (avec recherche) |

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

Alle teksten staan in [`assets/content.js`](assets/content.js). Elke tekst is `L(\`Nederlands\`, \`Français\`)`. Pas daar aan; de pagina past zich automatisch aan.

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

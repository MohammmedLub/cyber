# Interview story (STAR): about 90 seconds

Say it in the language of the interview. Replace the lab numbers with your own if you run it at work. Never use real names, tickets or internal tools.

## English

**Situation.** In companies, people who leave often keep access for days, and people who change jobs keep their old rights. For an auditor that is a finding. At a bank it also breaks segregation of duties.
**Task.** I wanted joiners, movers and leavers to follow the HR file automatically, with proof for every change.
**Action.** I built a lab domain with OUs per department and the AGDLP group model. Then I wrote a PowerShell script that reads the HR changes. It disables leavers first, swaps movers' roles with the old rights removed first, and creates joiners with only their role groups. It stops on duplicates and unknown departments instead of guessing, supports a dry run, and logs every change. A second script does the access review.
**Result.** In the test set, every leaver lost access on the right date and every mover had only the new rights. Every step is in a log an auditor can read. 21 automated checks pass.

## Français

**Situation.** Dans beaucoup d’entreprises, les personnes qui partent gardent leurs accès pendant des jours, et celles qui changent de poste gardent leurs anciens droits. Pour un auditeur, c’est une non-conformité. Dans une banque, cela casse aussi la séparation des tâches.
**Tâche.** Je voulais que les arrivées, mutations et départs suivent automatiquement le fichier RH, avec une preuve pour chaque changement.
**Action.** J’ai construit un domaine de test avec une OU par département et le modèle de groupes AGDLP. Ensuite, j’ai écrit un script PowerShell qui lit les changements RH. Il désactive d’abord les départs, il retire les anciens droits des mutations avant d’ajouter les nouveaux, et il crée les arrivées avec seulement leurs groupes de rôle. Il s’arrête sur les doublons et les départements inconnus au lieu de deviner, il propose un mode test et il journalise chaque changement. Un deuxième script fait la revue des accès.
**Résultat.** Dans le jeu de test, chaque départ a perdu ses accès à la bonne date et chaque mutation n’avait plus que les nouveaux droits. Chaque étape est dans un journal lisible par un auditeur. 21 contrôles automatiques passent.

## Nederlands

**Situatie.** In veel bedrijven houden mensen die vertrekken nog dagen toegang, en mensen die van functie veranderen houden hun oude rechten. Voor een auditor is dat een bevinding. In een bank breekt het ook de functiescheiding.
**Taak.** Ik wilde dat in-, door- en uitstroom automatisch het HR-bestand volgen, met een bewijs voor elke wijziging.
**Actie.** Ik bouwde een testdomein met een OU per afdeling en het AGDLP-groepsmodel. Daarna schreef ik een PowerShell-script dat de HR-wijzigingen leest. Het schakelt vertrekkers eerst uit, haalt bij doorstromers eerst de oude rechten weg en geeft dan de nieuwe, en maakt nieuwkomers aan met alleen hun rolgroepen. Het stopt bij dubbels en onbekende afdelingen in plaats van te gokken, heeft een testmodus en logt elke wijziging. Een tweede script doet de toegangsreview.
**Resultaat.** In de testset verloor elke vertrekker zijn toegang op de juiste datum en had elke doorstromer alleen nog de nieuwe rechten. Elke stap staat in een log die een auditor kan lezen. 21 automatische controles slagen.

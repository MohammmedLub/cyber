/*
 * PRO-uitbreiding / Extension PRO — protocollen, simulator, labs, skill-check,
 * business case en doelen. Gebaseerd op patronen uit de praktijk (geanonimiseerd):
 * geen namen, toesteltags, interne links, ticketnummers of interne cijfers.
 */
(function () {
  const L = (nl, fr) => ({ nl, fr });
  const C = window.CONTENT;

  Object.assign(C.ui.nl, {
    trigger: `Wanneer`, roles: `Wie`, before: `Vooraf nodig`, stepsLbl: `Stappen (afvinken)`, doneWhen: `Klaar als`,
    pitfalls: `Valkuilen uit de praktijk`, kpi: `Meten (KPI)`, restart: `Opnieuw`, score: `Score`, correct: `Juist`,
    wrong: `Niet juist`, result: `Resultaat per module`, answered: `beantwoord`, proof: `Bewijs voor je portfolio`,
    validate: `Ik kan het als…`, perMonth: `per maand`, perYear: `per jaar`,
  });
  Object.assign(C.ui.fr, {
    trigger: `Quand`, roles: `Qui`, before: `Prérequis`, stepsLbl: `Étapes (à cocher)`, doneWhen: `Terminé quand`,
    pitfalls: `Pièges vécus sur le terrain`, kpi: `Mesurer (KPI)`, restart: `Recommencer`, score: `Score`, correct: `Correct`,
    wrong: `Incorrect`, result: `Résultat par module`, answered: `répondues`, proof: `Preuve pour ton portfolio`,
    validate: `Je sais le faire si…`, perMonth: `par mois`, perYear: `par an`,
  });

  /* ================================================================ SECTIONS */
  const prompt = {
    id: `doel`, icon: `🎯`, title: L(`Mijn doel (de juiste prompt)`, `Mon objectif (le bon prompt)`),
    blocks: [
      { type: `callout`, kind: `info`, text: L(
        `Dit is je vraag, herschreven zodat iedereen (en elke AI) begrijpt wat je wil. Kopieer hem en hergebruik hem.`,
        `Voici ta demande, réécrite pour que tout le monde (et toute IA) comprenne ce que tu veux. Copie-la et réutilise-la.`) },
      { type: `templates`, heading: L(`De prompt`, `Le prompt`), items: [{
        title: L(`Volledige prompt`, `Prompt complet`),
        nl: `Ik werk als IT-support (onsite, onboarding/offboarding, incidenten) bij een groot energiebedrijf en volg de opleiding Cybersecurity Engineer bij INTEC (Windows Client 42u, Windows Server 161u, Network Essentials 70u, CCST Cybersecurity 119u, Firewall, Cloud 10,5u). Bouw met mijn eigen notities en troubleshooting: (1) een standaardprotocol per proces (stappen, controles, valkuilen, escalatie, KPI); (2) een overzicht van alle IT-processen van het bedrijf; (3) interactieve oefeningen en labs gebaseerd op echte incidenten, niet op boeken, met een test om mijn niveau te meten; (4) een business case om dit intern voor te stellen en daardoor erkenning, een vast contract of een betere job te krijgen, met mijn skills in business, financiën en marketing; (5) een plan om C1 te halen in Nederlands, Frans en Engels en een betaalde job in cybersecurity. Alles in het Nederlands en het Frans, zonder vertrouwelijke bedrijfsgegevens.`,
        fr: `Je travaille au support IT (sur site, onboarding/offboarding, incidents) dans un grand groupe énergétique et je suis la formation Cybersecurity Engineer chez INTEC (Windows Client 42 h, Windows Server 161 h, Network Essentials 70 h, CCST Cybersecurity 119 h, Firewall, Cloud 10,5 h). À partir de mes notes et de mon troubleshooting, construis : (1) un protocole standard par processus (étapes, contrôles, pièges, escalade, KPI) ; (2) une cartographie de tous les processus IT de l'entreprise ; (3) des exercices interactifs et des labs basés sur de vrais incidents, pas sur des livres, avec un test pour mesurer mon niveau ; (4) un business case pour proposer cela en interne et obtenir reconnaissance, CDI ou un meilleur poste, avec mes compétences en business, finance et marketing ; (5) un plan pour atteindre le C1 en néerlandais, français et anglais et un emploi payé en cybersécurité. Tout en néerlandais et en français, sans données confidentielles de l'entreprise.`,
      }] },
      { type: `cards`, heading: L(`Hoe deze site je doel dient`, `Comment ce site sert ton objectif`), items: [
        { title: L(`Protocollen`, `Protocoles`), text: L(`13 SOP's die je vandaag kan gebruiken en afvinken.`, `13 SOP à utiliser et cocher dès aujourd'hui.`), link: `protocollen` },
        { title: L(`Probleembibliotheek`, `Bibliothèque des problèmes`), text: L(`25 incidenten: diagnose, commando's, oplossing, escalatie, INTEC-module.`, `25 incidents : diagnostic, commandes, solution, escalade, module INTEC.`), link: `bibliotheek` },
        { title: L(`Simulator`, `Simulateur`), text: L(`Echte incidenten als keuzespel met score.`, `De vrais incidents en jeu de choix avec score.`), link: `simulator` },
        { title: L(`Labs`, `Labs`), text: L(`Per INTEC-module bouwen, met bewijs voor je portfolio.`, `Construire par module INTEC, avec preuve pour ton portfolio.`), link: `labs` },
        { title: L(`Skill-check`, `Test de compétences`), text: L(`Meet je niveau per module.`, `Mesure ton niveau par module.`), link: `check` },
        { title: L(`Business case`, `Business case`), text: L(`Bereken de waarde en stel het voor.`, `Calcule la valeur et présente-la.`), link: `waarde` },
        { title: L(`Doelen C1 + job`, `Objectifs C1 + emploi`), text: L(`Mijlpalen tot een betaalde job.`, `Jalons jusqu'à un emploi payé.`), link: `doelen` },
      ] },
    ],
  };

  const structuur = {
    id: `structuur`, icon: `🗺️`, title: L(`Procesmodel van de IT-werkplek`, `Cartographie des processus IT`),
    blocks: [
      { type: `prose`, text: L(
        `<p>Elk ticket hoort bij één van zes procesfamilies. Wie dat ziet, kan het werk structureren, meten en verbeteren: precies wat een manager wil.</p>`,
        `<p>Chaque ticket appartient à l'une des six familles de processus. Qui voit cela peut structurer, mesurer et améliorer le travail : exactement ce qu'un manager attend.</p>`) },
      { type: `table`, head: [L(`Procesfamilie`, `Famille`), L(`Typische tickets`, `Tickets typiques`), L(`Systemen`, `Systèmes`), L(`Protocollen`, `Protocoles`), `KPI`], rows: [
        [L(`1. Hire-to-retire (identiteit)`, `1. Hire-to-retire (identité)`), L(`Nieuwkomer, vertrek, verhuis, account (de)activeren`, `Arrivée, départ, mobilité, (dés)activation de compte`), `HR-tool, AD, Entra ID`, `SOP-01, 02, 05`, L(`Laptop klaar op dag 1 (%)`, `PC prêt au jour 1 (%)`)],
        [L(`2. Request-to-fulfil`, `2. Request-to-fulfil`), L(`Extra hardware, software, telefoon, leenlaptop`, `Matériel supplémentaire, logiciel, téléphone, prêt`), `ServiceNow (RITM/TASK)`, `SOP-13`, L(`Doorlooptijd RITM`, `Délai RITM`)],
        [L(`3. Incident-to-resolution`, `3. Incident-to-resolution`), L(`Aanmelden, printen, scherm, netwerk, VPN`, `Authentification, impression, écran, réseau, VPN`), `ServiceNow (INC), Intune`, `SOP-06…10`, L(`MTTR, heropend (%)`, `MTTR, réouverts (%)`)],
        [L(`4. Asset lifecycle`, `4. Cycle de vie des assets`), L(`Uitgifte, vervanging, PC refresh, quarantaine, wipe, RMA`, `Remise, remplacement, PC refresh, quarantaine, wipe, RMA`), `CMDB, Excel-park, Autopilot`, `SOP-02, 03, 04, 10`, L(`CMDB = realiteit (%)`, `CMDB = réalité (%)`)],
        [L(`5. Access & security`, `5. Accès & sécurité`), L(`MFA, BitLocker, phishing, verdachte activiteit`, `MFA, BitLocker, phishing, activité suspecte`), `Entra ID, Defender, Zscaler`, `SOP-06, 07, 12`, L(`Tijd tot melding SOC`, `Délai de signalement SOC`)],
        [L(`6. Service quality`, `6. Qualité de service`), L(`Pending user, afspraak, claim, escalatie`, `Pending user, rendez-vous, claim, escalade`), `ServiceNow, dashboard`, `SOP-11`, L(`% tickets met afspraak`, `% tickets avec rendez-vous`)],
      ] },
      { type: `table`, caption: L(`RACI: wie doet wat (R = doet, A = eindverantwoordelijk, C = raadplegen, I = informeren)`, `RACI : qui fait quoi (R = réalise, A = responsable final, C = consulté, I = informé)`),
        head: [L(`Activiteit`, `Activité`), L(`Manager (N+1)`, `Manager (N+1)`), `HR`, L(`Onsite IT`, `IT sur site`), L(`Service desk`, `Service desk`), L(`Gebruiker`, `Utilisateur`)], rows: [
          [L(`Aanvraag nieuwkomer/vertrek`, `Demande arrivée/départ`), `R/A`, `C`, `I`, `I`, `—`],
          [L(`Laptop voorbereiden en uitgeven`, `Préparer et remettre le PC`), `I`, `—`, `R/A`, `C`, `C`],
          [L(`Account deactiveren`, `Désactiver le compte`), `C`, `R`, `I`, `A`, `—`],
          [L(`Materiaal terugbrengen + formulier tekenen`, `Restituer le matériel + signer`), `A`, `—`, `R`, `—`, `R`],
          [L(`Quarantaine, wipe, CMDB bijwerken`, `Quarantaine, wipe, mise à jour CMDB`), `—`, `—`, `R/A`, `I`, `—`],
          [L(`Incident oplossen`, `Résoudre l'incident`), `I`, `—`, `R`, `A`, `C`],
        ] },
    ],
  };

  /* ---------- SOP library ---------- */
  const S = (id, title, trigger, roles, before, steps, done, pitfalls, escalate, kpi, intec) =>
    ({ id, title, trigger, roles, before, steps, done, pitfalls, escalate, kpi, intec });

  const protocollen = {
    id: `protocollen`, icon: `📘`, title: L(`Protocollen (SOP's)`, `Protocoles (SOP)`),
    blocks: [
      { type: `callout`, kind: `warn`, text: L(
        `Generieke versie, veilig om te delen. Voor intern gebruik vul je de echte tools, formulieren en termijnen van je team in. Publiceer nooit interne links, namen of toesteltags.`,
        `Version générique, sûre à partager. Pour l'usage interne, complète avec les vrais outils, formulaires et délais de ton équipe. Ne publie jamais de liens internes, noms ou tags d'appareils.`) },
      { type: `sops`, items: [
        S(`sop01`, L(`SOP-01 · Onboarding nieuwkomer`, `SOP-01 · Onboarding d'un nouvel arrivant`),
          L(`RITM "nieuwkomer" goedgekeurd, startdatum bekend.`, `RITM « nouvel arrivant » approuvé, date de début connue.`),
          L(`Manager, HR, onsite IT, gebruiker`, `Manager, RH, IT sur site, utilisateur`),
          L(`Type gebruiker (intern / extern / student / consultant), account aangemaakt, licentie, materiaallijst.`, `Type d'utilisateur (interne / externe / étudiant / consultant), compte créé, licence, liste du matériel.`),
          [
            L(`Controleer de aanvraag: type gebruiker, startdatum, locatie, nodig materiaal (laptop, dock, scherm, headset, gsm).`, `Vérifie la demande : type d'utilisateur, date, site, matériel nécessaire (PC, dock, écran, casque, GSM).`),
            L(`Kies een laptop uit de stock (status "beschikbaar"), noteer serienummer en staat (nieuw / goed / gemiddeld).`, `Choisis un PC en stock (statut « disponible »), note le numéro de série et l'état (neuf / bon / moyen).`),
            L(`Pre-provisioning: Autopilot-registratie en groepstag OK, laptop aan het netwerk, apps en beleid laten installeren.`, `Pre-provisioning : enregistrement Autopilot et tag de groupe OK, PC sur le réseau, laisser installer apps et stratégies.`),
            L(`Controle: compliant in Intune, BitLocker actief, updates OK, Zscaler verbonden.`, `Contrôle : conforme dans Intune, BitLocker actif, mises à jour OK, Zscaler connecté.`),
            L(`Wijs het toestel toe in CMDB en park-bestand (gebruiker, datum, RITM, accessoires).`, `Attribue l'appareil dans la CMDB et le fichier parc (utilisateur, date, RITM, accessoires).`),
            L(`Dag 1: samen eerste aanmelding, Windows Hello/MFA instellen, OneDrive, Teams, printer testen.`, `Jour 1 : première connexion ensemble, configurer Windows Hello/MFA, OneDrive, Teams, tester l'imprimante.`),
            L(`Laat de uitgifte bevestigen (formulier of handtekening) en sluit de TASK met een duidelijke notitie.`, `Fais confirmer la remise (formulaire ou signature) et clôture la TASK avec une note claire.`),
          ],
          L(`De gebruiker werkt zelfstandig op dag 1 en CMDB = realiteit.`, `L'utilisateur travaille seul au jour 1 et CMDB = réalité.`),
          [L(`Account bestaat nog niet op dag 1 → begin het controleren 3 werkdagen vooraf.`, `Compte inexistant au jour 1 → commence à vérifier 3 jours ouvrés avant.`),
           L(`Een vroeger toestel wordt hergebruikt maar staat nog op de oude gebruiker → eerst opschonen.`, `Un ancien PC est réutilisé mais reste au nom de l'ancien utilisateur → nettoyer d'abord.`),
           L(`Externe gebruikers hebben soms een ander domein of andere licenties.`, `Les externes ont parfois un autre domaine ou d'autres licences.`)],
          L(`Account of licentie ontbreekt 48 u voor de start.`, `Compte ou licence manquant 48 h avant le début.`),
          L(`% klaar op dag 1 · doorlooptijd RITM`, `% prêts au jour 1 · délai RITM`),
          L(`Windows Client (Autopilot, Intune), Cloud (Entra ID)`, `Windows Client (Autopilot, Intune), Cloud (Entra ID)`)),

        S(`sop02`, L(`SOP-02 · Offboarding en materiaal terug`, `SOP-02 · Offboarding et restitution du matériel`),
          L(`Einde contract, stage of opdracht.`, `Fin de contrat, stage ou mission.`),
          L(`Manager (N+1), HR, onsite IT, gebruiker`, `Manager (N+1), RH, IT sur site, utilisateur`),
          L(`Offboarding-RITM door de manager, vertrekdatum, lijst van uitgegeven materiaal.`, `RITM d'offboarding par le manager, date de départ, liste du matériel remis.`),
          [
            L(`5 werkdagen vooraf: herinner de manager aan de aanvraag (vertraging is het grootste probleem).`, `5 jours ouvrés avant : rappelle au manager de faire la demande (le retard est le problème n°1).`),
            L(`Bereid het terugnameformulier vooraf voor, met alle uitgegeven items uit het park-bestand.`, `Prépare le formulaire de restitution à l'avance, avec tous les éléments remis du fichier parc.`),
            L(`Neem het materiaal terug, controleer elk item en beoordeel de staat. Laat tekenen.`, `Récupère le matériel, vérifie chaque élément et note l'état. Fais signer.`),
            L(`Zet de laptop in quarantaine (CMDB-status + datum). Gebruikersdata blijft bewaard tijdens de termijn.`, `Mets le PC en quarantaine (statut CMDB + date). Les données restent conservées pendant le délai.`),
            L(`Na de quarantainetermijn: wipe uitvoeren (zie SOP-04).`, `Après le délai de quarantaine : effectue le wipe (voir SOP-04).`),
            L(`Werk park-bestand en CMDB bij (status, datum, RITM) en sluit de TASK.`, `Mets à jour le fichier parc et la CMDB (statut, date, RITM) et clôture la TASK.`),
          ],
          L(`Alle items terug, getekend, toestel in quarantaine of gewiped, gegevens bijgewerkt.`, `Tout est rendu et signé, appareil en quarantaine ou effacé, données à jour.`),
          [L(`Manager vraagt laat aan → toestel staat al in quarantaine en verschijnt niet meer in de lijst van het formulier. Tijdelijk op "beschikbaar" zetten breekt de quarantaine-SLA. Stel een vaste regel voor (bv. aanvraag via HR-trigger).`, `Le manager demande tard → le PC est déjà en quarantaine et n'apparaît plus dans la liste du formulaire. Le remettre « disponible » casse la SLA de quarantaine. Propose une règle fixe (p. ex. déclencheur RH).`),
           L(`Formulier niet klaar als de gebruiker langskomt → altijd 1 dag vooraf printen.`, `Formulaire pas prêt quand l'utilisateur passe → toujours l'imprimer la veille.`)],
          L(`Materiaal ontbreekt of de gebruiker komt niet opdagen.`, `Matériel manquant ou l'utilisateur ne se présente pas.`),
          L(`% offboardings op tijd aangevraagd · % materiaal terug`, `% offboardings demandés à temps · % matériel récupéré`),
          L(`Windows Server (AD-accounts), Cloud (Entra ID)`, `Windows Server (comptes AD), Cloud (Entra ID)`)),

        S(`sop03`, L(`SOP-03 · Vervanging / PC refresh`, `SOP-03 · Remplacement / PC refresh`),
          L(`Defect toestel (INC) of laptop ouder dan de refresh-leeftijd.`, `Appareil défectueux (INC) ou PC ayant atteint l'âge de refresh.`),
          L(`Onsite IT, gebruiker`, `IT sur site, utilisateur`),
          L(`Nieuw toestel voorbereid (SOP-01 stap 2-4), afspraak met de gebruiker.`, `Nouveau PC préparé (SOP-01 étapes 2-4), rendez-vous avec l'utilisateur.`),
          [
            L(`Vraag de gebruiker om OneDrive te synchroniseren en lokale bestanden te controleren (Bureaublad, Downloads).`, `Demande à l'utilisateur de synchroniser OneDrive et de vérifier les fichiers locaux (Bureau, Téléchargements).`),
            L(`Plan een afspraak en noteer die in het ticket (geen afspraak = ticket blijft hangen).`, `Fixe un rendez-vous et note-le dans le ticket (pas de RDV = ticket bloqué).`),
            L(`Wissel: nieuw toestel aanmelden, apps, printer, Teams testen.`, `Échange : connexion sur le nouveau PC, test des apps, de l'imprimante, de Teams.`),
            L(`Oud toestel: staat beoordelen, quarantaine, CMDB bijwerken.`, `Ancien PC : évaluer l'état, quarantaine, mise à jour CMDB.`),
          ],
          L(`Gebruiker werkt op het nieuwe toestel, oud toestel geregistreerd.`, `L'utilisateur travaille sur le nouveau PC, l'ancien est enregistré.`),
          [L(`Bestanden alleen lokaal → verlies. Eerst checken.`, `Fichiers seulement en local → perte. Vérifier d'abord.`)],
          L(`Data niet te recupereren of BitLocker-sleutel onbekend.`, `Données irrécupérables ou clé BitLocker inconnue.`),
          L(`Aantal open refreshes · tijd per wissel`, `Refreshs ouverts · temps par échange`),
          L(`Windows Client, Hardware`, `Windows Client, Hardware`)),

        S(`sop04`, L(`SOP-04 · Wipe en uit dienst nemen`, `SOP-04 · Wipe et mise hors service`),
          L(`Quarantainetermijn voorbij, of toestel defect/verloren.`, `Délai de quarantaine écoulé, ou appareil défectueux/perdu.`),
          L(`Onsite IT, teamlead`, `IT sur site, chef d'équipe`),
          L(`Goedkeuring in het ticket, toestel fysiek gevonden.`, `Approbation dans le ticket, appareil retrouvé physiquement.`),
          [
            L(`Identificeer het toestel: computernaam, serienummer op het label, model. Vergelijk met ticket.`, `Identifie l'appareil : nom, numéro de série sur l'étiquette, modèle. Compare avec le ticket.`),
            L(`Controleer in drie bronnen: Intune/Entra, CMDB, park-bestand. Noteer verschillen.`, `Vérifie dans trois sources : Intune/Entra, CMDB, fichier parc. Note les écarts.`),
            L(`Verschil gevonden (bv. in Intune maar niet in CMDB, geen primaire gebruiker)? Stop en vraag bevestiging aan de verantwoordelijke, schriftelijk.`, `Écart trouvé (p. ex. dans Intune mais pas dans la CMDB, pas d'utilisateur principal) ? Arrête et demande confirmation écrite au responsable.`),
            L(`Voer de wipe uit volgens de goedgekeurde methode en controleer het resultaat.`, `Effectue le wipe selon la méthode validée et vérifie le résultat.`),
            L(`Verwijder of laat verwijderen uit Autopilot, Intune en Entra ID (volgens de interne procedure).`, `Supprime ou fais supprimer d'Autopilot, Intune et Entra ID (selon la procédure interne).`),
            L(`Werk bij: datum wipe, status, aanvraagnummers. Wijzig geen ander toestel.`, `Mets à jour : date du wipe, statut, numéros de demande. Ne modifie aucun autre appareil.`),
          ],
          L(`Toestel gewiped, verwijderd uit de cloud, alle bronnen kloppen.`, `Appareil effacé, retiré du cloud, toutes les sources concordent.`),
          [L(`Een toestel wissen dat nog gebruikt wordt = dataverlies en een P2-incident. Altijd 3 bronnen + bevestiging.`, `Effacer un appareil encore utilisé = perte de données et incident P2. Toujours 3 sources + confirmation.`),
           L(`Datum wipe = datum quarantaine + termijn. Een formule in Excel voorkomt fouten.`, `Date du wipe = date de quarantaine + délai. Une formule Excel évite les erreurs.`)],
          L(`Bronnen spreken elkaar tegen of het toestel is onvindbaar.`, `Les sources se contredisent ou l'appareil est introuvable.`),
          L(`% toestellen met kloppende CMDB · wipes binnen termijn`, `% appareils avec CMDB exacte · wipes dans les délais`),
          L(`Windows Client (Intune/Autopilot), CCST (data protection)`, `Windows Client (Intune/Autopilot), CCST (protection des données)`)),

        S(`sop05`, L(`SOP-05 · Account lifecycle (deactiveren/verwijderen)`, `SOP-05 · Cycle de vie des comptes (désactivation/suppression)`),
          L(`Vertrek, contract verlopen, account lang niet gebruikt.`, `Départ, contrat expiré, compte inutilisé depuis longtemps.`),
          L(`HR, IAM-team, manager`, `RH, équipe IAM, manager`),
          L(`Het interne beleid met termijnen (in dagen) voor deactiveren en verwijderen.`, `La politique interne avec les délais (en jours) de désactivation et suppression.`),
          [
            L(`Ken de regels: na hoeveel dagen gearchiveerd, verlopen of ongebruikt → deactiveren; na hoeveel → verwijderen.`, `Connais les règles : après combien de jours archivé, expiré ou inutilisé → désactivation ; après combien → suppression.`),
            L(`Informeer de manager vooraf, vooral voor tijdelijke profielen (studenten, consultants).`, `Informe le manager à l'avance, surtout pour les profils temporaires (étudiants, consultants).`),
            L(`Controleer of de gebruiker data of gedeelde mailboxen heeft die moeten overgedragen worden.`, `Vérifie si l'utilisateur a des données ou boîtes partagées à transférer.`),
            L(`Lab-oefening: zoek inactieve accounts met PowerShell en documenteer (zie Labs).`, `Exercice lab : trouve les comptes inactifs avec PowerShell et documente (voir Labs).`),
          ],
          L(`Geen actieve accounts zonder eigenaar; de manager is op de hoogte.`, `Aucun compte actif sans propriétaire ; le manager est informé.`),
          [L(`Tijdelijke profielen verliezen toegang tijdens een verlenging omdat niemand de manager verwittigde.`, `Des profils temporaires perdent leur accès pendant une prolongation car personne n'a prévenu le manager.`)],
          L(`Admin- of serviceaccounts: nooit zelf, altijd via het IAM-team.`, `Comptes admin ou de service : jamais soi-même, toujours via l'équipe IAM.`),
          L(`Aantal verweesde accounts · tijd tot deactivatie`, `Comptes orphelins · délai de désactivation`),
          L(`Windows Server (AD, PowerShell), CCST (least privilege)`, `Windows Server (AD, PowerShell), CCST (moindre privilège)`)),

        S(`sop06`, L(`SOP-06 · Aanmeldprobleem (Windows Hello / MFA / wachtwoord / badge)`, `SOP-06 · Problème d'authentification (Windows Hello / MFA / mot de passe / badge)`),
          L(`"Ik kan niet inloggen", pincode werkt niet, kaart onleesbaar.`, `« Je ne peux pas me connecter », PIN refusé, carte illisible.`),
          L(`Onsite IT, service desk, gebruiker`, `IT sur site, service desk, utilisateur`),
          L(`Identiteit van de gebruiker gecontroleerd (badge/ID).`, `Identité de l'utilisateur vérifiée (badge/ID).`),
          [
            L(`Bepaal waar het faalt: Windows-aanmelding, MFA in de browser, of één applicatie.`, `Identifie où ça échoue : ouverture de session Windows, MFA dans le navigateur, ou une seule application.`),
            L(`Is het toestel online en joined? <code>dsregcmd /status</code> → AzureAdJoined, PRT aanwezig.`, `L'appareil est-il en ligne et joint ? <code>dsregcmd /status</code> → AzureAdJoined, PRT présent.`),
            L(`Windows Hello-pin vergeten: "Ik ben mijn pincode vergeten" met MFA; anders pin resetten volgens procedure.`, `PIN Windows Hello oublié : « J'ai oublié mon code PIN » avec MFA ; sinon réinitialiser selon la procédure.`),
            L(`Account geblokkeerd/verlopen? Controleer in AD/Entra (lockout, wachtwoord vervallen).`, `Compte verrouillé/expiré ? Vérifie dans AD/Entra (verrouillage, mot de passe expiré).`),
            L(`Badge onleesbaar: kaart en lezer testen op een ander toestel → vervangen via aanvraag.`, `Badge illisible : tester carte et lecteur sur un autre poste → remplacer via demande.`),
          ],
          L(`Gebruiker meldt zich aan en de oorzaak staat in het ticket.`, `L'utilisateur se connecte et la cause est notée dans le ticket.`),
          [L(`Nooit een MFA-methode resetten zonder identiteitscontrole: dat is precies wat aanvallers vragen (social engineering).`, `Ne jamais réinitialiser une méthode MFA sans vérifier l'identité : c'est exactement ce que demandent les attaquants (ingénierie sociale).`)],
          L(`Meerdere gebruikers tegelijk → mogelijk globaal incident.`, `Plusieurs utilisateurs en même temps → incident global possible.`),
          L(`Aantal aanmeldincidenten · % opgelost bij eerste contact`, `Incidents d'authentification · % résolus au premier contact`),
          L(`Cloud (Entra ID), CCST (IAM, MFA), Windows Client`, `Cloud (Entra ID), CCST (IAM, MFA), Windows Client`)),

        S(`sop07`, L(`SOP-07 · BitLocker-pin of herstelsleutel`, `SOP-07 · PIN ou clé de récupération BitLocker`),
          L(`Scherm vraagt herstelsleutel, of gebruiker wil pin wijzigen.`, `L'écran demande la clé de récupération, ou l'utilisateur veut changer son PIN.`),
          L(`Onsite IT, gebruiker`, `IT sur site, utilisateur`),
          L(`Identiteit gecontroleerd, toegang tot herstelsleutels (Intune/Entra).`, `Identité vérifiée, accès aux clés de récupération (Intune/Entra).`),
          [
            L(`Lees de Key ID (eerste 8 tekens) op het scherm en zoek de sleutel bij het juiste toestel.`, `Lis le Key ID (8 premiers caractères) à l'écran et cherche la clé du bon appareil.`),
            L(`Na het opstarten: <code>manage-bde -status</code> en <code>manage-bde -protectors -get C:</code>.`, `Après démarrage : <code>manage-bde -status</code> et <code>manage-bde -protectors -get C:</code>.`),
            L(`Lus (vraagt steeds opnieuw)? Vaak na BIOS/firmware-update of docking: BIOS-update afronden, TPM controleren, protectors opnieuw activeren.`, `Boucle (redemande sans cesse) ? Souvent après mise à jour BIOS/firmware ou dock : terminer la MAJ BIOS, vérifier le TPM, réactiver les protecteurs.`),
            L(`Na gebruik van een herstelsleutel: laat de sleutel roteren volgens beleid.`, `Après utilisation d'une clé : la faire renouveler selon la politique.`),
          ],
          L(`Toestel start normaal, sleutel geroteerd, notitie in ticket.`, `L'appareil démarre normalement, clé renouvelée, note dans le ticket.`),
          [L(`Herstelsleutel voorlezen aan iemand die je niet kent via telefoon → nooit.`, `Lire une clé de récupération par téléphone à un inconnu → jamais.`)],
          L(`Geen sleutel gevonden: data mogelijk verloren, teamlead verwittigen.`, `Aucune clé trouvée : données possiblement perdues, prévenir le chef d'équipe.`),
          L(`Aantal BitLocker-incidenten na updates`, `Incidents BitLocker après mises à jour`),
          L(`Windows Client, CCST (encryptie)`, `Windows Client, CCST (chiffrement)`)),

        S(`sop08`, L(`SOP-08 · VPN / Zscaler verbinding`, `SOP-08 · Connexion VPN / Zscaler`),
          L(`Geen toegang tot interne apps, foutmelding in Zscaler.`, `Pas d'accès aux applis internes, message d'erreur Zscaler.`),
          L(`Onsite IT, service desk`, `IT sur site, service desk`),
          L(`Werkt internet zonder Zscaler?`, `Internet fonctionne-t-il sans Zscaler ?`),
          [
            L(`Lees de exacte foutmelding (bv. "domein niet beschikbaar") en noteer die.`, `Lis le message exact (p. ex. « domaine non disponible ») et note-le.`),
            L(`Basis: datum/tijd correct, netwerk OK (<code>ipconfig /all</code>, <code>ping</code>, <code>nslookup</code>).`, `Bases : date/heure correctes, réseau OK (<code>ipconfig /all</code>, <code>ping</code>, <code>nslookup</code>).`),
            L(`Zscaler: afmelden en opnieuw aanmelden, service herstarten, juiste gebruiker/domein.`, `Zscaler : se déconnecter et reconnecter, redémarrer le service, bon utilisateur/domaine.`),
            L(`Hotel- of publieke wifi? Captive portal eerst openen.`, `Wi-Fi d'hôtel ou public ? Ouvrir d'abord le portail captif.`),
            L(`Logs verzamelen en doorsturen als het blijft.`, `Collecter les logs et transférer si ça persiste.`),
          ],
          L(`Interne apps bereikbaar.`, `Applications internes accessibles.`),
          [L(`Veel gebruikers met dezelfde fout = probleem aan de serverkant, niet lokaal blijven zoeken.`, `Beaucoup d'utilisateurs avec la même erreur = problème côté serveur, ne pas chercher en local.`)],
          L(`Meer dan 3 gebruikers of dezelfde site.`, `Plus de 3 utilisateurs ou même site.`),
          L(`Incidenten per week · tijd tot oplossing`, `Incidents par semaine · délai de résolution`),
          L(`Network Essentials (DNS, TCP/IP), Firewall (proxy, ZTNA)`, `Network Essentials (DNS, TCP/IP), Firewall (proxy, ZTNA)`)),

        S(`sop09`, L(`SOP-09 · Printen (netwerkprinter / follow-me)`, `SOP-09 · Impression (imprimante réseau / follow-me)`),
          L(`"Mijn printopdracht komt niet aan", toner/papier, printer offline. Een van de grootste incidentcategorieën.`, `« Mon impression n'arrive pas », toner/papier, imprimante hors ligne. Une des plus grosses catégories d'incidents.`),
          L(`Onsite IT, printerleverancier`, `IT sur site, prestataire d'impression`),
          L(`Printernaam/locatie, één gebruiker of iedereen?`, `Nom/emplacement de l'imprimante, un utilisateur ou tous ?`),
          [
            L(`Iedereen of één gebruiker? Iedereen → printer/netwerk; één → toestel/account.`, `Tous ou un seul ? Tous → imprimante/réseau ; un seul → poste/compte.`),
            L(`Printer: display-fout, papier, toner, netwerkkabel, IP pingen.`, `Imprimante : erreur à l'écran, papier, toner, câble réseau, ping de l'IP.`),
            L(`Follow-me: badge gekoppeld? opdracht zichtbaar in de wachtrij?`, `Follow-me : badge associé ? travail visible dans la file ?`),
            L(`Toestel: printerdriver/queue, <code>Get-Printer</code>, spooler herstarten.`, `Poste : pilote/file, <code>Get-Printer</code>, redémarrer le spooler.`),
            L(`Consumables of hardware → ticket naar leverancier met foto van de foutcode.`, `Consommables ou matériel → ticket au prestataire avec photo du code d'erreur.`),
          ],
          L(`Testpagina komt uit, gebruiker bevestigt.`, `Page de test imprimée, l'utilisateur confirme.`),
          [L(`Automatische printer-alerts sluiten zonder actie vervuilt het dashboard; bundel ze per printer.`, `Fermer les alertes automatiques sans action pollue le tableau de bord ; les regrouper par imprimante.`)],
          L(`Hardwarefout of meerdere printers op dezelfde verdieping.`, `Panne matérielle ou plusieurs imprimantes au même étage.`),
          L(`Printerincidenten per site · herhaalde alerts`, `Incidents d'impression par site · alertes répétées`),
          L(`Network Essentials (IP, DHCP), Windows Server (print server)`, `Network Essentials (IP, DHCP), Windows Server (serveur d'impression)`)),

        S(`sop10`, L(`SOP-10 · Hardware: scherm, dock, laptop, RMA`, `SOP-10 · Matériel : écran, dock, PC, RMA`),
          L(`Scherm zwart/flikkert, dock herkent niets, laptop defect.`, `Écran noir/scintille, dock non reconnu, PC en panne.`),
          L(`Onsite IT, fabrikant (garantie)`, `IT sur site, fabricant (garantie)`),
          L(`Serienummer, garantiestatus.`, `Numéro de série, statut de garantie.`),
          [
            L(`Isoleer: andere kabel, andere poort, ander scherm, zonder dock.`, `Isoler : autre câble, autre port, autre écran, sans dock.`),
            L(`Drivers en firmware (dock, grafisch, BIOS) bijwerken met de tool van de fabrikant.`, `Mettre à jour pilotes et firmware (dock, graphique, BIOS) avec l'outil du fabricant.`),
            L(`Fabrikantdiagnose uitvoeren en code noteren.`, `Lancer le diagnostic constructeur et noter le code.`),
            L(`Onder garantie → RMA openen; anders vervanging via aanvraag. Leenlaptop indien nodig.`, `Sous garantie → ouvrir un RMA ; sinon remplacement via demande. PC de prêt si besoin.`),
          ],
          L(`Werkplek functioneert, RMA of vervanging geregistreerd.`, `Poste fonctionnel, RMA ou remplacement enregistré.`),
          [L(`Dock-problemen zijn vaak firmware, niet de hardware.`, `Les problèmes de dock sont souvent du firmware, pas du matériel.`)],
          L(`Herhaalde defecten op hetzelfde model → probleembeheer.`, `Pannes répétées sur le même modèle → gestion des problèmes.`),
          L(`RMA-doorlooptijd · defecten per model`, `Délai RMA · pannes par modèle`),
          L(`Hardware, Windows Client`, `Hardware, Windows Client`)),

        S(`sop11`, L(`SOP-11 · Ticketkwaliteit: afspraak, pending, claim, escalatie`, `SOP-11 · Qualité des tickets : RDV, pending, claim, escalade`),
          L(`Elk ticket dat je behandelt.`, `Chaque ticket que tu traites.`),
          L(`Onsite IT, service desk, manager`, `IT sur site, service desk, manager`),
          L(`Toegang tot het ticketsysteem.`, `Accès à l'outil de tickets.`),
          [
            L(`Contacteer de gebruiker binnen 1 werkdag en plan een afspraak; noteer de datum in het ticket.`, `Contacte l'utilisateur sous 1 jour ouvré et fixe un RDV ; note la date dans le ticket.`),
            L(`"Pending user" alleen met een duidelijke vraag en een opvolgdatum (bv. 3 pogingen in 5 dagen).`, `« Pending user » seulement avec une question claire et une date de suivi (p. ex. 3 essais en 5 jours).`),
            L(`Schrijf werknotities zo dat een collega kan verdergaan: wat gecontroleerd, resultaat, volgende stap.`, `Écris les notes pour qu'un collègue puisse reprendre : ce qui a été vérifié, résultat, prochaine étape.`),
            L(`Ken het verschil: een claim (door iedereen, als de behandeling tekortschiet) en een escalatie (alleen IT, bij urgentie of grote impact, met reden).`, `Connais la différence : une claim (par tous, si le traitement est insuffisant) et une escalade (IT uniquement, en cas d'urgence ou d'impact, avec justification).`),
            L(`Sluit pas na bevestiging van de gebruiker, met een oplossing in gewone taal.`, `Clôture seulement après confirmation, avec une solution en langage simple.`),
          ],
          L(`Elk open ticket heeft een eigenaar, afspraak of volgende stap.`, `Chaque ticket ouvert a un responsable, un RDV ou une prochaine étape.`),
          [L(`Een groot deel van de open onsite-taken heeft geen afspraak en de gebruiker werd niet gecontacteerd. Dit meten en verbeteren is je sterkste verkoopargument.`, `Une grande partie des tâches sur site ouvertes n'a pas de RDV et l'utilisateur n'a pas été contacté. Mesurer et améliorer cela est ton meilleur argument.`)],
          L(`Ticket > 15 dagen zonder afspraak.`, `Ticket > 15 jours sans RDV.`),
          L(`% tickets met afspraak · tickets > 15 dagen · heropend (%)`, `% tickets avec RDV · tickets > 15 jours · réouverts (%)`),
          L(`Sociale vaardigheden, ITIL`, `Compétences sociales, ITIL`)),

        S(`sop12`, L(`SOP-12 · Phishing of verdachte activiteit melden`, `SOP-12 · Signaler un phishing ou une activité suspecte`),
          L(`Gebruiker klikte op een link, vreemde MFA-prompts, onbekend toestel.`, `L'utilisateur a cliqué sur un lien, demandes MFA étranges, appareil inconnu.`),
          L(`Gebruiker, onsite IT, SOC/CSIRT`, `Utilisateur, IT sur site, SOC/CSIRT`),
          L(`Kalm blijven, niets wissen.`, `Rester calme, ne rien supprimer.`),
          [
            L(`Laat de gebruiker de mail melden met de knop in Outlook; niet doorsturen naar collega's.`, `Faire signaler le mail avec le bouton dans Outlook ; ne pas le transférer.`),
            L(`Wachtwoord ingegeven of bestand geopend? → toestel van het netwerk halen (wifi uit), niet uitzetten.`, `Mot de passe saisi ou fichier ouvert ? → déconnecter du réseau (Wi-Fi off), ne pas éteindre.`),
            L(`Noteer: tijdstip, afzender, link, wat de gebruiker deed.`, `Note : heure, expéditeur, lien, ce que l'utilisateur a fait.`),
            L(`Meld onmiddellijk aan het SOC/security-team volgens procedure; wachtwoord laten resetten.`, `Signale immédiatement au SOC/équipe sécurité selon la procédure ; faire changer le mot de passe.`),
          ],
          L(`SOC verwittigd binnen 15 minuten, bewijs bewaard.`, `SOC prévenu en 15 minutes, preuves conservées.`),
          [L(`De gebruiker schaamt zich en wacht. Bedank hem voor het melden: snel melden is wat telt.`, `L'utilisateur a honte et attend. Remercie-le de signaler : signaler vite est ce qui compte.`)],
          L(`Altijd: security-incidenten los je niet alleen op.`, `Toujours : on ne traite pas seul un incident de sécurité.`),
          L(`Tijd tussen klik en melding`, `Délai entre clic et signalement`),
          L(`CCST Cybersecurity, Ethical Hacking`, `CCST Cybersecurity, Ethical Hacking`)),

        S(`sop13`, L(`SOP-13 · Leenlaptop en extra materiaal`, `SOP-13 · PC de prêt et matériel supplémentaire`),
          L(`Defect toestel, tijdelijke nood, aanvraag extra hardware.`, `PC en panne, besoin temporaire, demande de matériel supplémentaire.`),
          L(`Onsite IT, gebruiker`, `IT sur site, utilisateur`),
          L(`Goedgekeurde aanvraag, stock leenlaptops.`, `Demande approuvée, stock de PC de prêt.`),
          [
            L(`Uitgifte registreren met einddatum.`, `Enregistrer la remise avec date de fin.`),
            L(`Leenlaptop met standaardimage, geen persoonlijke data lokaal.`, `PC de prêt avec image standard, pas de données personnelles en local.`),
            L(`Herinnering 2 dagen voor de einddatum; terugname + reset.`, `Rappel 2 jours avant la fin ; récupération + réinitialisation.`),
          ],
          L(`Leenlaptop terug en klaar voor de volgende.`, `PC de prêt rendu et prêt pour le suivant.`),
          [L(`Leenlaptops die nooit terugkomen → stock leeg.`, `PC de prêt jamais rendus → stock vide.`)],
          L(`Na einddatum niet terug.`, `Non rendu après la date de fin.`),
          L(`Leenlaptops in omloop · te laat terug`, `PC de prêt en circulation · retours en retard`),
          L(`Windows Client`, `Windows Client`)),
      ] },
    ],
  };

  /* ---------- simulator ---------- */
  const simulator = {
    id: `simulator`, icon: `🕹️`, title: L(`Incident-simulator`, `Simulateur d'incidents`),
    blocks: [
      { type: `prose`, text: L(`<p>Echte situaties, jij beslist. Elke keuze geeft punten en uitleg. Speel tot je 100% haalt, en daarna in het Frans of Nederlands hardop.</p>`,
        `<p>De vraies situations, tu décides. Chaque choix donne des points et une explication. Joue jusqu'à 100 %, puis à voix haute en français ou néerlandais.</p>`) },
      { type: `sim`, items: [
        { id: `simWipe`, title: L(`Wipe gepland, maar het toestel staat niet in de CMDB`, `Wipe prévu, mais l'appareil n'est pas dans la CMDB`), max: 30, nodes: {
          start: { text: L(`Je moet vandaag een laptop wipen. In Intune: "niet compliant", geen primaire gebruiker, laatste check-in een maand geleden. Niet in de CMDB, niet in het park-bestand.`, `Tu dois effacer un PC aujourd'hui. Dans Intune : « non conforme », pas d'utilisateur principal, dernier check-in il y a un mois. Absent de la CMDB et du fichier parc.`),
            options: [
              { label: L(`Meteen wipen, het staat op de lijst.`, `Effacer tout de suite, il est sur la liste.`), next: `bad`, pts: 0, fb: L(`Risico: verkeerd toestel of data die nog nodig is. Eerst verifiëren.`, `Risque : mauvais appareil ou données encore utiles. Vérifier d'abord.`) },
              { label: L(`Serienummer op het label vergelijken en schriftelijk bevestiging vragen aan de verantwoordelijke.`, `Comparer le numéro de série sur l'étiquette et demander une confirmation écrite au responsable.`), next: `confirm`, pts: 15, fb: L(`Juist: 3 bronnen + bevestiging.`, `Correct : 3 sources + confirmation.`) },
              { label: L(`Het toestel zelf uit Entra en Intune verwijderen.`, `Supprimer moi-même l'appareil d'Entra et Intune.`), next: `bad`, pts: 0, fb: L(`Niet zonder procedure: dan verlies je het spoor en de herstelsleutel.`, `Pas sans procédure : tu perds la trace et la clé de récupération.`) },
            ] },
          confirm: { text: L(`De verantwoordelijke antwoordt: "Doe alleen de fysieke wipe, ik pas CMDB en Intune aan." Wat nu?`, `Le responsable répond : « Fais seulement le wipe physique, je mets à jour la CMDB et Intune. » Et maintenant ?`),
            options: [
              { label: L(`Wipen, resultaat controleren, wipe-datum en status noteren, niets anders wijzigen.`, `Effacer, vérifier le résultat, noter date et statut, ne rien modifier d'autre.`), next: `end`, pts: 15, fb: L(`Perfect: duidelijke scope en spoor.`, `Parfait : périmètre clair et traçabilité.`) },
              { label: L(`Wipen en ook andere oude toestellen opruimen nu je toch bezig bent.`, `Effacer et nettoyer aussi d'autres vieux appareils tant qu'on y est.`), next: `end`, pts: 5, fb: L(`Goed bedoeld, maar buiten scope = risico. Eén ticket, één toestel.`, `Bonne intention, mais hors périmètre = risque. Un ticket, un appareil.`) },
            ] },
          bad: { end: true, text: L(`Stop. Lees SOP-04 en probeer opnieuw.`, `Stop. Lis la SOP-04 et réessaie.`) },
          end: { end: true, text: L(`Klaar. Zinnetje voor je collega: "Bien reçu, je fais le wipe après validation et je te confirme dès que c'est fait."`, `Terminé. Phrase pour ton collègue : « Bien reçu, je fais le wipe après validation et je te confirme dès que c'est fait. »`) },
        } },
        { id: `simBitlocker`, title: L(`BitLocker vraagt steeds de herstelsleutel`, `BitLocker redemande sans cesse la clé`), max: 30, nodes: {
          start: { text: L(`Een gebruiker belt: elke keer bij opstarten vraagt de laptop de herstelsleutel. Gisteren was er een BIOS-update.`, `Un utilisateur appelle : à chaque démarrage le PC demande la clé de récupération. Hier il y a eu une mise à jour BIOS.`),
            options: [
              { label: L(`Sleutel voorlezen via telefoon zonder te vragen wie het is.`, `Lire la clé par téléphone sans vérifier l'identité.`), next: `bad`, pts: 0, fb: L(`Nooit zonder identiteitscontrole.`, `Jamais sans vérification d'identité.`) },
              { label: L(`Identiteit controleren, Key ID vergelijken, sleutel geven, daarna oorzaak oplossen.`, `Vérifier l'identité, comparer le Key ID, donner la clé, puis traiter la cause.`), next: `cause`, pts: 15, fb: L(`Juist.`, `Correct.`) },
            ] },
          cause: { text: L(`Het toestel start. Wat doe je om de lus te stoppen?`, `L'appareil démarre. Que fais-tu pour stopper la boucle ?`),
            options: [
              { label: L(`<code>manage-bde -status</code>, BIOS-update afronden, TPM controleren, protectors opnieuw activeren, sleutel laten roteren.`, `<code>manage-bde -status</code>, finir la MAJ BIOS, vérifier le TPM, réactiver les protecteurs, renouveler la clé.`), next: `end`, pts: 15, fb: L(`Precies de oorzaak aangepakt.`, `Cause traitée précisément.`) },
              { label: L(`BitLocker uitzetten, dan is het probleem weg.`, `Désactiver BitLocker, le problème disparaît.`), next: `end`, pts: 0, fb: L(`Lost het op maar maakt het toestel onveilig en niet compliant.`, `Ça règle le symptôme mais rend l'appareil non sécurisé et non conforme.`) },
            ] },
          bad: { end: true, text: L(`Herlees SOP-07.`, `Relis la SOP-07.`) },
          end: { end: true, text: L(`Klaar. Noteer oorzaak en oplossing in het ticket.`, `Terminé. Note cause et solution dans le ticket.`) },
        } },
        { id: `simOff`, title: L(`Offboarding: de manager vraagt te laat aan`, `Offboarding : le manager demande trop tard`), max: 30, nodes: {
          start: { text: L(`Een consultant vertrekt morgen. Geen offboarding-aanvraag. De laptop staat al in quarantaine en verschijnt niet in het formulier van de manager.`, `Un consultant part demain. Pas de demande d'offboarding. Le PC est déjà en quarantaine et n'apparaît pas dans le formulaire du manager.`),
            options: [
              { label: L(`De status tijdelijk op "beschikbaar" zetten zodat de manager kan aanvragen.`, `Remettre temporairement le statut « disponible » pour que le manager puisse demander.`), next: `mid`, pts: 5, fb: L(`Werkt, maar breekt de quarantaine-SLA. Documenteer het en meld het probleem.`, `Ça marche mais casse la SLA de quarantaine. Documente et signale le problème.`) },
              { label: L(`Materiaal toch terugnemen met formulier, ticket aanmaken met notitie, en het procesprobleem melden aan de teamlead met een voorstel.`, `Récupérer quand même le matériel avec formulaire, créer un ticket avec note, et signaler le problème de processus au chef d'équipe avec une proposition.`), next: `mid`, pts: 15, fb: L(`Dit is het gedrag van iemand die promotie krijgt: oplossen én verbeteren.`, `C'est le comportement de quelqu'un qui est promu : résoudre et améliorer.`) },
            ] },
          mid: { text: L(`Welk voorstel geef je aan je teamlead?`, `Quelle proposition fais-tu à ton chef d'équipe ?`),
            options: [
              { label: L(`Automatische herinnering aan de manager 5 werkdagen voor de einddatum (HR-trigger), formulier vooraf printen.`, `Rappel automatique au manager 5 jours ouvrés avant la fin (déclencheur RH), formulaire imprimé à l'avance.`), next: `end`, pts: 15, fb: L(`Concreet en meetbaar. Zet het in je business case.`, `Concret et mesurable. Mets-le dans ton business case.`) },
              { label: L(`Managers een boze mail sturen.`, `Envoyer un mail fâché aux managers.`), next: `end`, pts: 0, fb: L(`Relatie kapot, proces niet verbeterd.`, `Relation abîmée, processus inchangé.`) },
            ] },
          end: { end: true, text: L(`Klaar. Dit voorbeeld is goud voor een STAR-verhaal in je sollicitatie.`, `Terminé. Cet exemple est de l'or pour une histoire STAR en entretien.`) },
        } },
        { id: `simPhish`, title: L(`"Ik heb op een link geklikt…"`, `« J'ai cliqué sur un lien… »`), max: 30, nodes: {
          start: { text: L(`Een gebruiker klikte op een link in een mail "factuur" en gaf zijn wachtwoord in.`, `Un utilisateur a cliqué sur un lien dans un mail « facture » et a saisi son mot de passe.`),
            options: [
              { label: L(`Wifi uit, tijdstip en details noteren, onmiddellijk SOC verwittigen, wachtwoord laten resetten.`, `Wi-Fi coupé, noter l'heure et les détails, prévenir immédiatement le SOC, faire changer le mot de passe.`), next: `end`, pts: 30, fb: L(`Snel, correct, bewijs bewaard.`, `Rapide, correct, preuves conservées.`) },
              { label: L(`De mail verwijderen en zeggen dat het wel meevalt.`, `Supprimer le mail et dire que ce n'est pas grave.`), next: `end`, pts: 0, fb: L(`Bewijs weg, aanvaller heeft het wachtwoord.`, `Preuve perdue, l'attaquant a le mot de passe.`) },
              { label: L(`Eerst zelf een antivirusscan doen en morgen melden.`, `Faire d'abord un scan antivirus et signaler demain.`), next: `end`, pts: 10, fb: L(`Scan helpt niet tegen een gestolen wachtwoord. Melden gaat voor.`, `Un scan ne sert à rien contre un mot de passe volé. Signaler d'abord.`) },
            ] },
          end: { end: true, text: L(`Klaar. Lees SOP-12.`, `Terminé. Lis la SOP-12.`) },
        } },
      ] },
    ],
  };

  /* ---------- labs ---------- */
  const lab = (id, module, hours, title, goal, steps, proof, validate) => ({ id, module, hours, title, goal, steps, proof, validate });
  const labs = {
    id: `labs`, icon: `🧪`, title: L(`Labs: bouwen in plaats van lezen`, `Labs : construire au lieu de lire`),
    blocks: [
      { type: `callout`, kind: `info`, text: L(
        `Gratis thuislab: VirtualBox of Hyper-V, Windows Server/Windows 11 evaluatie-ISO's, Cisco Packet Tracer (Networking Academy), pfSense/OPNsense, Azure gratis account. Elk lab = één bewijs in je GitHub-portfolio.`,
        `Lab maison gratuit : VirtualBox ou Hyper-V, ISO d'évaluation Windows Server/Windows 11, Cisco Packet Tracer (Networking Academy), pfSense/OPNsense, compte Azure gratuit. Chaque lab = une preuve dans ton portfolio GitHub.`) },
      { type: `labs`, items: [
        lab(`lab1`, `Windows Server (161u)`, `8u`, L(`Mini-bedrijf: AD, DNS, DHCP, GPO`, `Mini-entreprise : AD, DNS, DHCP, GPO`),
          L(`Bouw het domein dat je op het werk gebruikt, in het klein.`, `Construis en petit le domaine que tu utilises au travail.`),
          [L(`Server 2022 VM, domein <code>lab.local</code>, DNS + DHCP.`, `VM Server 2022, domaine <code>lab.local</code>, DNS + DHCP.`),
           L(`OU's: Gebruikers/Extern/Studenten/Computers. 10 testgebruikers via CSV en <code>New-ADUser</code>.`, `OU : Utilisateurs/Externes/Étudiants/Ordinateurs. 10 utilisateurs test via CSV et <code>New-ADUser</code>.`),
           L(`GPO: wachtwoordbeleid, schermvergrendeling, USB blokkeren.`, `GPO : politique de mot de passe, verrouillage d'écran, blocage USB.`),
           L(`Windows 11-client in het domein, GPO controleren met <code>gpresult /r</code>.`, `Client Windows 11 dans le domaine, vérifier les GPO avec <code>gpresult /r</code>.`)],
          L(`Screenshot van OU-structuur + je CSV-script op GitHub.`, `Capture de la structure OU + ton script CSV sur GitHub.`),
          L(`je het domein in 1 uur opnieuw kan bouwen zonder handleiding.`, `tu reconstruis le domaine en 1 h sans tutoriel.`)),
        lab(`lab2`, `Windows Server (161u)`, `4u`, L(`Offboarding automatiseren met PowerShell`, `Automatiser l'offboarding avec PowerShell`),
          L(`Je eerste script dat echt tijd bespaart.`, `Ton premier script qui fait vraiment gagner du temps.`),
          [L(`Inactieve accounts zoeken: <code>Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly</code>.`, `Trouver les comptes inactifs : <code>Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly</code>.`),
           L(`Script: account uitschakelen, naar OU "Disabled" verplaatsen, groepen verwijderen, beschrijving met datum.`, `Script : désactiver, déplacer vers l'OU « Disabled », retirer les groupes, description avec date.`),
           L(`Eerst met <code>-WhatIf</code>, daarna echt. Log naar CSV.`, `D'abord avec <code>-WhatIf</code>, puis en réel. Journal en CSV.`)],
          L(`Script + README (NL/FR) op GitHub.`, `Script + README (NL/FR) sur GitHub.`),
          L(`je kan uitleggen waarom <code>-WhatIf</code> en logging belangrijk zijn.`, `tu sais expliquer pourquoi <code>-WhatIf</code> et la journalisation sont importants.`)),
        lab(`lab3`, `Windows Client (42u)`, `5u`, L(`Toestel-diagnose zoals op het werk`, `Diagnostic d'appareil comme au travail`),
          L(`De commando's die je bij elk incident gebruikt.`, `Les commandes utilisées à chaque incident.`),
          [L(`<code>dsregcmd /status</code>, <code>manage-bde -status</code>, <code>gpresult /h rapport.html</code>, <code>winver</code>.`, `<code>dsregcmd /status</code>, <code>manage-bde -status</code>, <code>gpresult /h rapport.html</code>, <code>winver</code>.`),
           L(`BitLocker aanzetten op een VM met vTPM, herstelsleutel opslaan, herstel simuleren.`, `Activer BitLocker sur une VM avec vTPM, sauvegarder la clé, simuler une récupération.`),
           L(`Event Viewer: zoek de aanmeldfouten (4625) en BitLocker-events.`, `Observateur d'événements : trouve les échecs de connexion (4625) et les événements BitLocker.`)],
          L(`Een "diagnose-cheatsheet" PDF in NL en FR.`, `Une « fiche diagnostic » PDF en NL et FR.`),
          L(`je elke uitvoer van <code>dsregcmd</code> kan lezen.`, `tu lis chaque sortie de <code>dsregcmd</code>.`)),
        lab(`lab4`, `Network Essentials (70u)`, `6u`, L(`Bedrijfsnetwerk in Packet Tracer`, `Réseau d'entreprise dans Packet Tracer`),
          L(`Begrijpen waarom een printer of VPN niet bereikbaar is.`, `Comprendre pourquoi une imprimante ou un VPN est injoignable.`),
          [L(`3 VLAN's (users, printers, servers), router-on-a-stick, DHCP per VLAN.`, `3 VLAN (users, imprimantes, serveurs), router-on-a-stick, DHCP par VLAN.`),
           L(`ACL: users mogen printen, niet op de servers beheren.`, `ACL : les users impriment, mais n'administrent pas les serveurs.`),
           L(`Fouten inbouwen (verkeerde gateway, VLAN) en oplossen met ping/tracert.`, `Introduire des pannes (mauvaise passerelle, VLAN) et les résoudre avec ping/tracert.`)],
          L(`.pkt-bestand + schema op GitHub.`, `Fichier .pkt + schéma sur GitHub.`),
          L(`je de 7 OSI-lagen koppelt aan een echt ticket.`, `tu relies les 7 couches OSI à un vrai ticket.`)),
        lab(`lab5`, `Firewall (17,5u)`, `5u`, L(`pfSense/OPNsense: regels en VPN`, `pfSense/OPNsense : règles et VPN`),
          L(`Zien wat een firewall en een VPN echt doen.`, `Voir ce que font vraiment un pare-feu et un VPN.`),
          [L(`Firewall-VM tussen LAN en WAN, standaard deny, regels voor HTTP/HTTPS/DNS.`, `VM pare-feu entre LAN et WAN, deny par défaut, règles HTTP/HTTPS/DNS.`),
           L(`WireGuard of OpenVPN voor thuiswerk; test van buiten.`, `WireGuard ou OpenVPN pour le télétravail ; test depuis l'extérieur.`),
           L(`Logs lezen: welke regel blokkeerde wat? Vergelijk met Zscaler (proxy/ZTNA).`, `Lire les logs : quelle règle a bloqué quoi ? Compare avec Zscaler (proxy/ZTNA).`)],
          L(`Regelset-export + uitleg "VPN vs ZTNA" in NL/FR.`, `Export des règles + explication « VPN vs ZTNA » en NL/FR.`),
          L(`je een blokkering in de logs vindt binnen 5 minuten.`, `tu trouves un blocage dans les logs en 5 minutes.`)),
        lab(`lab6`, `Cloud (10,5u)`, `4u`, L(`Entra ID en Azure basis`, `Bases Entra ID et Azure`),
          L(`De cloudkant van onboarding en MFA.`, `Le côté cloud de l'onboarding et de la MFA.`),
          [L(`Gratis Azure-account: gebruikers en groepen aanmaken, rollen toekennen.`, `Compte Azure gratuit : créer utilisateurs et groupes, attribuer des rôles.`),
           L(`MFA en (als je licentie het toelaat) een voorwaardelijke-toegangsregel in rapportmodus.`, `MFA et (si la licence le permet) une règle d'accès conditionnel en mode rapport.`),
           L(`Aanmeldlogs lezen: mislukte aanmeldingen en hun oorzaak.`, `Lire les journaux de connexion : échecs et causes.`)],
          L(`Screenshots + uitleg "hoe MFA een aanval stopt".`, `Captures + explication « comment la MFA stoppe une attaque ».`),
          L(`je het verschil AD vs Entra ID uitlegt in 2 minuten, in het Frans.`, `tu expliques AD vs Entra ID en 2 minutes, en néerlandais.`)),
        lab(`lab7`, `CCST Cybersecurity (119u)`, `6u`, L(`Phishing-analyse en incidentrapport`, `Analyse de phishing et rapport d'incident`),
          L(`Je eerste SOC-achtige deliverable.`, `Ton premier livrable de type SOC.`),
          [L(`Analyseer een voorbeeld-phishingmail (headers, links, SPF/DKIM/DMARC) zonder te klikken.`, `Analyse un exemple de mail de phishing (en-têtes, liens, SPF/DKIM/DMARC) sans cliquer.`),
           L(`Wireshark: vang DNS- en HTTP-verkeer van je lab en herken verdachte patronen.`, `Wireshark : capture le trafic DNS et HTTP de ton lab et repère les motifs suspects.`),
           L(`Schrijf een incidentrapport: tijdlijn, impact, acties, lessen (1 pagina).`, `Rédige un rapport d'incident : chronologie, impact, actions, leçons (1 page).`)],
          L(`Rapport (NL/FR/EN) op GitHub.`, `Rapport (NL/FR/EN) sur GitHub.`),
          L(`je een phishingmail in 3 minuten correct beoordeelt.`, `tu évalues correctement un phishing en 3 minutes.`)),
      ] },
    ],
  };

  /* ---------- skill check ---------- */
  const Q = (mod, q, opts, a, why) => ({ mod, q, opts, a, why });
  const check = {
    id: `check`, icon: `✅`, title: L(`Skill-check (meet je niveau)`, `Test de compétences (mesure ton niveau)`),
    blocks: [
      { type: `quiz`, key: `q1`, items: [
        Q(`Windows Client`, L(`Welk commando toont of een toestel Entra-joined is?`, `Quelle commande montre si un appareil est joint à Entra ?`), [`ipconfig /all`, `dsregcmd /status`, `gpupdate /force`, `sfc /scannow`], 1, L(`dsregcmd /status toont AzureAdJoined en PRT.`, `dsregcmd /status affiche AzureAdJoined et le PRT.`)),
        Q(`Windows Client`, L(`BitLocker vraagt na een BIOS-update de herstelsleutel. Beste eerste stap na identiteitscontrole?`, `BitLocker demande la clé après une MAJ BIOS. Meilleure première étape après vérification d'identité ?`), [L(`BitLocker uitzetten`, `Désactiver BitLocker`), L(`Key ID vergelijken en de juiste sleutel geven`, `Comparer le Key ID et donner la bonne clé`), L(`Windows herinstalleren`, `Réinstaller Windows`)], 1, L(`Key ID = juiste sleutel voor het juiste toestel.`, `Key ID = bonne clé pour le bon appareil.`)),
        Q(`Windows Server`, L(`Wat doet een GPO?`, `Que fait une GPO ?`), [L(`Instellingen centraal toepassen op gebruikers/computers`, `Appliquer des paramètres de façon centralisée`), L(`Een back-up maken`, `Faire une sauvegarde`), L(`Een VLAN aanmaken`, `Créer un VLAN`)], 0, L(`Group Policy = centraal beheer via AD.`, `Group Policy = gestion centralisée via AD.`)),
        Q(`Windows Server`, L(`Waarom eerst -WhatIf in een PowerShell-offboardingscript?`, `Pourquoi d'abord -WhatIf dans un script d'offboarding ?`), [L(`Het is sneller`, `C'est plus rapide`), L(`Je ziet wat er zou gebeuren zonder iets te wijzigen`, `Tu vois ce qui se passerait sans rien modifier`), L(`Het is verplicht`, `C'est obligatoire`)], 1, L(`Veilig testen voor productie.`, `Tester en sécurité avant la production.`)),
        Q(`Network Essentials`, L(`Alleen één gebruiker kan niet printen, de rest wel. Waar zoek je eerst?`, `Un seul utilisateur ne peut pas imprimer, les autres oui. Où chercher d'abord ?`), [L(`Printerhardware`, `Matériel de l'imprimante`), L(`Toestel/account van die gebruiker`, `Poste/compte de cet utilisateur`), L(`Internetverbinding van het gebouw`, `Connexion Internet du bâtiment`)], 1, L(`Eén gebruiker = lokaal probleem.`, `Un seul utilisateur = problème local.`)),
        Q(`Network Essentials`, L(`Een naam lost niet op naar een IP. Welke dienst?`, `Un nom ne se résout pas en IP. Quel service ?`), [`DHCP`, `DNS`, `NTP`, `SMTP`], 1, L(`DNS vertaalt namen naar IP's.`, `Le DNS traduit les noms en IP.`)),
        Q(`Firewall`, L(`Standaard "deny all" op een firewall betekent…`, `« Deny all » par défaut sur un pare-feu signifie…`), [L(`alles mag behalve wat geblokkeerd is`, `tout est permis sauf ce qui est bloqué`), L(`niets mag behalve wat expliciet toegelaten is`, `rien n'est permis sauf ce qui est explicitement autorisé`)], 1, L(`Least privilege voor netwerkverkeer.`, `Moindre privilège pour le trafic réseau.`)),
        Q(`Cloud`, L(`Verschil AD en Entra ID?`, `Différence AD et Entra ID ?`), [L(`Geen verschil`, `Aucune`), L(`AD = on-premises domein; Entra ID = cloudidentiteit (MFA, SSO, apps)`, `AD = domaine on-premises ; Entra ID = identité cloud (MFA, SSO, applis)`), L(`Entra ID is een firewall`, `Entra ID est un pare-feu`)], 1, L(`Vaak hybride: beide gesynchroniseerd.`, `Souvent hybride : les deux synchronisés.`)),
        Q(`CCST`, L(`Iemand belt als "IT" en vraagt je MFA-code. Dit is…`, `Quelqu'un appelle en tant qu'« IT » et demande ton code MFA. C'est…`), [L(`normaal`, `normal`), L(`social engineering (vishing)`, `de l'ingénierie sociale (vishing)`), L(`een update`, `une mise à jour`)], 1, L(`IT vraagt nooit je code.`, `L'IT ne demande jamais ton code.`)),
        Q(`CCST`, L(`Gebruiker gaf zijn wachtwoord in op een phishingsite. Eerste actie?`, `L'utilisateur a saisi son mot de passe sur un site de phishing. Première action ?`), [L(`Mail verwijderen`, `Supprimer le mail`), L(`SOC verwittigen en wachtwoord resetten`, `Prévenir le SOC et changer le mot de passe`), L(`Morgen bekijken`, `Regarder demain`)], 1, L(`Snelheid beperkt de schade.`, `La rapidité limite les dégâts.`)),
        Q(`CCST`, L(`De CIA-driehoek staat voor…`, `La triade CIA signifie…`), [L(`Confidentiality, Integrity, Availability`, `Confidentiality, Integrity, Availability`), L(`Control, Identity, Access`, `Control, Identity, Access`)], 0, L(`Basis van elke securitydiscussie.`, `Base de toute discussion sécurité.`)),
        Q(`ITIL`, L(`Wanneer zet je een ticket op "pending user"?`, `Quand mettre un ticket en « pending user » ?`), [L(`Als je geen tijd hebt`, `Quand tu n'as pas le temps`), L(`Met een duidelijke vraag aan de gebruiker en een opvolgdatum`, `Avec une question claire à l'utilisateur et une date de suivi`)], 1, L(`Anders blijft het ticket hangen.`, `Sinon le ticket reste bloqué.`)),
      ] },
    ],
  };

  /* ---------- business case ---------- */
  const waarde = {
    id: `waarde`, icon: `💶`, title: L(`Business case: maak je waarde zichtbaar`, `Business case : rends ta valeur visible`),
    blocks: [
      { type: `callout`, kind: `warn`, text: L(
        `Eerlijk advies: je verkoopt geen bedrijfsdocumenten terug aan het bedrijf. Die kennis hoort bij je werk. Wat je wél verkoopt is <b>jezelf</b>: je stelt een verbeterproject voor, meet het resultaat en gebruikt dat voor een vast contract, opslag of een betere job. Vertrouwelijke data blijft intern.`,
        `Conseil honnête : on ne revend pas à l'entreprise ses propres documents. Ce savoir fait partie de ton travail. Ce que tu vends, c'est <b>toi-même</b> : tu proposes un projet d'amélioration, tu mesures le résultat et tu l'utilises pour un CDI, une augmentation ou un meilleur poste. Les données confidentielles restent internes.`) },
      { type: `calc`, key: `roi`, inputs: [
        { id: `tickets`, label: L(`Tickets per maand op jouw site/team`, `Tickets par mois sur ton site/équipe`), value: 400 },
        { id: `min`, label: L(`Minuten bespaard per ticket dankzij SOP's`, `Minutes gagnées par ticket grâce aux SOP`), value: 6 },
        { id: `reopen`, label: L(`Heropende/teruggestuurde tickets per maand vermeden`, `Tickets réouverts/renvoyés évités par mois`), value: 15 },
        { id: `reopenMin`, label: L(`Minuten per heropend ticket`, `Minutes par ticket réouvert`), value: 30 },
        { id: `rate`, label: L(`Kost per uur (€, geschat)`, `Coût horaire (€, estimé)`), value: 45 },
      ] },
      { type: `steps`, heading: L(`Je voorstel in 5 stappen (marketing + finance)`, `Ta proposition en 5 étapes (marketing + finance)`), items: [
        { title: L(`1. Probleem in cijfers`, `1. Le problème en chiffres`), text: L(`Neem 3 KPI's uit het dashboard: % tickets zonder afspraak, offboardings te laat, CMDB-fouten. Meet 4 weken zonder iets te veranderen (baseline).`, `Prends 3 KPI du tableau de bord : % tickets sans RDV, offboardings en retard, erreurs CMDB. Mesure 4 semaines sans rien changer (baseline).`) },
        { title: L(`2. Oplossing van 1 pagina`, `2. Solution en 1 page`), text: L(`SOP-02, 04 en 11 als pilot op jouw site. Geen budget nodig, alleen 2 uur per week.`, `SOP-02, 04 et 11 en pilote sur ton site. Aucun budget, seulement 2 h par semaine.`) },
        { title: L(`3. Pilot 4–6 weken`, `3. Pilote 4–6 semaines`), text: L(`Meet dezelfde KPI's opnieuw. Gebruik de calculator voor de besparing in uren en euro.`, `Remesure les mêmes KPI. Utilise le calculateur pour le gain en heures et en euros.`) },
        { title: L(`4. Pitch aan je teamlead/manager`, `4. Pitch au chef d'équipe/manager`), text: L(`Structuur: probleem → impact → wat ik deed → resultaat → voorstel uitbreiden. 5 slides, in het Frans én Nederlands.`, `Structure : problème → impact → ce que j'ai fait → résultat → proposition d'extension. 5 slides, en français et néerlandais.`) },
        { title: L(`5. Verzilveren`, `5. Capitaliser`), text: L(`Vraag in je evaluatie: vast contract, rol "process/onboarding lead" of opslag. Zet het resultaat (zonder interne data) op je CV en LinkedIn.`, `Demande lors de ton évaluation : CDI, rôle « référent process/onboarding » ou augmentation. Mets le résultat (sans données internes) sur ton CV et LinkedIn.`) },
      ] },
      { type: `templates`, heading: L(`Pitch om te kopiëren`, `Pitch à copier`), items: [{ title: L(`30 seconden voor je manager`, `30 secondes pour ton manager`),
        nl: `Ik zie elke week dezelfde vertragingen bij offboarding en wipes: aanvragen komen te laat en CMDB klopt niet altijd. Ik heb drie korte protocollen gemaakt en wil ze vier weken testen op onze site. Ik meet het aantal tickets zonder afspraak en de fouten in de CMDB, voor en na. Mag ik dat volgende maand voorstellen aan het team?`,
        fr: `Je vois chaque semaine les mêmes retards sur l'offboarding et les wipes : les demandes arrivent tard et la CMDB n'est pas toujours exacte. J'ai rédigé trois protocoles courts et je voudrais les tester quatre semaines sur notre site. Je mesurerai les tickets sans rendez-vous et les erreurs CMDB, avant et après. Puis-je le présenter à l'équipe le mois prochain ?` }] },
    ],
  };

  /* ---------- goals ---------- */
  const doelen = {
    id: `doelen`, icon: `🏁`, title: L(`Doelen: C1 in 3 talen + betaalde job`, `Objectifs : C1 en 3 langues + emploi payé`),
    blocks: [
      { type: `table`, caption: L(`Erkende C1-examens (controleer data en prijzen op de officiële sites)`, `Examens C1 reconnus (vérifie dates et prix sur les sites officiels)`),
        head: [L(`Taal`, `Langue`), L(`Examen`, `Examen`), L(`Waar`, `Où`), L(`Werk = oefening`, `Travail = exercice`)], rows: [
          [L(`Nederlands`, `Néerlandais`), `CNaVT · Educatief Professioneel (EDUP, C1)`, L(`Examencentra in België (bv. KU Leuven ILT), inschrijven ±feb–mrt`, `Centres en Belgique (p. ex. KU Leuven ILT), inscription ±fév–mars`), L(`Elke werknotitie en elk telefoongesprek met NL-gebruikers in het Nederlands.`, `Chaque note de travail et chaque appel avec des utilisateurs NL en néerlandais.`)],
          [L(`Frans`, `Français`), `DALF C1`, L(`Alliance Française Brussels-Europe (meerdere sessies per jaar)`, `Alliance Française Bruxelles-Europe (plusieurs sessions par an)`), L(`Mails aan collega's, ticketoplossingen in correct Frans.`, `Mails aux collègues, solutions de tickets en français correct.`)],
          [L(`Engels`, `Anglais`), `Cambridge C1 Advanced / IELTS 7+`, L(`Erkende testcentra in Brussel`, `Centres agréés à Bruxelles`), L(`Documentatie en certificaten (Microsoft, Cisco) zijn in het Engels.`, `Documentation et certifications (Microsoft, Cisco) en anglais.`)],
        ] },
      { type: `checklist`, key: `goals`, heading: L(`Mijlpalen (afvinken)`, `Jalons (à cocher)`), items: [
        L(`Maand 1: 3 SOP's intern gebruikt, baseline-KPI's gemeten.`, `Mois 1 : 3 SOP utilisées en interne, KPI de base mesurés.`),
        L(`Maand 1: lab 1–3 klaar en op GitHub.`, `Mois 1 : labs 1–3 terminés et sur GitHub.`),
        L(`Maand 2: simulator 100%, skill-check ≥ 80%.`, `Mois 2 : simulateur 100 %, test de compétences ≥ 80 %.`),
        L(`Maand 2: Cisco CCST Cybersecurity-examen (gekoppeld aan INTEC-module).`, `Mois 2 : examen Cisco CCST Cybersecurity (lié au module INTEC).`),
        L(`Maand 3: pilotresultaat gepitcht aan teamlead/manager.`, `Mois 3 : résultat du pilote présenté au chef d'équipe/manager.`),
        L(`Maand 3–4: Microsoft MD-102 (Endpoint Administrator): past exact bij Intune/Autopilot-werk.`, `Mois 3–4 : Microsoft MD-102 (Endpoint Administrator) : colle à ton travail Intune/Autopilot.`),
        L(`Maand 4–6: SC-900 → SC-200 of AZ-104, afhankelijk van je doel (SOC of cloud-admin).`, `Mois 4–6 : SC-900 → SC-200 ou AZ-104, selon ton objectif (SOC ou admin cloud).`),
        L(`Elke dag: 20 min NL + 20 min FR schrijven/spreken over je werk (ticket = tekst).`, `Chaque jour : 20 min NL + 20 min FR à écrire/parler de ton travail (ticket = texte).`),
        L(`Maand 6: proefexamen DALF C1 en CNaVT EDUP; inschrijven voor de volgende sessie.`, `Mois 6 : examen blanc DALF C1 et CNaVT EDUP ; inscription à la session suivante.`),
        L(`Maand 6–9: solliciteren voor Modern Workplace / Endpoint Engineer, SOC Analyst L1 of IAM Analyst.`, `Mois 6–9 : postuler comme Modern Workplace / Endpoint Engineer, SOC Analyst L1 ou IAM Analyst.`),
      ] },
      { type: `table`, caption: L(`Doelrollen en indicatieve brutolonen in België (ruwe schatting, varieert sterk)`, `Postes visés et salaires bruts indicatifs en Belgique (estimation grossière, très variable)`),
        head: [L(`Rol`, `Poste`), L(`Wat je al doet`, `Ce que tu fais déjà`), L(`Wat nog ontbreekt`, `Ce qui manque`), L(`Indicatief`, `Indicatif`)], rows: [
          [`IT Support / Onsite Engineer`, L(`Alles: onboarding, incidenten, hardware`, `Tout : onboarding, incidents, matériel`), L(`Vast contract, talen op C1`, `CDI, langues au C1`), L(`± €2.500–3.300/maand`, `± 2 500–3 300 €/mois`)],
          [`Modern Workplace / Endpoint Engineer`, L(`Intune, Autopilot, BitLocker`, `Intune, Autopilot, BitLocker`), `MD-102, PowerShell`, L(`hoger dan support`, `supérieur au support`)],
          [`SOC Analyst L1`, L(`Phishing melden, logs lezen`, `Signaler le phishing, lire des logs`), L(`CCST, SC-200, SIEM-labs`, `CCST, SC-200, labs SIEM`), L(`± €27k–65k/jaar (junior)`, `± 27k–65k €/an (junior)`)],
          [`IT Risk / GRC Analyst`, L(`KPMG-bootcamp, COBIT, ISO 27001, master`, `Bootcamp KPMG, COBIT, ISO 27001, master`), L(`ISO 27001 Foundation, praktijkvoorbeeld (offboarding-audit)`, `ISO 27001 Foundation, cas pratique (audit offboarding)`), L(`vaak boven support`, `souvent au-dessus du support`)],
          [`IAM Analyst`, L(`Account lifecycle, MFA`, `Cycle de vie des comptes, MFA`), `SC-300, Entra ID`, L(`vergelijkbaar met SOC`, `comparable au SOC`)],
        ] },
      { type: `sources`, items: [
        [`CNaVT (Wikipedia)`, `https://en.wikipedia.org/wiki/CNaVT`],
        [`KU Leuven ILT – certificaten Nederlands`, `https://ilt.kuleuven.be/english/certificaten/cert_ned_vreemdetaal.php`],
        [`Alliance Française Bruxelles-Europe – DELF/DALF`, `https://www.alliancefr.be/en/examination/delf-dalf-for-the-public`],
        [`France Éducation international – DALF C1`, `https://france-education-international.fr/en/article/dalf-c1?langue=en`],
        [`Indeed – IT support engineer salaries Belgium`, `https://be.indeed.com/career/it-support-engineer/salaries`],
        [`Payscale – Cyber Security Analyst Belgium (early career)`, `https://www.payscale.com/research/BE/Job=Cyber_Security_Analyst/Salary/c3479ba5/Early-Career`],
        [`Robert Half – Salary guide Belgium IT`, `https://www.roberthalf.com/be/en/insights/salary-guide/it`],
      ] },
    ],
  };


  const overmij = {
    id: `overmij`, icon: `👤`, title: L(`Over mij: profiel en skills`, `À propos : profil et compétences`),
    blocks: [
      { type: `prose`, text: L(
        `<p><b>Mohammed Lubbad</b>: brug tussen <b>business en IT-security</b>. Master Business Management (UCLouvain, thesis over cyberrisico in FinTech), nu IT-support onsite bij een groot energiebedrijf en in opleiding Cybersecurity Engineer bij INTEC. Ik los incidenten op, maar ik zie ook het proces, de kost en het risico erachter.</p>`,
        `<p><b>Mohammed Lubbad</b> : le pont entre <b>business et sécurité IT</b>. Master en Business Management (UCLouvain, mémoire sur le risque cyber dans la FinTech), aujourd'hui support IT sur site dans un grand groupe énergétique et en formation Cybersecurity Engineer chez INTEC. Je résous des incidents, mais je vois aussi le processus, le coût et le risque derrière.</p>`) },
      { type: `stats`, items: [
        { value: `4`, label: L(`talen: Arabisch, Engels, Frans, Nederlands`, `langues : arabe, anglais, français, néerlandais`) },
        { value: `150+`, label: L(`gebruikers ondersteund in FR/NL (Digitrein)`, `utilisateurs accompagnés en FR/NL (Digitrein)`) },
        { value: `MSc`, label: L(`Business Management, UCLouvain`, `Business Management, UCLouvain`) },
        { value: `~710 u`, label: L(`INTEC Cybersecurity Engineer`, `INTEC Cybersecurity Engineer`) },
      ] },
      { type: `steps`, heading: L(`Traject`, `Parcours`), items: [
        { title: L(`2016–2020 · Bachelor Business Administration (IUG, Erasmus Barcelona)`, `2016–2020 · Bachelor Business Administration (IUG, Erasmus Barcelone)`), text: L(`Basis in management, finance en marketing.`, `Bases en management, finance et marketing.`) },
        { title: L(`2022 · Business/Process Analyst (stage)`, `2022 · Business/Process Analyst (stage)`), text: L(`Requirements, AS-IS/TO-BE in BPMN en UML, cashflow-analyse en betalingsvoorwaarden.`, `Exigences, AS-IS/TO-BE en BPMN et UML, analyse de cashflow et conditions de paiement.`) },
        { title: L(`2022–2024 · Master Business Management (UCLouvain)`, `2022–2024 · Master Business Management (UCLouvain)`), text: L(`Thesis: "A Security Scrum for Mitigating Cyberattack Risks in FinTech". Case competitions met o.a. Belfius, Luminus, Infrabel.`, `Mémoire : « A Security Scrum for Mitigating Cyberattack Risks in FinTech ». Case competitions avec notamment Belfius, Luminus, Infrabel.`) },
        { title: L(`2024 · BeCode Cybersecurity, Business Analysis, COBIT 2019`, `2024 · BeCode Cybersecurity, Business Analysis, COBIT 2019`), text: L(`Windows-beheer, IAM, netwerken, logging, incident response.`, `Administration Windows, IAM, réseaux, journalisation, réponse aux incidents.`) },
        { title: L(`2025 · Digital Support Technician (Digitrein) + KPMG Digital Risk Bootcamp`, `2025 · Digital Support Technician (Digitrein) + KPMG Digital Risk Bootcamp`), text: L(`M365, accounts, MFA, ServiceNow; ITGC-beoordeling tegen ISO 27001, COSO, NIST met RACI.`, `M365, comptes, MFA, ServiceNow ; évaluation ITGC selon ISO 27001, COSO, NIST avec RACI.`) },
        { title: L(`2026 · IT-support onsite (energiesector) + INTEC Cybersecurity Engineer`, `2026 · Support IT sur site (secteur énergie) + INTEC Cybersecurity Engineer`), text: L(`Onboarding, offboarding, wipes, incidenten in een omgeving met tienduizenden toestellen; deze site met SOP's en business case.`, `Onboarding, offboarding, wipes, incidents dans un environnement de dizaines de milliers d'appareils ; ce site avec SOP et business case.`) },
      ] },
      { type: `table`, caption: L(`Mijn unieke combinatie: elke business-skill heeft een IT-toepassing`, `Ma combinaison unique : chaque compétence business a une application IT`),
        head: [L(`Business-skill`, `Compétence business`), L(`Bewijs`, `Preuve`), L(`Toepassing in IT/cyber`, `Application en IT/cyber`)], rows: [
          [L(`Procesanalyse (BPMN, AS-IS/TO-BE)`, `Analyse de processus (BPMN, AS-IS/TO-BE)`), L(`Stage, Bruxelles Formation`, `Stage, Bruxelles Formation`), L(`Procesmodel + 13 SOP's van deze site`, `Cartographie + 13 SOP de ce site`)],
          [L(`Finance (cashflow, kost-baten)`, `Finance (cashflow, coûts-bénéfices)`), L(`Master, stage`, `Master, stage`), L(`Waardecalculator en business case`, `Calculateur de valeur et business case`)],
          [L(`Marketing en pitchen`, `Marketing et pitch`), L(`Case competitions`, `Case competitions`), L(`Verbeterproject verkopen aan management; security awareness`, `Vendre un projet d'amélioration au management ; sensibilisation sécurité`)],
          [L(`Governance & risk (COBIT, ISO 27001, ITGC)`, `Gouvernance & risque (COBIT, ISO 27001, ITGC)`), L(`KPMG bootcamp, COBIT, thesis`, `Bootcamp KPMG, COBIT, mémoire`), L(`GRC / IT-risk analyst, audit van toegangsbeheer (offboarding!)`, `Analyste GRC / risque IT, audit des accès (offboarding !)`)],
          [L(`Klantgerichtheid in 4 talen`, `Orientation client en 4 langues`), L(`150+ gebruikers FR/NL`, `150+ utilisateurs FR/NL`), L(`Service desk, VIP-support, trainingen`, `Service desk, support VIP, formations`)],
        ] },
      { type: `cards`, heading: L(`Beste doelrollen voor mijn profiel`, `Meilleurs postes pour mon profil`), items: [
        { title: `IT Risk / GRC Analyst`, text: L(`Sterkste match: business + ISO 27001/COBIT + praktijk met toegangsbeheer. Vaak beter betaald dan support.`, `Meilleur match : business + ISO 27001/COBIT + pratique de la gestion des accès. Souvent mieux payé que le support.`), tags: [`ISO 27001`, `COBIT`, `ITGC`] },
        { title: `IAM Analyst`, text: L(`Joiner-mover-leaver is je dagelijkse werk.`, `Joiner-mover-leaver est ton quotidien.`), tags: [`Entra ID`, `SC-300`] },
        { title: `Modern Workplace / Endpoint Engineer`, text: L(`Intune, Autopilot, BitLocker uit de praktijk.`, `Intune, Autopilot, BitLocker en pratique.`), tags: [`MD-102`] },
        { title: `SOC Analyst L1`, text: L(`Na CCST + labs + SC-200.`, `Après CCST + labs + SC-200.`), tags: [`CCST`, `SC-200`] },
      ] },
      { type: `callout`, kind: `info`, text: L(
        `Certificaten en opleidingen: KPMG Digital Risk Bootcamp (2025) · COBIT 2019 Foundation (2024) · Business Analysis (Bruxelles Formation, 2024) · BeCode Cybersecurity (2024) · Cisco IT Customer Support Basics · Google Project Management · ITIL 4 Foundation (bezig) · INTEC Cybersecurity Engineer (bezig).`,
        `Certifications et formations : KPMG Digital Risk Bootcamp (2025) · COBIT 2019 Foundation (2024) · Business Analysis (Bruxelles Formation, 2024) · BeCode Cybersecurity (2024) · Cisco IT Customer Support Basics · Google Project Management · ITIL 4 Foundation (en cours) · INTEC Cybersecurity Engineer (en cours).`) },
    ],
  };

  /* ================================================================ INSERT */
  const at = (afterId, ...secs) => {
    const i = C.sections.findIndex((s) => s.id === afterId);
    C.sections.splice(i < 0 ? C.sections.length : i + 1, 0, ...secs);
  };
  at(`start`, prompt, overmij);
  at(`processen`, structuur, protocollen);
  at(`problemen`, simulator);
  at(`intec`, labs);
  at(`skills`, check);
  at(`plan`, waarde, doelen);
})();

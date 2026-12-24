/*
 * Procesmodellen (BPMN) / Modèles de processus (BPMN).
 * Eén interactief diagram per protocol: swimlanes, taken, beslissingen, wachttijden.
 * Klik op een stap: hoe je het doet, schermvoorbeeld (nagebouwd, geen echte schermafdruk),
 * welk document/veld je bijwerkt en het risico. Generiek en geanonimiseerd.
 */
(function () {
  const L = (nl, fr) => ({ nl, fr });
  const C = window.CONTENT;
  const H = (...pairs) => pairs.map(([nl, fr]) => L(nl, fr));

  Object.assign(C.ui.nl, {
    mock: `Nagebouwd voorbeeldscherm (geen echte schermafdruk, fictieve waarden).`, step: `Stap`, how: `Hoe doe je het`,
    screenLbl: `Scherm`, docsLbl: `Document / veld bijwerken`, riskLbl: `Risico / controle`, stepDone: `Ik heb deze stap gedaan`,
    protocolLbl: `Protocol`, bpHint: `Klik op een vorm in het diagram (of gebruik ◀ ▶) om de details te zien. Ronde = begin/einde, ruit = beslissing, klok = wachttijd.`,
    prev: `Vorige`, next: `Volgende`,
  });
  Object.assign(C.ui.fr, {
    mock: `Écran d'exemple reconstitué (pas une vraie capture, valeurs fictives).`, step: `Étape`, how: `Comment faire`,
    screenLbl: `Écran`, docsLbl: `Document / champ à mettre à jour`, riskLbl: `Risque / contrôle`, stepDone: `J'ai fait cette étape`,
    protocolLbl: `Protocole`, bpHint: `Clique sur une forme du diagramme (ou utilise ◀ ▶) pour voir le détail. Rond = début/fin, losange = décision, horloge = délai.`,
    prev: `Précédent`, next: `Suivant`,
  });

  const LANES = {
    U: L(`Gebruiker`, `Utilisateur`),
    M: L(`Manager / HR`, `Manager / RH`),
    IT: L(`Onsite IT (jij)`, `IT sur site (toi)`),
    SD: L(`Ticketing / service desk`, `Ticketing / service desk`),
    SYS: L(`Systemen (Intune / Entra)`, `Systèmes (Intune / Entra)`),
    SEC: L(`Security / SOC`, `Sécurité / SOC`),
    V: L(`Leverancier / logistiek`, `Fournisseur / logistique`),
    NET: L(`Netwerk- / infrateam`, `Équipe réseau / infra`),
  };

  /* node helpers */
  const N = (type) => (id, lane, c, nl, fr, o = {}) => ({ id, lane, c, type, label: L(nl, fr), ...o });
  const T = N(`task`), S = N(`start`), E = N(`end`), G = N(`gw`), W = N(`timer`);

  /* ---------- voorbeeldschermen (fictief) ---------- */
  const SNOW = (title, fields, buttons) => ({ app: `ServiceNow`, title, fields, buttons });
  const INV_HEAD = [`Computer`, `Serial`, `Model`, L(`Gebruiker`, `Utilisateur`), `Onboarding`, `Offboarding`, L(`Quarantaine`, `Quarantaine`), `Wipe`, `Pre-prov.`, `Status`, L(`Accessoires`, `Accessoires`), L(`Notities`, `Notes`)];
  const INV = (row, hl) => ({ app: L(`Excel – inventaris site`, `Excel – inventaire du site`), kind: `grid`, head: INV_HEAD, rows: [row], hl });

  const items = [
    /* 1 ------------------------------------------------ ONBOARDING */
    { id: `bpOn`, sop: `sop01`, mods: [`Windows Client`, `Cloud`], title: L(`1. Onboarding nieuwkomer`, `1. Onboarding d'un nouvel arrivant`),
      desc: L(`Van aanvraag tot een gebruiker die op dag 1 volledig kan werken.`, `De la demande à un utilisateur pleinement opérationnel au jour 1.`),
      kpi: L(`% klaar op dag 1`, `% prêt au jour 1`), lanes: [`M`, `SD`, `IT`, `SYS`, `U`],
      nodes: [
        S(`s`, `M`, 0, `Nieuwkomer bevestigd`, `Arrivée confirmée`, { how: H([`Manager/HR maakt de nieuwkomer-aanvraag (RITM) met startdatum, functie, locatie en noden.`, `Le manager/RH crée la demande nouvel arrivant (RITM) avec date d'arrivée, fonction, site et besoins.`]) }),
        T(`t1`, `SD`, 1, `RITM + taak naar onsite`, `RITM + tâche vers onsite`, { icon: `🎫`, how: H([`Controleer dat de taak bij jouw groep staat en claim ze.`, `Vérifie que la tâche est dans ton groupe et prends-la.`], [`Lees startdatum, type werkplek en extra noden (scherm, headset, telefoon).`, `Lis la date, le type de poste et les besoins (écran, casque, téléphone).`]), screen: SNOW(L(`Taak – IT Onboarding`, `Tâche – IT Onboarding`), [[`Number`, `TASK0000000`], [`Request item`, `RITM0000000`], [`State`, `Open`, 1], [L(`Toegewezen aan`, `Assigné à`), L(`(jij)`, `(toi)`), 1], [L(`Startdatum`, `Date d'arrivée`), `DD/MM/YYYY`], [L(`Locatie`, `Site`), `BE – …`]], [L(`Claim / Assign to me`, `Claim / Assign to me`), `Update`]) }),
        T(`t2`, `IT`, 2, `Laptop kiezen uit stock`, `Choisir un PC en stock`, { icon: `💻`, how: H([`Kies een toestel met status "In stock", onder garantie, juist model.`, `Choisis un appareil « In stock », sous garantie, bon modèle.`], [`Zet het in het inventarisbestand op "Reserved" met naam van de gebruiker.`, `Passe-le en « Reserved » dans l'inventaire avec le nom de l'utilisateur.`]), screen: INV([`BE-L0000001`, `0000001`, `Latitude 5450`, `N. Nieuwkomer`, `DD/MM`, ``, ``, ``, ``, `Reserved`, `☐☐☐`, ``], [3, 4, 9]), docs: L(`Inventaris: Gebruiker, Status = Reserved, Prepared by.`, `Inventaire : Utilisateur, Statut = Reserved, Prepared by.`) }),
        T(`t3`, `SYS`, 3, `Autopilot-registratie + pre-provisioning`, `Enregistrement Autopilot + pre-provisioning`, { icon: `⚙️`, how: H([`Controleer of het serienummer in Autopilot staat met de juiste group tag; zo niet: hash uploaden (CSV van de tools-USB).`, `Vérifie que le numéro de série est dans Autopilot avec le bon group tag ; sinon : charger le hash (CSV de la clé USB outils).`], [`Start pre-provisioning bekabeld (Windows-toets 5×) en wacht op groen scherm.`, `Lance le pre-provisioning en filaire (touche Windows 5×) et attends l'écran vert.`], [`Bij rood scherm: logs verzamelen (zie probleemfiche Autopilot).`, `Écran rouge : collecter les logs (voir fiche problème Autopilot).`]), screen: { app: `Intune – Windows Autopilot devices`, fields: [[`Serial number`, `0000001`], [`Group tag`, `BE-…`, 1], [`Profile status`, `Assigned`, 1], [`Deployment profile`, `Standard`]], buttons: [`Import`, `Sync`] }, risk: L(`Toestel niet geregistreerd = verloren dag. Controleer dit minstens 2 werkdagen vóór de start.`, `Appareil non enregistré = journée perdue. Vérifie au moins 2 jours ouvrés avant l'arrivée.`) }),
        G(`g1`, `IT`, 4, `Account klaar?`, `Compte prêt ?`, { how: H([`Controleer dat het account bestaat, actief is en licenties heeft.`, `Vérifie que le compte existe, est actif et a ses licences.`], [`Nee → aanvraag opvolgen met manager/IAM; geen gedeeld account geven.`, `Non → relancer le manager/IAM ; jamais de compte partagé.`]) }),
        T(`t4`, `IT`, 5, `Afspraak dag 1`, `Rendez-vous jour 1`, { icon: `📅`, how: H([`Plan een afspraak (30–45 min) en noteer ze in het ticket.`, `Planifie un rendez-vous (30–45 min) et note-le dans le ticket.`]), docs: L(`Ticket: werknotitie met datum/uur afspraak.`, `Ticket : note de travail avec date/heure du RDV.`) }),
        T(`t5`, `U`, 6, `Eerste aanmelding + MFA + Hello`, `1re connexion + MFA + Hello`, { icon: `🔐`, how: H([`Gebruiker meldt aan, registreert Authenticator en een tweede methode.`, `L'utilisateur se connecte, enregistre Authenticator et une 2e méthode.`], [`Windows Hello-pin en biometrie instellen; BitLocker-pin instellen.`, `Configurer PIN Windows Hello et biométrie ; définir le PIN BitLocker.`]), risk: L(`Bewaar de BitLocker-herstelsleutel na de pinwijziging (controle in Entra ID).`, `Sauvegarde la clé de récupération BitLocker après le changement de PIN (contrôle dans Entra ID).`) }),
        T(`t6`, `IT`, 7, `Checklist werkplek`, `Checklist du poste`, { icon: `✅`, how: H([`Updates + drivers, Company Portal-sync, Outlook (gedeelde mailboxen, archieven), OneDrive, OneNote.`, `Mises à jour + pilotes, synchro Portail d'entreprise, Outlook (boîtes partagées, archives), OneDrive, OneNote.`], [`Zscaler actief, printclient + badge koppelen, browser + favorieten, netwerkschijven, apps testen.`, `Zscaler actif, client d'impression + badge, navigateur + favoris, lecteurs réseau, tester les applis.`], [`Uitleg: self-service portaal, waar hulp vragen.`, `Expliquer : portail self-service, où demander de l'aide.`]) }),
        T(`t7`, `U`, 8, `Ontvangstformulier tekenen`, `Signer l'accusé de réception`, { icon: `📝`, how: H([`Vul het formulier in: toestel-tag, accessoires en staat; beide handtekeningen.`, `Remplis le formulaire : tag, accessoires et état ; deux signatures.`], [`Gebruiker bevestigt de IT-gebruiksrichtlijn te hebben ontvangen.`, `L'utilisateur confirme avoir reçu la directive d'utilisation IT.`]), screen: { app: L(`Formulier – IT-materiaal ontvangen`, `Formulaire – réception du matériel IT`), fields: [[L(`Gebruiker`, `Utilisateur`), `…`], [`Tag`, `0000001`], [`RITM`, `RITM0000000`], [`Laptop`, L(`Nieuw`, `Neuf`)], [L(`Lader / dock / tas`, `Chargeur / dock / sac`), `☑ ☑ ☑`], [L(`Handtekeningen`, `Signatures`), `✍ ✍`, 1]] } }),
        T(`t8`, `IT`, 9, `CMDB + inventaris + ticket sluiten`, `CMDB + inventaire + clôture`, { icon: `🗂️`, how: H([`CMDB: toestel toewijzen aan gebruiker, status "In use".`, `CMDB : affecter l'appareil à l'utilisateur, statut « In use ».`], [`Inventaris: Onboarding-datum, Status, accessoires aanvinken.`, `Inventaire : date d'onboarding, statut, cocher les accessoires.`], [`Ticket sluiten met korte oplossing + formulier als bijlage.`, `Clôturer le ticket avec la solution + formulaire en pièce jointe.`]), screen: INV([`BE-L0000001`, `0000001`, `Latitude 5450`, `N. Nieuwkomer`, `DD/MM`, ``, ``, ``, ``, `In use`, `☑☑☑`, ``], [4, 9, 10]), docs: L(`CMDB (toewijzing), inventaris (Onboarding, Status, accessoires), ticket (oplossing + bijlage).`, `CMDB (affectation), inventaire (Onboarding, statut, accessoires), ticket (solution + pièce jointe).`) }),
        E(`e`, `U`, 10, `Operationeel dag 1`, `Opérationnel jour 1`),
      ],
      edges: [[`s`, `t1`], [`t1`, `t2`], [`t2`, `t3`], [`t3`, `g1`], [`g1`, `t4`, L(`ja`, `oui`)], [`g1`, `t2`, L(`nee: opvolgen`, `non : relancer`)], [`t4`, `t5`], [`t5`, `t6`], [`t6`, `t7`], [`t7`, `t8`], [`t8`, `e`]] },

    /* 2 ------------------------------------------------ OFFBOARDING */
    { id: `bpOff`, sop: `sop02`, mods: [`Windows Server`, `Cloud`, `CCST`], title: L(`2. Offboarding (vertrek)`, `2. Offboarding (départ)`),
      desc: L(`Toegang stoppen op de juiste dag en al het materiaal terug met bewijs.`, `Couper l'accès le bon jour et récupérer tout le matériel avec preuve.`),
      kpi: L(`% materiaal terug binnen 5 dagen; 0 actieve accounts na vertrek`, `% matériel rendu sous 5 jours ; 0 compte actif après départ`), lanes: [`M`, `SD`, `IT`, `U`, `SYS`],
      nodes: [
        S(`s`, `M`, 0, `Vertrek gemeld`, `Départ signalé`, { how: H([`Manager/HR maakt de offboarding-aanvraag met vertrekdatum.`, `Le manager/RH crée la demande d'offboarding avec la date de départ.`]) }),
        T(`t1`, `SD`, 1, `Offboarding-taak`, `Tâche d'offboarding`, { icon: `🎫`, how: H([`Claim de taak, noteer vertrekdatum en materiaal volgens CMDB.`, `Prends la tâche, note la date de départ et le matériel selon la CMDB.`]) }),
        T(`t2`, `IT`, 2, `Afspraak voor teruggave`, `RDV de restitution`, { icon: `📅`, how: H([`Contacteer de gebruiker vóór de laatste werkdag; spreek uur en plaats af.`, `Contacte l'utilisateur avant le dernier jour ; fixe heure et lieu.`], [`Vraag om eigen data op te slaan (OneDrive) en privébestanden te verwijderen.`, `Demande de sauvegarder ses données (OneDrive) et d'effacer ses fichiers privés.`]) }),
        G(`g1`, `IT`, 3, `Materiaal terug?`, `Matériel rendu ?`, { how: H([`Ja → controle en formulier. Nee → herinnering; na 2 herinneringen escaleren naar de manager.`, `Oui → contrôle et formulaire. Non → rappel ; après 2 rappels escalade au manager.`]) }),
        T(`t3`, `U`, 4, `Materiaal + formulier`, `Matériel + formulaire`, { icon: `📝`, how: H([`Vink elk onderdeel aan (laptop, lader, dock, tas, toetsenbord, muis, headset, gsm).`, `Coche chaque élément (PC, chargeur, dock, sac, clavier, souris, casque, GSM).`], [`Noteer de staat per onderdeel (6 niveaus: nieuw → defect) en laat beide tekenen.`, `Note l'état par élément (6 niveaux : neuf → hors service) et faites signer les deux.`]), screen: { app: L(`Formulier – IT-materiaal terug`, `Formulaire – retour du matériel IT`), fields: [[`Service tag`, `0000001`], [`RITM`, `RITM0000000`], [`Laptop`, L(`Goed / normale slijtage`, `Bon état / usure normale`), 1], [L(`Lader`, `Chargeur`), L(`Zeer goed`, `Très bon`)], [`Dock`, `—`], [L(`Handtekeningen`, `Signatures`), `✍ ✍`, 1]] } }),
        T(`t4`, `SYS`, 5, `Account deactiveren op vertrekdatum`, `Désactiver le compte à la date`, { icon: `🔒`, how: H([`Het account wordt gedeactiveerd (niet verwijderd) op de vertrekdatum via de identiteitsprocedure.`, `Le compte est désactivé (pas supprimé) à la date de départ via la procédure d'identité.`], [`Controleer: kan niet meer aanmelden, sessies ingetrokken.`, `Vérifie : plus de connexion possible, sessions révoquées.`]), screen: { app: `Entra admin center – User`, fields: [[`Account enabled`, `No`, 1], [`Sign-in sessions`, L(`Ingetrokken`, `Révoquées`), 1], [`Licenses`, L(`Volgens procedure`, `Selon procédure`)]], buttons: [`Revoke sessions`, `Save`] }, risk: L(`Actief account na vertrek = beveiligingsincident.`, `Compte actif après départ = incident de sécurité.`) }),
        T(`t5`, `IT`, 6, `Toestel in quarantaine`, `Appareil en quarantaine`, { icon: `📦`, how: H([`Zet het toestel apart met label en datum (data kan nog teruggevraagd worden).`, `Mets l'appareil à part avec étiquette et date (les données peuvent encore être demandées).`]), screen: INV([`BE-L0000002`, `0000002`, `Latitude 5440`, `X. Vertrekker`, ``, `DD/MM`, `DD/MM`, `= +x d`, ``, `Quarantined`, `☑☑☐`, ``], [5, 6, 7, 9]), docs: L(`Inventaris: Offboarding-datum, Quarantaine-datum, geplande wipe-datum (formule), Status = Quarantined.`, `Inventaire : date d'offboarding, date de quarantaine, date de wipe prévue (formule), statut = Quarantined.`) }),
        T(`t6`, `IT`, 7, `CMDB + ticket sluiten`, `CMDB + clôture`, { icon: `🗂️`, how: H([`CMDB: toewijzing aan de gebruiker verwijderen, status "In stock/quarantine".`, `CMDB : retirer l'affectation, statut « In stock/quarantine ».`], [`Ticket sluiten met formulier als bijlage. Verder: SOP-04 (wipe).`, `Clôturer avec le formulaire en pièce jointe. Ensuite : SOP-04 (wipe).`]) }),
        E(`e`, `IT`, 8, `Afgesloten`, `Clôturé`),
      ],
      edges: [[`s`, `t1`], [`t1`, `t2`], [`t2`, `g1`], [`g1`, `t3`, L(`ja`, `oui`)], [`g1`, `t2`, L(`nee: herinnering`, `non : rappel`)], [`t3`, `t4`], [`t4`, `t5`], [`t5`, `t6`], [`t6`, `e`]] },

    /* 3 ------------------------------------------------ SWAP / REFRESH */
    { id: `bpSwap`, sop: `sop03`, mods: [`Windows Client`], title: L(`3. Vervanging (swap) / PC refresh`, `3. Remplacement (swap) / PC refresh`),
      desc: L(`Oud toestel eruit, nieuw toestel erin, zonder dataverlies en met één formulier voor beide.`, `Ancien appareil sorti, nouvel appareil remis, sans perte de données et avec un seul formulaire pour les deux.`),
      kpi: L(`Tijd gebruiker zonder pc < 30 min`, `Temps sans PC < 30 min`), lanes: [`SD`, `IT`, `U`, `SYS`],
      nodes: [
        S(`s`, `SD`, 0, `INC/RITM vervanging`, `INC/RITM remplacement`),
        T(`t1`, `IT`, 1, `Nieuw toestel voorbereiden`, `Préparer le nouvel appareil`, { icon: `💻`, how: H([`Zelfde stappen als onboarding t2–t3: kiezen, Reserved, pre-provisioning.`, `Mêmes étapes que l'onboarding t2–t3 : choisir, Reserved, pre-provisioning.`]) }),
        T(`t2`, `U`, 2, `Data veilig (OneDrive)`, `Données en sécurité (OneDrive)`, { icon: `☁️`, how: H([`Controleer dat OneDrive gesynchroniseerd is (groen vinkje); lokale mappen (Bureaublad, Documenten) staan in OneDrive.`, `Vérifie que OneDrive est synchronisé (coche verte) ; dossiers locaux (Bureau, Documents) dans OneDrive.`], [`Noteer favorieten, printers, speciale apps.`, `Note favoris, imprimantes, applis spéciales.`]) }),
        T(`t3`, `U`, 3, `Aanmelden nieuw toestel`, `Connexion sur le nouvel appareil`, { icon: `🔐`, how: H([`Hello, biometrie, BitLocker-pin opnieuw instellen.`, `Reconfigurer Hello, biométrie, PIN BitLocker.`]) }),
        T(`t4`, `IT`, 4, `Checklist + swap-formulier`, `Checklist + formulaire swap`, { icon: `📝`, how: H([`Werkplek-checklist (zoals onboarding).`, `Checklist du poste (comme l'onboarding).`], [`Swap-formulier: nieuw toestel geleverd + oud toestel terug, staat per onderdeel, handtekeningen.`, `Formulaire swap : nouvel appareil remis + ancien rendu, état par élément, signatures.`]), screen: { app: L(`Formulier – IT-hardware vervanging`, `Formulaire – remplacement matériel IT`), fields: [[L(`Nieuwe tag`, `Nouveau tag`), `0000003`, 1], [L(`Oude tag`, `Ancien tag`), `0000004`, 1], [`INC`, `INC0000000`], [L(`Geleverd`, `Remis`), L(`laptop, lader, dock`, `PC, chargeur, dock`)], [L(`Terug`, `Rendu`), L(`laptop, lader`, `PC, chargeur`)], [L(`Handtekeningen`, `Signatures`), `✍ ✍`]] } }),
        T(`t5`, `IT`, 5, `Oud toestel → quarantaine`, `Ancien appareil → quarantaine`, { icon: `📦`, how: H([`Volg SOP-04 voor het oude toestel.`, `Suivre SOP-04 pour l'ancien appareil.`]) }),
        T(`t6`, `SYS`, 6, `CMDB: wissel toewijzing`, `CMDB : échange d'affectation`, { icon: `🗂️`, how: H([`Nieuw toestel → gebruiker; oud toestel → quarantaine/stock.`, `Nouvel appareil → utilisateur ; ancien → quarantaine/stock.`]) }),
        E(`e`, `SYS`, 7, `Klaar`, `Terminé`),
      ],
      edges: [[`s`, `t1`], [`t1`, `t2`], [`t2`, `t3`], [`t3`, `t4`], [`t4`, `t5`], [`t5`, `t6`], [`t6`, `e`]] },

    /* 4 ------------------------------------------------ QUARANTINE / WIPE / CLEANUP */
    { id: `bpWipe`, sop: `sop04`, mods: [`Windows Client`, `Cloud`, `CCST`], title: L(`4. Quarantaine → wipe → opruimen → hergebruik`, `4. Quarantaine → wipe → nettoyage → réemploi`),
      desc: L(`De levenscyclus van een teruggekomen toestel, zoals in het inventarisbestand.`, `Le cycle de vie d'un appareil rendu, comme dans le fichier d'inventaire.`),
      kpi: L(`CMDB = realiteit; 0 wees-objecten in de portals`, `CMDB = réalité ; 0 objet orphelin dans les portails`), lanes: [`IT`, `SYS`, `M`],
      nodes: [
        S(`s`, `IT`, 0, `Toestel terug`, `Appareil rendu`),
        W(`w1`, `IT`, 1, `Quarantaineperiode`, `Période de quarantaine`, { how: H([`Wacht de quarantaineperiode van je team af (de wipe-datum = quarantainedatum + x dagen, via formule in de inventaris).`, `Attends la période de quarantaine de ton équipe (date de wipe = date de quarantaine + x jours, via formule dans l'inventaire).`], [`In die periode kan de manager nog data terugvragen.`, `Pendant cette période, le manager peut encore demander des données.`]) }),
        G(`g1`, `M`, 2, `Data of bewaring nodig?`, `Données à conserver ?`, { how: H([`Ja → niet wipen; manager/security beslist (data-overdracht).`, `Oui → ne pas wiper ; le manager/la sécurité décide (transfert de données).`], [`Nee → wipe.`, `Non → wipe.`]) }),
        T(`t1`, `SYS`, 3, `Wipe (Intune of USB)`, `Wipe (Intune ou USB)`, { icon: `🧽`, how: H([`Intune: Devices → toestel → Wipe (zonder "retain user data").`, `Intune : Devices → appareil → Wipe (sans « retain user data »).`], [`Of reset met de standaard USB-sleutel. Bewaar bewijs (screenshot/datum).`, `Ou reset avec la clé USB standard. Garde une preuve (capture/date).`]), screen: { app: `Intune admin center – Device`, title: `BE-L0000002`, fields: [[`Ownership`, `Corporate`], [`Compliance`, `—`], [`Last check-in`, `DD/MM/YYYY`]], buttons: [`Wipe`, `Retire`, `Sync`, `Delete`] }, risk: L(`Controleer het serienummer twee keer: een wipe is onomkeerbaar.`, `Vérifie le numéro de série deux fois : un wipe est irréversible.`) }),
        T(`t2`, `SYS`, 4, `Verwijderen uit Autopilot`, `Supprimer d'Autopilot`, { icon: `1️⃣`, how: H([`Windows Autopilot devices → serienummer → Delete. Wacht tot het weg is.`, `Windows Autopilot devices → numéro de série → Delete. Attends sa disparition.`]) }),
        T(`t3`, `SYS`, 5, `Verwijderen uit Intune`, `Supprimer d'Intune`, { icon: `2️⃣`, how: H([`Devices → All devices → toestel → Delete.`, `Devices → All devices → appareil → Delete.`]) }),
        T(`t4`, `SYS`, 6, `Verwijderen uit Entra ID`, `Supprimer d'Entra ID`, { icon: `3️⃣`, how: H([`Entra ID → Devices → toestel → Delete (als laatste).`, `Entra ID → Devices → appareil → Delete (en dernier).`]), risk: L(`Volgorde Autopilot → Intune → Entra voorkomt wees-objecten en mislukte herinschrijving.`, `L'ordre Autopilot → Intune → Entra évite les objets orphelins et les réinscriptions ratées.`) }),
        T(`t5`, `IT`, 7, `Inventaris + CMDB bijwerken`, `Mettre à jour inventaire + CMDB`, { icon: `🗂️`, how: H([`Inventaris: Wiped-datum, Status = Wiped, notitie "verwijderd uit Autopilot/Intune/Entra".`, `Inventaire : date Wiped, statut = Wiped, note « supprimé d'Autopilot/Intune/Entra ».`], [`CMDB: status volgens procedure (stock/hergebruik/uit dienst).`, `CMDB : statut selon procédure (stock/réemploi/hors service).`]), screen: INV([`BE-L0000002`, `0000002`, `Latitude 5440`, ``, ``, `DD/MM`, `DD/MM`, `DD/MM`, ``, `Wiped`, ``, L(`uit portals verwijderd`, `supprimé des portails`)], [7, 9, 11]) }),
        G(`g2`, `IT`, 8, `Herbruikbaar?`, `Réutilisable ?`, { how: H([`Onder garantie en in goede staat → pre-provisioning → "In stock".`, `Sous garantie et en bon état → pre-provisioning → « In stock ».`], [`Anders → uit dienst / recyclage volgens procedure.`, `Sinon → hors service / recyclage selon procédure.`]) }),
        E(`e1`, `IT`, 9, `In stock`, `En stock`),
        E(`e2`, `SYS`, 9, `Uit dienst`, `Hors service`),
      ],
      edges: [[`s`, `w1`], [`w1`, `g1`], [`g1`, `t1`, L(`nee`, `non`)], [`t1`, `t2`], [`t2`, `t3`], [`t3`, `t4`], [`t4`, `t5`], [`t5`, `g2`], [`g2`, `e1`, L(`ja`, `oui`)], [`g2`, `e2`, L(`nee`, `non`)]] },

    /* 5 ------------------------------------------------ ACCOUNT TYPE */
    { id: `bpAcc`, sop: `sop05`, mods: [`Windows Server`, `Cloud`], title: L(`5. Account aanvragen: welk type?`, `5. Demander un compte : quel type ?`),
      desc: L(`Beslisboom voor het juiste accounttype (least privilege) en de levenscyclus.`, `Arbre de décision pour le bon type de compte (moindre privilège) et son cycle de vie.`),
      kpi: L(`0 accounts zonder eigenaar; review 2× per jaar`, `0 compte sans propriétaire ; revue 2×/an`), lanes: [`M`, `IT`, `SYS`],
      nodes: [
        S(`s`, `M`, 0, `Iemand heeft toegang nodig`, `Quelqu'un a besoin d'accès`),
        G(`g1`, `IT`, 1, `Werknemer met bedrijfs-pc?`, `Salarié avec PC société ?`, { how: H([`Ja → standaard werkplek-account (volledige licentie, Hello/badge).`, `Oui → compte poste de travail standard (licence complète, Hello/badge).`], [`Nee → volgende vraag.`, `Non → question suivante.`]) }),
        G(`g2`, `IT`, 2, `Externe, eigen toestel?`, `Externe, propre appareil ?`, { how: H([`Consultant op eigen toestel → licht account (web-apps, MFA met Authenticator).`, `Consultant sur son appareil → compte léger (applis web, MFA avec Authenticator).`], [`Partner met eigen tenant → partner-toegang via zijn eigen MFA.`, `Partenaire avec son propre tenant → accès partenaire via sa propre MFA.`], [`Alleen een Teams/SharePoint-uitnodiging → gastaccount.`, `Juste une invitation Teams/SharePoint → compte invité.`]) }),
        G(`g3`, `IT`, 3, `Gedeeld gebruik (balie)?`, `Usage partagé (accueil) ?`, { how: H([`Generiek account: alleen op een beperkt aantal aangewezen toestellen, met eigenaar.`, `Compte générique : seulement sur un nombre limité d'appareils désignés, avec propriétaire.`]) }),
        T(`t1`, `SYS`, 4, `Aanvraag via catalogus`, `Demande via le catalogue`, { icon: `🎫`, how: H([`Gebruik het juiste catalogusformulier voor het gekozen type; eigenaar en einddatum invullen.`, `Utilise le bon formulaire du catalogue pour le type choisi ; renseigner propriétaire et date de fin.`]) }),
        T(`t2`, `IT`, 5, `MFA + eerste aanmelding`, `MFA + 1re connexion`, { icon: `🔐`, how: H([`MFA-methode laten registreren (Authenticator met phone sign-in of FIDO-sleutel).`, `Faire enregistrer la méthode MFA (Authenticator avec phone sign-in ou clé FIDO).`]) }),
        W(`w1`, `SYS`, 6, `Review 2× per jaar`, `Revue 2×/an`, { how: H([`Admin- en generieke accounts worden twee keer per jaar herzien; rechten weg bij vertrek.`, `Comptes admin et génériques revus deux fois par an ; droits retirés au départ.`]) }),
        E(`e`, `SYS`, 7, `Actief en beheerd`, `Actif et géré`),
      ],
      edges: [[`s`, `g1`], [`g1`, `t1`, L(`ja`, `oui`)], [`g1`, `g2`, L(`nee`, `non`)], [`g2`, `t1`, L(`ja`, `oui`)], [`g2`, `g3`, L(`nee`, `non`)], [`g3`, `t1`], [`t1`, `t2`], [`t2`, `w1`], [`w1`, `e`]] },

    /* 6 ------------------------------------------------ INCIDENT LIFECYCLE (generic + auth) */
    { id: `bpInc`, sop: `sop11`, mods: [`CCST`], title: L(`6. Incident: van melding tot sluiting`, `6. Incident : du signalement à la clôture`),
      desc: L(`Het basisproces voor elk incident, met de juiste statussen, afspraak en escalatie.`, `Le processus de base de tout incident, avec les bons statuts, rendez-vous et escalade.`),
      kpi: L(`% met afspraak < 2 werkdagen; % Pending User`, `% avec RDV < 2 jours ; % Pending User`), lanes: [`U`, `SD`, `IT`, `NET`],
      nodes: [
        S(`s`, `U`, 0, `Gebruiker meldt probleem`, `L'utilisateur signale`),
        T(`t1`, `SD`, 1, `INC + toewijzing`, `INC + assignation`, { icon: `🎫`, how: H([`Controleer categorie, configuratie-item, prioriteit en groep.`, `Vérifie catégorie, élément de configuration, priorité et groupe.`]), screen: SNOW(`INC0000000`, [[`Caller`, `…`], [`Configuration item`, `S - LAPTOP`, 1], [`Priority`, `4 - Low`], [`State`, `Active`, 1], [`Assignment group`, `ONSITE …`], [`Short description`, L(`Laptop start niet`, `Le PC ne démarre pas`)]], [`Assign to me`, `Update`]) }),
        T(`t2`, `IT`, 2, `Contact < 1 werkdag`, `Contact < 1 jour`, { icon: `📞`, how: H([`Bel/Teams de gebruiker, vraag scope (alleen jij?), foutmelding, sinds wanneer.`, `Appelle l'utilisateur, demande la portée (seulement toi ?), le message d'erreur, depuis quand.`], [`Plan een afspraak indien onsite nodig; noteer ze in het ticket.`, `Planifie un RDV si besoin sur site ; note-le dans le ticket.`]) }),
        G(`g1`, `IT`, 3, `Veel gebruikers?`, `Beaucoup d'utilisateurs ?`, { how: H([`Ja → major incident (5 velden: site, locatie, aantal gebruikers, impact, details).`, `Oui → incident majeur (5 champs : site, lieu, nb d'utilisateurs, impact, détails).`]) }),
        T(`t3`, `NET`, 4, `Major incident / escalatie`, `Incident majeur / escalade`, { icon: `🚨`, how: H([`Eén parent-incident, andere tickets koppelen, gebruikers informeren.`, `Un incident parent, lier les autres tickets, informer les utilisateurs.`]) }),
        T(`t4`, `IT`, 4, `Diagnose + oplossen`, `Diagnostic + résolution`, { icon: `🛠️`, how: H([`Volg de probleemfiche (bibliotheek). Noteer wat je testte en het resultaat.`, `Suis la fiche problème (bibliothèque). Note ce que tu as testé et le résultat.`]) }),
        G(`g2`, `IT`, 5, `Wacht op gebruiker?`, `Attente utilisateur ?`, { how: H([`Ja → Pending User met notitie + datum. 3 contactpogingen op 3 dagen, dan sluiten met uitleg.`, `Oui → Pending User avec note + date. 3 tentatives sur 3 jours, puis clôture avec explication.`]) }),
        W(`w1`, `SD`, 6, `Pending User (max 3 contacten)`, `Pending User (3 contacts max)`),
        T(`t5`, `IT`, 7, `Oplossing + sluiten`, `Solution + clôture`, { icon: `✅`, how: H([`Schrijf de oplossing in gewone taal; check met de gebruiker; Resolved.`, `Écris la solution en langage clair ; vérifie avec l'utilisateur ; Resolved.`]), screen: SNOW(`INC0000000`, [[`State`, `Resolved`, 1], [`Resolution code`, `Solved (permanently)`], [`Resolution notes`, L(`WMI hersteld, pin opnieuw ingesteld, getest met gebruiker.`, `WMI réparé, PIN redéfini, testé avec l'utilisateur.`), 1]], [`Resolve`]) }),
        E(`e`, `U`, 8, `Opgelost`, `Résolu`),
      ],
      edges: [[`s`, `t1`], [`t1`, `t2`], [`t2`, `g1`], [`g1`, `t3`, L(`ja`, `oui`)], [`g1`, `t4`, L(`nee`, `non`)], [`t4`, `g2`], [`g2`, `w1`, L(`ja`, `oui`)], [`g2`, `t5`, L(`nee`, `non`)], [`w1`, `t5`], [`t5`, `e`]] },

    /* 6b ------------------------------------------------ AUTHENTICATION */
    { id: `bpAuth`, sop: `sop06`, mods: [`Windows Client`, `Cloud`, `CCST`], title: L(`7. Aanmeldprobleem (Hello / MFA / wachtwoord)`, `7. Problème de connexion (Hello / MFA / mot de passe)`),
      desc: L(`Eerst identiteit, dan het juiste spoor: account, MFA-methode of toestel.`, `D'abord l'identité, puis la bonne piste : compte, méthode MFA ou appareil.`),
      kpi: L(`% opgelost bij eerste contact`, `% résolu au premier contact`), lanes: [`U`, `IT`, `SYS`, `SEC`],
      nodes: [
        S(`s`, `U`, 0, `Kan niet aanmelden`, `Impossible de se connecter`),
        T(`t1`, `IT`, 1, `Identiteit + foutmelding`, `Identité + message d'erreur`, { icon: `🪪`, how: H([`Identiteit controleren volgens procedure. Foutmelding en tijdstip noteren.`, `Vérifier l'identité selon la procédure. Noter le message et l'heure.`]) }),
        G(`g1`, `IT`, 2, `Account of toestel?`, `Compte ou appareil ?`, { how: H([`Werkt het op een ander toestel/web? Ja → toestel (Hello, TPM, tijd). Nee → account/MFA.`, `Ça marche sur un autre appareil/web ? Oui → appareil (Hello, TPM, heure). Non → compte/MFA.`]) }),
        T(`t2`, `SYS`, 3, `Account: vergrendeld, verlopen, MFA`, `Compte : verrouillé, expiré, MFA`, { icon: `👤`, how: H([`Entra ID → gebruiker: account actief? Aanmeldlogboek: foutcode (bv. MFA geweigerd, verkeerd wachtwoord).`, `Entra ID → utilisateur : compte actif ? Journal de connexion : code d'erreur (ex. MFA refusée, mauvais mot de passe).`], [`Nieuwe telefoon: MFA-methode opnieuw laten registreren volgens procedure.`, `Nouveau téléphone : faire réenregistrer la méthode MFA selon la procédure.`]), screen: { app: `Entra admin center – Sign-in logs`, kind: `grid`, head: [L(`Datum`, `Date`), L(`Applicatie`, `Application`), `Status`, L(`Foutcode`, `Code d'erreur`), L(`Reden`, `Raison`)], rows: [[`DD/MM 08:12`, `Windows Sign In`, `Failure`, `50074`, L(`Sterke authenticatie vereist`, `Authentification forte requise`)], [`DD/MM 08:14`, `Office 365`, `Failure`, `500121`, L(`MFA niet voltooid`, `MFA non terminée`)]], hl: [2, 3] } }),
        T(`t3`, `IT`, 3, `Toestel: Hello-pin, tijd, TPM`, `Appareil : PIN Hello, heure, TPM`, { icon: `💻`, how: H([`Aanmelden met wachtwoord, Hello-pin opnieuw instellen; datum/tijd controleren; dsregcmd /status (AzureAdJoined = YES).`, `Connexion par mot de passe, redéfinir le PIN Hello ; vérifier date/heure ; dsregcmd /status (AzureAdJoined = YES).`]), screen: { app: `Terminal`, kind: `term`, lines: [`> dsregcmd /status`, `  AzureAdJoined : YES`, `  AzureAdPrt    : NO   <- token ontbreekt`, `> klist purge  (+ opnieuw aanmelden)`] } }),
        G(`g2`, `IT`, 4, `Verdacht (onbekende MFA-push)?`, `Suspect (push MFA inconnue) ?`),
        T(`t4`, `SEC`, 5, `Melden aan SOC`, `Signaler au SOC`, { icon: `🚨`, how: H([`Onverwachte MFA-verzoeken = mogelijk gelekt wachtwoord: wachtwoord laten wijzigen en melden (SOP-12).`, `Demandes MFA inattendues = mot de passe peut-être compromis : faire changer et signaler (SOP-12).`]) }),
        E(`e`, `U`, 6, `Aangemeld`, `Connecté`),
      ],
      edges: [[`s`, `t1`], [`t1`, `g1`], [`g1`, `t2`, L(`account`, `compte`)], [`g1`, `t3`, L(`toestel`, `appareil`)], [`t2`, `g2`], [`t3`, `g2`], [`g2`, `t4`, L(`ja`, `oui`)], [`g2`, `e`, L(`nee`, `non`)], [`t4`, `e`]] },

    /* 7 ------------------------------------------------ BITLOCKER */
    { id: `bpBit`, sop: `sop07`, mods: [`Windows Client`, `CCST`], title: L(`8. BitLocker: pin of herstelsleutel`, `8. BitLocker : PIN ou clé de récupération`),
      desc: L(`Veilig een herstelsleutel geven of de pin-lus (WMI) herstellen.`, `Donner une clé de récupération en sécurité ou réparer la boucle PIN (WMI).`),
      kpi: L(`0 sleutels zonder identiteitscheck`, `0 clé sans vérification d'identité`), lanes: [`U`, `IT`, `SYS`],
      nodes: [
        S(`s`, `U`, 0, `Herstelscherm of pin-lus`, `Récupération ou boucle PIN`),
        T(`t1`, `IT`, 1, `Identiteit verifiëren`, `Vérifier l'identité`, { icon: `🪪`, how: H([`Volgens procedure (badge/ID ter plaatse, terugbellen op gekend nummer).`, `Selon la procédure (badge/ID sur place, rappel sur numéro connu).`]), risk: L(`Nooit een sleutel op basis van alleen een telefoontje.`, `Jamais de clé sur base d'un simple appel.`) }),
        G(`g1`, `IT`, 2, `Herstelscherm of pin-lus?`, `Récupération ou boucle PIN ?`),
        T(`t2`, `SYS`, 3, `Sleutel opzoeken (sleutel-ID)`, `Chercher la clé (ID)`, { icon: `🔑`, how: H([`Entra ID / Intune → toestel → BitLocker keys; vergelijk de eerste 8 tekens van het sleutel-ID.`, `Entra ID / Intune → appareil → BitLocker keys ; compare les 8 premiers caractères de l'ID.`]), screen: { app: `Entra admin center – Device – BitLocker keys`, fields: [[`Key ID`, `1A2B3C4D-…`, 1], [`Recovery key`, `•••••• – •••••• – …`], [`Drive type`, `OS drive`]], buttons: [`Show recovery key`] } }),
        T(`t3`, `IT`, 3, `WMI herstellen (admin)`, `Réparer WMI (admin)`, { icon: `🧰`, how: H([`Controleer de repository, voer het herstelscript als admin uit, herstart.`, `Vérifie le référentiel, exécute le script de réparation en admin, redémarre.`]), screen: { app: L(`Terminal (admin)`, `Terminal (admin)`), kind: `term`, lines: [`> manage-bde -status C:`, `  Protection Status: Protection On`, `> winmgmt /verifyrepository`, `  WMI repository is inconsistent`, `> winmgmt /salvagerepository`, `  WMI repository has been salvaged`] } }),
        T(`t4`, `U`, 4, `Nieuwe pin instellen`, `Définir un nouveau PIN`, { icon: `🔐` }),
        T(`t5`, `SYS`, 5, `Sleutel-back-up controleren`, `Vérifier la sauvegarde de la clé`, { icon: `☁️`, how: H([`Controleer dat de (nieuwe) herstelsleutel in Entra ID staat.`, `Vérifie que la (nouvelle) clé est dans Entra ID.`]) }),
        E(`e`, `U`, 6, `Werkt weer`, `Fonctionne`),
      ],
      edges: [[`s`, `t1`], [`t1`, `g1`], [`g1`, `t2`, L(`herstel`, `récup.`)], [`g1`, `t3`, L(`pin-lus`, `boucle`)], [`t2`, `t4`], [`t3`, `t4`], [`t4`, `t5`], [`t5`, `e`]] },

    /* 8 ------------------------------------------------ ZSCALER / NETWORK */
    { id: `bpNet`, sop: `sop08`, mods: [`Network Essentials`, `Firewall`], title: L(`9. Netwerk / Zscaler: laag per laag`, `9. Réseau / Zscaler : couche par couche`),
      desc: L(`OSI-gebaseerde diagnose: van kabel tot applicatie, met escalatie op het juiste moment.`, `Diagnostic basé sur OSI : du câble à l'application, avec escalade au bon moment.`),
      kpi: L(`Escalaties met volledige info (100%)`, `Escalades avec infos complètes (100 %)`), lanes: [`U`, `IT`, `NET`],
      nodes: [
        S(`s`, `U`, 0, `Geen netwerk / app onbereikbaar`, `Pas de réseau / app injoignable`),
        T(`t1`, `IT`, 1, `Fysiek + IP`, `Physique + IP`, { icon: `🔌`, how: H([`Kabel, poort, lampjes; ipconfig /all (169.254 = geen DHCP).`, `Câble, prise, voyants ; ipconfig /all (169.254 = pas de DHCP).`]), screen: { app: `Terminal`, kind: `term`, lines: [`> ipconfig /all`, `  IPv4 Address . . : 169.254.12.7`, `> ipconfig /release && ipconfig /renew`, `> ping <gateway>`] } }),
        T(`t2`, `IT`, 2, `DNS + Zscaler-status`, `DNS + état Zscaler`, { icon: `🌐`, how: H([`nslookup; Zscaler: ZIA (internet) en ZPA (interne apps) apart bekijken; datum/tijd.`, `nslookup ; Zscaler : ZIA (internet) et ZPA (apps internes) séparément ; date/heure.`]) }),
        G(`g1`, `IT`, 3, `Lokaal opgelost?`, `Résolu localement ?`),
        T(`t3`, `IT`, 4, `Logs + gegevens verzamelen`, `Collecter logs + infos`, { icon: `📋`, how: H([`Export Zscaler-logs, locatie, wandcontact, MAC-adres, aantal getroffen gebruikers.`, `Export des logs Zscaler, lieu, prise murale, adresse MAC, nombre d'utilisateurs touchés.`]) }),
        T(`t4`, `NET`, 5, `Netwerkteam / major incident`, `Équipe réseau / incident majeur`, { icon: `🚨` }),
        E(`e`, `U`, 6, `Verbonden`, `Connecté`),
      ],
      edges: [[`s`, `t1`], [`t1`, `t2`], [`t2`, `g1`], [`g1`, `e`, L(`ja`, `oui`)], [`g1`, `t3`, L(`nee`, `non`)], [`t3`, `t4`], [`t4`, `e`]] },

    /* 9 ------------------------------------------------ PRINT */
    { id: `bpPrint`, sop: `sop09`, mods: [`Windows Client`, `Network Essentials`], title: L(`10. Printen: job komt niet aan`, `10. Impression : le job n'arrive pas`),
      desc: L(`Eerst isoleren (printer of gebruiker), dan het juiste spoor volgen.`, `Isoler d'abord (imprimante ou utilisateur), puis suivre la bonne piste.`),
      kpi: L(`Printtickets per maand (trend)`, `Tickets impression par mois (tendance)`), lanes: [`U`, `IT`, `V`],
      nodes: [
        S(`s`, `U`, 0, `Afdruk komt niet`, `Rien ne sort`),
        G(`g1`, `IT`, 1, `Werkt het voor collega's?`, `Ça marche pour les collègues ?`),
        T(`t1`, `IT`, 2, `Gebruiker: client, badge, wachtrij`, `Utilisateur : client, badge, file`, { icon: `🖨️`, how: H([`Printclient aangemeld? Badge gekoppeld? Spooler herstarten, wachtrij leeg.`, `Client connecté ? Badge associé ? Redémarrer le spouleur, vider la file.`]) }),
        T(`t2`, `IT`, 2, `Printer: offline, papier, toner, code`, `Imprimante : hors ligne, papier, toner, code`, { icon: `🧾`, how: H([`Foutcode noteren; verbruiksgoederen bijvullen indien voorzien.`, `Noter le code d'erreur ; recharger les consommables si prévu.`]) }),
        T(`t3`, `V`, 3, `Printerleverancier`, `Fournisseur imprimantes`, { icon: `🚚`, how: H([`Ticket met printerlocatie, model, foutcode.`, `Ticket avec lieu, modèle, code d'erreur.`]) }),
        E(`e`, `U`, 4, `Afgedrukt`, `Imprimé`),
      ],
      edges: [[`s`, `g1`], [`g1`, `t1`, L(`ja`, `oui`)], [`g1`, `t2`, L(`nee`, `non`)], [`t1`, `e`], [`t2`, `t3`], [`t3`, `e`]] },

    /* 10 ------------------------------------------------ HARDWARE / RMA */
    { id: `bpRma`, sop: `sop10`, mods: [`Windows Client`], title: L(`11. Hardware defect → reparatie (RMA)`, `11. Matériel défectueux → réparation (RMA)`),
      desc: L(`Diagnose, garantie, leentoestel en opvolging tot het toestel terug is.`, `Diagnostic, garantie, appareil de prêt et suivi jusqu'au retour.`),
      kpi: L(`Doorlooptijd RMA (dagen)`, `Délai RMA (jours)`), lanes: [`U`, `IT`, `M`, `V`],
      nodes: [
        S(`s`, `U`, 0, `Defect gemeld`, `Panne signalée`),
        T(`t1`, `IT`, 1, `Diagnose fabrikant`, `Diagnostic fabricant`, { icon: `🩺`, how: H([`Opstarten met diagnose (bv. F12 → Diagnostics); foutcode noteren.`, `Démarrer avec le diagnostic (ex. F12 → Diagnostics) ; noter le code.`]) }),
        G(`g1`, `IT`, 2, `Onder garantie?`, `Sous garantie ?`),
        T(`t2`, `U`, 3, `Leentoestel`, `Appareil de prêt`, { icon: `💻`, how: H([`Data veilig via OneDrive; leentoestel via SOP-13.`, `Données sécurisées via OneDrive ; prêt via SOP-13.`]) }),
        T(`t3`, `V`, 4, `RMA / interventie`, `RMA / intervention`, { icon: `🔧`, how: H([`Aanvraag met serienummer + diagnosecode; onderdeel of technieker.`, `Demande avec numéro de série + code ; pièce ou technicien.`]) }),
        T(`t4`, `IT`, 5, `Notitie in inventaris`, `Note dans l'inventaire`, { icon: `🗂️`, how: H([`Notities: wat vervangen werd + datum (bv. moederbord, scherm).`, `Notes : pièce remplacée + date (ex. carte mère, écran).`]) }),
        T(`t5`, `M`, 3, `Goedkeuring manager`, `Approbation manager`, { how: H([`Buiten garantie of opzettelijke schade → manager beslist.`, `Hors garantie ou dommage volontaire → décision du manager.`]) }),
        E(`e`, `U`, 6, `Toestel terug`, `Appareil rendu`),
      ],
      edges: [[`s`, `t1`], [`t1`, `g1`], [`g1`, `t2`, L(`ja`, `oui`)], [`g1`, `t5`, L(`nee`, `non`)], [`t5`, `t3`], [`t2`, `t3`], [`t3`, `t4`], [`t4`, `e`]] },

    /* 11 ------------------------------------------------ PHISHING */
    { id: `bpPhish`, sop: `sop12`, mods: [`CCST`, `Firewall`], title: L(`12. Phishing / verdachte activiteit`, `12. Phishing / activité suspecte`),
      desc: L(`Snel en zonder schuld melden; jij bewaart bewijs, het SOC beslist.`, `Signaler vite et sans reproche ; tu conserves les preuves, le SOC décide.`),
      kpi: L(`Tijd tot melding SOC (min)`, `Délai jusqu'au SOC (min)`), lanes: [`U`, `IT`, `SEC`],
      nodes: [
        S(`s`, `U`, 0, `Verdachte mail / klik`, `Mail suspect / clic`),
        T(`t1`, `U`, 1, `Melden via meldknop`, `Signaler via le bouton`, { icon: `📣` }),
        G(`g1`, `IT`, 2, `Gegevens ingegeven / bijlage open?`, `Identifiants saisis / PJ ouverte ?`),
        T(`t2`, `IT`, 3, `Wachtwoord + sessies, toestel isoleren`, `Mot de passe + sessions, isoler`, { icon: `🛡️`, how: H([`Wachtwoord laten wijzigen, sessies intrekken; bij malwarevermoeden netwerk los.`, `Faire changer le mot de passe, révoquer les sessions ; si malware suspecté, déconnecter.`]) }),
        T(`t3`, `SEC`, 4, `SOC-analyse en beslissing`, `Analyse et décision du SOC`, { icon: `🔍` }),
        E(`e`, `SEC`, 5, `Afgehandeld + les`, `Traité + leçon`),
      ],
      edges: [[`s`, `t1`], [`t1`, `g1`], [`g1`, `t2`, L(`ja`, `oui`)], [`g1`, `t3`, L(`nee`, `non`)], [`t2`, `t3`], [`t3`, `e`]] },

    /* 12 ------------------------------------------------ LOAN */
    { id: `bpLoan`, sop: `sop13`, mods: [`Windows Client`], title: L(`13. Leenlaptop / extra materiaal`, `13. PC de prêt / matériel supplémentaire`),
      desc: L(`Uitlenen met einddatum en terugname met controle.`, `Prêter avec date de fin et reprendre avec contrôle.`),
      kpi: L(`% leentoestellen op tijd terug`, `% prêts rendus à temps`), lanes: [`U`, `SD`, `IT`],
      nodes: [
        S(`s`, `U`, 0, `Aanvraag (RITM)`, `Demande (RITM)`),
        T(`t1`, `SD`, 1, `Goedkeuring + taak`, `Approbation + tâche`, { icon: `🎫` }),
        T(`t2`, `IT`, 2, `Toestel klaarzetten + einddatum`, `Préparer + date de fin`, { icon: `💻`, how: H([`Inventaris: Status = Reserved/Loan, einddatum in notitie.`, `Inventaire : statut = Reserved/Loan, date de fin en note.`]) }),
        W(`w1`, `IT`, 3, `Einddatum`, `Date de fin`),
        T(`t3`, `U`, 4, `Terugbrengen + formulier`, `Rendre + formulaire`, { icon: `📝` }),
        T(`t4`, `IT`, 5, `Controle → SOP-04`, `Contrôle → SOP-04`, { icon: `📦` }),
        E(`e`, `IT`, 6, `Terug in stock`, `En stock`),
      ],
      edges: [[`s`, `t1`], [`t1`, `t2`], [`t2`, `w1`], [`w1`, `t3`], [`t3`, `t4`], [`t4`, `e`]] },

    /* 13 ------------------------------------------------ DESK AUDIT */
    { id: `bpDesk`, sop: `sop14`, mods: [`Windows Client`, `Network Essentials`], title: L(`14. Werkplekcontrole (dock + schermen)`, `14. Contrôle des postes (dock + écrans)`),
      desc: L(`Preventief: elke werkplek controleren, firmware bijwerken en registreren. Minder schermtickets.`, `Préventif : contrôler chaque poste, mettre à jour le firmware et enregistrer. Moins de tickets écran.`),
      kpi: L(`% docks met actuele firmware`, `% docks avec firmware à jour`), lanes: [`IT`, `V`],
      nodes: [
        S(`s`, `IT`, 0, `Ronde per verdieping`, `Tournée par étage`),
        T(`t1`, `IT`, 1, `Dock + schermen registreren`, `Enregistrer dock + écrans`, { icon: `🖥️`, how: H([`Per bureaulocatie: serienummer/model dock, garantie, 2 schermen.`, `Par emplacement : numéro/modèle du dock, garantie, 2 écrans.`]), screen: { app: L(`Excel – werkplekinventaris`, `Excel – inventaire des postes`), kind: `grid`, head: [L(`Locatie`, `Emplacement`), L(`Dock SN`, `SN dock`), L(`Model`, `Modèle`), `Firmware`, L(`Scherm 1`, `Écran 1`), L(`Scherm 2`, `Écran 2`), L(`Probleem`, `Problème`), L(`Actie`, `Action`)], rows: [[`1.ZONE.001`, `XXXXXXX`, `WD19S`, `01.00.25`, `P2217H`, `P2217H`, L(`firmware verouderd`, `firmware obsolète`), L(`bijgewerkt`, `mis à jour`)]], hl: [3, 6, 7] } }),
        G(`g1`, `IT`, 2, `Firmware actueel?`, `Firmware à jour ?`),
        T(`t2`, `IT`, 3, `Firmware bijwerken`, `Mettre à jour le firmware`, { icon: `⬆️`, how: H([`Met de updatetool van de fabrikant; test beide schermen.`, `Avec l'outil du fabricant ; tester les deux écrans.`]) }),
        G(`g2`, `IT`, 4, `Defect (warmte, kabel)?`, `Défaut (chauffe, câble) ?`),
        T(`t3`, `V`, 5, `Vervangen / RMA`, `Remplacer / RMA`, { icon: `🔧` }),
        T(`t4`, `IT`, 6, `Probleem + actie noteren`, `Noter problème + action`, { icon: `🗂️` }),
        E(`e`, `IT`, 7, `Werkplek OK`, `Poste OK`),
      ],
      edges: [[`s`, `t1`], [`t1`, `g1`], [`g1`, `g2`, L(`ja`, `oui`)], [`g1`, `t2`, L(`nee`, `non`)], [`t2`, `g2`], [`g2`, `t3`, L(`ja`, `oui`)], [`g2`, `t4`, L(`nee`, `non`)], [`t3`, `t4`], [`t4`, `e`]] },
  ];

  const bpmnSec = {
    id: `bpmn`, icon: `🧭`, title: L(`Procesmodellen (BPMN, interactief)`, `Modèles de processus (BPMN, interactifs)`),
    blocks: [
      { type: `prose`, text: L(
        `<p>Elk protocol als BPMN-diagram met <b>swimlanes</b> (wie), <b>taken</b> (wat), <b>beslissingen</b> (ruit) en <b>wachttijden</b> (klok). Klik op een stap voor de werkwijze, een <b>nagebouwd voorbeeldscherm</b>, het document of veld dat je bijwerkt en het risico. Vink stappen af om te oefenen. Het overzicht hieronder toont de levenscyclus van een werkplek.</p>`,
        `<p>Chaque protocole en diagramme BPMN avec <b>couloirs</b> (qui), <b>tâches</b> (quoi), <b>décisions</b> (losange) et <b>délais</b> (horloge). Clique sur une étape pour la méthode, un <b>écran d'exemple reconstitué</b>, le document ou champ à mettre à jour et le risque. Coche les étapes pour t'entraîner. La vue ci-dessous montre le cycle de vie d'un poste.</p>`) },
      { type: `callout`, kind: `info`, text: L(
        `<b>Downloaden:</b> <a href="docs/protocollen-nl.pdf" download>alle protocollen + diagrammen (PDF, NL)</a> · <a href="docs/protocollen-fr.pdf" download>version FR</a> · of <a href="?print=bpmn,protocollen&lang=nl">druk de actuele versie af</a> (alle stappen open).`,
        `<b>Télécharger :</b> <a href="docs/protocollen-fr.pdf" download>tous les protocoles + diagrammes (PDF, FR)</a> · <a href="docs/protocollen-nl.pdf" download>versie NL</a> · ou <a href="?print=bpmn,protocollen&lang=fr">imprimer la version actuelle</a> (toutes les étapes ouvertes).`) },
      { type: `bpmn`, lanes: LANES, items,
        map: [
          { to: `bpOn`, title: L(`Aanvraag & onboarding`, `Demande & onboarding`), text: L(`RITM, voorbereiding, dag 1`, `RITM, préparation, jour 1`) },
          { to: `bpInc`, title: L(`Gebruik & support`, `Utilisation & support`), text: L(`incidenten, printen, netwerk`, `incidents, impression, réseau`) },
          { to: `bpSwap`, title: L(`Vervanging / refresh`, `Remplacement / refresh`), text: L(`swap, RMA, lening`, `swap, RMA, prêt`) },
          { to: `bpOff`, title: L(`Offboarding`, `Offboarding`), text: L(`account, materiaal terug`, `compte, retour matériel`) },
          { to: `bpWipe`, title: L(`Quarantaine & wipe`, `Quarantaine & wipe`), text: L(`opruimen, hergebruik`, `nettoyage, réemploi`) },
        ] },
    ],
  };

  /* SOP-14 toevoegen aan de protocollen */
  for (const s of C.sections) for (const b of s.blocks) if (b.type === `sops` && !b.items.some((x) => x.id === `sop14`)) b.items.push({
    id: `sop14`, title: L(`SOP-14 · Werkplekcontrole (dock en schermen)`, `SOP-14 · Contrôle des postes (dock et écrans)`),
    trigger: L(`Maandelijkse ronde per verdieping, of na een golf schermtickets.`, `Tournée mensuelle par étage, ou après une vague de tickets écran.`),
    roles: L(`Onsite IT (R/A), leverancier (vervanging).`, `IT sur site (R/A), fournisseur (remplacement).`),
    before: L(`Werkplekinventaris (Excel), updatetool van de fabrikant, reservekabels.`, `Inventaire des postes (Excel), outil de mise à jour du fabricant, câbles de réserve.`),
    steps: [L(`Locatie, dock en 2 schermen registreren (serienummer, model, garantie).`, `Enregistrer emplacement, dock et 2 écrans (numéro, modèle, garantie).`),
      L(`Firmware van het dock controleren en bijwerken.`, `Vérifier et mettre à jour le firmware du dock.`),
      L(`Beide schermen testen (resolutie, flikkeren).`, `Tester les deux écrans (résolution, scintillement).`),
      L(`Defect (warmte, kabel, ontbrekend dock): vervangen of RMA.`, `Défaut (chauffe, câble, dock manquant) : remplacer ou RMA.`),
      L(`Probleem + actie + datum + technieker noteren.`, `Noter problème + action + date + technicien.`)],
    done: L(`Elke werkplek van de verdieping staat in de inventaris met datum en status OK.`, `Chaque poste de l'étage est dans l'inventaire avec date et statut OK.`),
    pitfalls: [L(`Firmware updaten terwijl de gebruiker werkt (schermen vallen weg).`, `Mettre à jour pendant que l'utilisateur travaille (écrans coupés).`), L(`Alleen "ok" noteren zonder firmwareversie.`, `Noter seulement « ok » sans version du firmware.`)],
    escalate: L(`Meerdere defecte docks van hetzelfde model: leverancier/werkplekbeheer (mogelijk reeksprobleem).`, `Plusieurs docks défectueux du même modèle : fournisseur/gestion des postes (problème de série possible).`),
    kpi: L(`% docks met actuele firmware; schermtickets per maand.`, `% docks avec firmware à jour ; tickets écran par mois.`),
    intec: L(`Windows Client (drivers/firmware), Network Essentials (USB-C/Thunderbolt, netwerk via dock).`, `Windows Client (pilotes/firmware), Network Essentials (USB-C/Thunderbolt, réseau via dock).`),
  });

  const i = C.sections.findIndex((s) => s.id === `protocollen`);
  C.sections.splice(i < 0 ? C.sections.length : i + 1, 0, bpmnSec);
})();

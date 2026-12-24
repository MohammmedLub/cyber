/*
 * Inhoud / Contenu — TotalEnergies × INTEC Cybersecurity Engineer
 * Elke tekst bestaat in het Nederlands (nl) en het Frans (fr).
 * Chaque texte existe en néerlandais (nl) et en français (fr).
 *
 * PRIVACY: alleen publieke bedrijfsinformatie en geanonimiseerde eigen ervaring.
 * Geen namen, e-mailadressen, toestelnummers, interne links of telefoonnummers.
 */
const L = (nl, fr) => ({ nl, fr });

window.CONTENT = {
  meta: {
    author: `Mohammed Lubbad`,
    updated: `2026-12`,
    repo: `https://github.com/MohammmedLub/cyber/tree/main/TOTALENERGIES-INTEC`,
  },

  ui: {
    nl: {
      title: `TotalEnergies × INTEC`,
      subtitle: `Het bedrijf, de systemen, de problemen, de mensen en de skills: gekoppeld aan mijn opleiding Cybersecurity Engineer`,
      disclaimer: `Persoonlijk leerproject. Niet verbonden aan of goedgekeurd door TotalEnergies of INTEC BRUSSEL. Bevat alleen publieke informatie en geanonimiseerde eigen ervaring.`,
      menu: `Inhoud`,
      lang: `FR`,
      langLabel: `Passer en français`,
      print: `Afdrukken`,
      search: `Zoek een term…`,
      symptom: `Symptoom`,
      diagnose: `Diagnose`,
      fix: `Oplossing`,
      escalate: `Escaleren als…`,
      intecLink: `Link met INTEC`,
      lesson: `Wat ik leerde`,
      levels: [`Nog niet`, `Basis`, `Met hulp`, `Zelfstandig`, `Kan het uitleggen`],
      progress: `Mijn voortgang`,
      reset: `Wissen`,
      export: `Exporteren (JSON)`,
      done: `klaar`,
      week: `Week`,
      saved: `Wordt lokaal bewaard in deze browser.`,
      sources: `Bronnen`,
      updated: `Laatst bijgewerkt`,
      top: `Naar boven`,
      noResults: `Geen resultaten.`,
      star: { s: `Situatie`, t: `Taak`, a: `Actie`, r: `Resultaat` },
    },
    fr: {
      title: `TotalEnergies × INTEC`,
      subtitle: `L'entreprise, les systèmes, les problèmes, les personnes et les compétences, reliés à ma formation Cybersecurity Engineer`,
      disclaimer: `Projet d'apprentissage personnel. Non affilié à TotalEnergies ni à INTEC BRUSSEL, ni approuvé par eux. Contient uniquement des informations publiques et mon expérience anonymisée.`,
      menu: `Sommaire`,
      lang: `NL`,
      langLabel: `Naar het Nederlands`,
      print: `Imprimer`,
      search: `Chercher un terme…`,
      symptom: `Symptôme`,
      diagnose: `Diagnostic`,
      fix: `Solution`,
      escalate: `Escalader si…`,
      intecLink: `Lien avec INTEC`,
      lesson: `Ce que j'ai appris`,
      levels: [`Pas encore`, `Notions`, `Avec aide`, `Autonome`, `Peut l'expliquer`],
      progress: `Ma progression`,
      reset: `Effacer`,
      export: `Exporter (JSON)`,
      done: `terminé`,
      week: `Semaine`,
      saved: `Enregistré localement dans ce navigateur.`,
      sources: `Sources`,
      updated: `Dernière mise à jour`,
      top: `Haut de page`,
      noResults: `Aucun résultat.`,
      star: { s: `Situation`, t: `Tâche`, a: `Action`, r: `Résultat` },
    },
  },

  sections: [
    /* ------------------------------------------------------------ 1 */
    {
      id: `start`,
      icon: `◎`,
      title: L(`Start`, `Accueil`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<p>Ik werk als <strong>Local IT / on-site support</strong> bij TotalEnergies in België (extern, via een IT-dienstverlener) en volg tegelijk de opleiding <strong>Cybersecurity Engineer</strong> bij INTEC BRUSSEL.</p>
             <p>Dit project verbindt die twee werelden. Bij INTEC leer ik de technische mechanismen op één computer of in een labo. In een groot bedrijf worden dezelfde principes toegepast op <em>duizenden</em> medewerkers, toestellen en applicaties, met centraal beheer, automatisering en risicocontrole.</p>
             <p>Voor elk onderdeel van het bedrijf beantwoord ik vijf vragen: <strong>wat doet het bedrijf, welke systemen, welke problemen, welke mensen en welke skills heb ik nodig?</strong></p>`,
            `<p>Je travaille comme <strong>Local IT / support sur site</strong> chez TotalEnergies en Belgique (en externe, via un prestataire IT) et je suis en parallèle la formation <strong>Cybersecurity Engineer</strong> chez INTEC BRUSSEL.</p>
             <p>Ce projet relie ces deux mondes. Chez INTEC, j'apprends les mécanismes techniques sur un ordinateur ou dans un labo. Dans une grande entreprise, on applique les mêmes principes à des <em>milliers</em> de collaborateurs, d'appareils et d'applications, avec une gestion centralisée, de l'automatisation et un contrôle des risques.</p>
             <p>Pour chaque partie de l'entreprise, je réponds à cinq questions : <strong>que fait l'entreprise, quels systèmes, quels problèmes, quelles personnes et de quelles compétences ai-je besoin ?</strong></p>`
          ),
        },
        {
          type: `cards`,
          items: [
            { title: L(`1 · Het bedrijf`, `1 · L'entreprise`), text: L(`Activiteiten, producten en de Belgische sites.`, `Activités, produits et sites belges.`), link: `bedrijf` },
            { title: L(`2 · Systemen`, `2 · Systèmes`), text: L(`Het IT-landschap van de werkplek: identiteit, toestellen, netwerk, tickets.`, `Le paysage IT du poste de travail : identité, appareils, réseau, tickets.`), link: `it` },
            { title: L(`Oefen: virtuele IT-werkplek`, `Entraînement : bureau IT virtuel`), text: L(`Begin bij het bedrijf: 10 afdelingen, hun werk, hun programma’s en wat er misgaat. Daarna een nagebootste IT-desktop: open tickets, chat met de gebruiker, kijk op zijn laptop en los 17 problemen op in Entra ID, Intune en de CMDB. Met hulp per stap en score (EN/FR/NL/AR).`, `Commence par l’entreprise : 10 départements, leur travail, leurs programmes et ce qui tombe en panne. Puis un bureau IT simulé : ouvre les tickets, discute avec l’utilisateur, regarde son portable et résous 17 problèmes dans Entra ID, Intune et la CMDB. Avec aide pas à pas et score (EN/FR/NL/AR).`), href: `workplace/index.html` },
            { title: L(`Kaart: hoe alles samenhangt`, `Carte : comment tout est relié`), text: L(`Klik op een toestel of dienst: wat gaat stuk, wie lost het op, wat merkt het bedrijf. Met 5 cases, scherm per scherm (NL/FR/EN).`, `Clique sur un appareil ou un service : ce qui tombe en panne, qui répare, l'effet métier. Avec 5 cas, écran par écran (NL/FR/EN).`), href: `it-map.html` },
            { title: L(`3 · Problemen`, `3 · Problèmes`), text: L(`Echte (geanonimiseerde) incidenten, met diagnose en oplossing.`, `Des incidents réels (anonymisés), avec diagnostic et solution.`), link: `problemen` },
            { title: L(`4 · Mensen`, `4 · Personnes`), text: L(`Rollen, wie je wanneer contacteert en hoe je je netwerk opbouwt.`, `Les rôles, qui contacter et quand, et comment construire son réseau.`), link: `mensen` },
            { title: L(`5 · INTEC-koppeling`, `5 · Lien INTEC`), text: L(`Elke module van mijn POP naast de praktijk bij TotalEnergies.`, `Chaque module de mon POP face à la pratique chez TotalEnergies.`), link: `intec` },
            { title: L(`6 · Skills & plan`, `6 · Compétences & plan`), text: L(`Interactieve competentiekaart en een leerplan van 12 weken.`, `Carte de compétences interactive et plan d'apprentissage de 12 semaines.`), link: `skills` },
          ],
        },
        {
          type: `callout`,
          kind: `warn`,
          text: L(
            `<strong>Vertrouwelijkheid.</strong> Interne documenten, namen van collega's, toestelnummers, interne portalen en contactgegevens staan bewust <em>niet</em> op deze pagina. Wat hier staat, is publiek of algemeen geformuleerd, zodat ik het veilig kan delen met INTEC en met recruiters.`,
            `<strong>Confidentialité.</strong> Les documents internes, noms de collègues, numéros d'appareils, portails internes et coordonnées ne figurent volontairement <em>pas</em> sur cette page. Tout ce qui est ici est public ou formulé de manière générale, pour pouvoir le partager sans risque avec INTEC et des recruteurs.`
          ),
        },
      ],
    },

    /* ------------------------------------------------------------ 2 */
    {
      id: `bedrijf`,
      icon: `▣`,
      title: L(`Het bedrijf`, `L'entreprise`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<p><strong>TotalEnergies SE</strong> is een wereldwijd geïntegreerd energiebedrijf met hoofdzetel in La Défense (Courbevoie, Frankrijk). In mei 2021 veranderde de naam van <em>Total</em> naar <em>TotalEnergies</em>, om de strategie te tonen: van een olie- en gasbedrijf naar een <strong>multi-energiebedrijf</strong> (olie, gas, LNG, elektriciteit, hernieuwbare energie, waterstof, laadpalen). Het bedrijf heeft de ambitie om tegen 2050 <strong>netto nul</strong> uitstoot te bereiken, samen met de maatschappij.</p>`,
            `<p><strong>TotalEnergies SE</strong> est une compagnie multi-énergies intégrée mondiale, dont le siège est à La Défense (Courbevoie, France). En mai 2021, <em>Total</em> est devenue <em>TotalEnergies</em> pour refléter sa stratégie : passer d'une compagnie pétrolière et gazière à une <strong>compagnie multi-énergies</strong> (pétrole, gaz, GNL, électricité, renouvelables, hydrogène, bornes de recharge). L'entreprise a l'ambition d'atteindre la <strong>neutralité carbone</strong> d'ici 2050, ensemble avec la société.</p>`
          ),
        },
        {
          type: `stats`,
          note: L(`Cijfers eind 2025, volgens totalenergies.com. Controleer altijd het meest recente jaarverslag.`, `Chiffres fin 2025, selon totalenergies.com. Vérifiez toujours le dernier rapport annuel.`),
          items: [
            { value: `100 000+`, label: L(`medewerkers`, `collaborateurs`) },
            { value: `± 120`, label: L(`landen`, `pays`) },
            { value: `± 170`, label: L(`nationaliteiten`, `nationalités`) },
            { value: `2,5 Mboe/d`, label: L(`productie koolwaterstoffen (46 % gas)`, `production d'hydrocarbures (46 % gaz)`) },
            { value: `39,7 GW`, label: L(`bruto elektriciteitscapaciteit, waarvan 24,1 GW hernieuwbaar`, `capacité électrique brute, dont 24,1 GW renouvelables`) },
            { value: `13 000+`, label: L(`tankstations wereldwijd`, `stations-service dans le monde`) },
          ],
        },
        {
          type: `table`,
          caption: L(`De vijf business segments`, `Les cinq secteurs d'activité`),
          head: [L(`Segment`, `Secteur`), L(`Wat doet het?`, `Que fait-il ?`), L(`Waarom is IT belangrijk?`, `Pourquoi l'IT compte ?`)],
          rows: [
            [`Exploration & Production`, L(`Olie en gas opsporen en produceren.`, `Explorer et produire du pétrole et du gaz.`), L(`Afgelegen sites, OT-systemen en veiligheid: uitval kost veel.`, `Sites isolés, systèmes OT et sécurité : une panne coûte cher.`)],
            [`Integrated LNG`, L(`Vloeibaar aardgas: productie, transport en verkoop.`, `Gaz naturel liquéfié : production, transport et vente.`), L(`Handel en logistiek hangen af van betrouwbare data.`, `Le négoce et la logistique dépendent de données fiables.`)],
            [`Integrated Power`, L(`Elektriciteit: zon, wind, gascentrales, opslag, levering aan klanten.`, `Électricité : solaire, éolien, centrales à gaz, stockage, fourniture aux clients.`), L(`Klantensystemen en slimme netten: privacy en beschikbaarheid.`, `Systèmes clients et réseaux intelligents : confidentialité et disponibilité.`)],
            [`Refining & Chemicals`, L(`Raffinaderijen en petrochemie (o.a. polymeren).`, `Raffinage et pétrochimie (notamment polymères).`), L(`Industriële installaties: cybersecurity is ook fysieke veiligheid.`, `Installations industrielles : la cybersécurité, c'est aussi la sécurité physique.`)],
            [`Marketing & Services`, L(`Tankstations, smeermiddelen, laadpalen, B2B-brandstoffen.`, `Stations-service, lubrifiants, bornes de recharge, carburants B2B.`), L(`Betalingen en kassasystemen: klantvertrouwen.`, `Paiements et caisses : la confiance des clients.`)],
          ],
        },
        {
          type: `cards`,
          heading: L(`TotalEnergies in België`, `TotalEnergies en Belgique`),
          items: [
            { title: L(`Antwerpen`, `Anvers`), text: L(`Raffinage- en petrochemisch platform; volgens het bedrijf zijn grootste geïntegreerde platform in Europa. In 2025 werd een deel van de petrochemie herschikt, zonder ontslagen.`, `Plateforme de raffinage et pétrochimie ; selon l'entreprise, sa plus grande plateforme intégrée en Europe. En 2025, une partie de la pétrochimie a été reconfigurée, sans licenciement.`), tags: [`Refining & Chemicals`] },
            { title: L(`Feluy`, `Feluy`), text: L(`Productie van polymeren en een R&D-centrum (OneTech) rond katalysatoren en recyclage van plastics. Ook een batterijopslagproject (25 MW / 75 MWh).`, `Production de polymères et centre de R&D (OneTech) sur les catalyseurs et le recyclage des plastiques. Aussi un projet de stockage par batteries (25 MW / 75 MWh).`), tags: [`R&D`, `Polymers`] },
            { title: L(`Power & Gas Belgium`, `Power & Gas Belgium`), text: L(`Levering van elektriciteit en aardgas aan gezinnen en bedrijven (vroeger Lampiris).`, `Fourniture d'électricité et de gaz naturel aux ménages et aux entreprises (anciennement Lampiris).`), tags: [`Integrated Power`] },
            { title: L(`Brussel & netwerk`, `Bruxelles & réseau`), text: L(`Kantoren, tankstations, laadpunten en een on-site IT-team dat de werkplekken van de Belgische entiteiten ondersteunt.`, `Bureaux, stations-service, points de recharge et une équipe IT sur site qui soutient les postes de travail des entités belges.`), tags: [`Marketing & Services`, `IT`] },
          ],
        },
        {
          type: `sources`,
          items: [
            [`TotalEnergies at a glance`, `https://totalenergies.com/company/identity/totalenergies-at-a-glance`],
            [`TotalEnergies – employees`, `https://totalenergies.com/company/strength/employees`],
            [`TotalEnergies in Belgium`, `https://totalenergies.com/belgium`],
            [`Antwerp platform`, `https://totalenergies.com/company/projects/oil/antwerp-refining-petrochemical-platform-belgium`],
            [`Form 20-F FY2025 (SEC)`, `https://www.sec.gov/Archives/edgar/data/879764/000110465926035876/tot-20251231xex15d1.htm`],
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 3 */
    {
      id: `producten`,
      icon: `◆`,
      title: L(`Producten & klanten`, `Produits & clients`),
      blocks: [
        {
          type: `table`,
          head: [L(`Product / dienst`, `Produit / service`), L(`Klanten`, `Clients`), L(`Welke IT zit erachter?`, `Quelle IT derrière ?`)],
          rows: [
            [L(`Brandstoffen & tankstations`, `Carburants & stations-service`), L(`Particulieren, vloten, transporteurs`, `Particuliers, flottes, transporteurs`), L(`Kassasystemen, betaalterminals, tankkaarten, netwerkverbindingen per station`, `Caisses, terminaux de paiement, cartes carburant, connexion réseau par station`)],
            [L(`Elektriciteit & gas`, `Électricité & gaz`), L(`Gezinnen, kmo's, industrie`, `Ménages, PME, industrie`), L(`Klantenbeheer (CRM), facturatie, meetdata, klantenportaal`, `Gestion clients (CRM), facturation, données de comptage, portail client`)],
            [L(`Laadpalen (e-mobility)`, `Bornes de recharge (e-mobilité)`), L(`Bestuurders, bedrijven, steden`, `Conducteurs, entreprises, villes`), L(`IoT-toestellen, apps, betalingen, monitoring op afstand`, `Objets connectés, applis, paiements, supervision à distance`)],
            [L(`Smeermiddelen`, `Lubrifiants`), L(`Garages, industrie`, `Garages, industrie`), L(`ERP, logistiek, B2B-bestellingen`, `ERP, logistique, commandes B2B`)],
            [L(`Polymeren & chemie`, `Polymères & chimie`), L(`Industriële klanten`, `Clients industriels`), L(`Procesautomatisatie (OT), labosystemen, R&D-data`, `Automatisation des procédés (OT), systèmes de labo, données R&D`)],
            [L(`LNG & handel`, `GNL & négoce`), L(`Landen, utilities, traders`, `Pays, fournisseurs d'énergie, traders`), L(`Tradingplatformen, realtime data, strenge toegangscontrole`, `Plateformes de trading, données en temps réel, contrôle d'accès strict`)],
          ],
        },
        {
          type: `callout`,
          kind: `info`,
          text: L(
            `<strong>Waarom dit belangrijk is voor support:</strong> als je weet wat een gebruiker doet (trader, operator, klantendienst, R&D), kun je de <em>businessimpact</em> van een incident beter inschatten en de juiste prioriteit geven.`,
            `<strong>Pourquoi c'est important pour le support :</strong> si tu sais ce que fait un utilisateur (trader, opérateur, service client, R&D), tu évalues mieux l'<em>impact métier</em> d'un incident et tu donnes la bonne priorité.`
          ),
        },
      ],
    },

    /* ------------------------------------------------------------ 4 */
    {
      id: `it`,
      icon: `⌘`,
      title: L(`IT-landschap & systemen`, `Paysage IT & systèmes`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<p>De werkplek van een groot bedrijf is een keten. Valt één schakel uit, dan kan de medewerker niet werken. Hieronder staan de lagen die ik dagelijks tegenkom, met <strong>publieke productnamen</strong> en algemene uitleg.</p>`,
            `<p>Le poste de travail d'une grande entreprise est une chaîne. Si un maillon lâche, le collaborateur ne peut plus travailler. Voici les couches que je rencontre au quotidien, avec des <strong>noms de produits publics</strong> et une explication générale.</p>`
          ),
        },
        {
          type: `table`,
          head: [L(`Laag`, `Couche`), L(`Systemen`, `Systèmes`), L(`Wat doet het?`, `À quoi ça sert ?`), L(`Typisch probleem`, `Problème typique`)],
          rows: [
            [L(`Identiteit`, `Identité`), `Microsoft Entra ID, Active Directory (hybride), MFA, Windows Hello for Business`, L(`Wie ben je en wat mag je? Eén account voor alles (SSO).`, `Qui es-tu et que peux-tu faire ? Un seul compte pour tout (SSO).`), L(`Account geblokkeerd, MFA-toestel kwijt, verkeerd accounttype`, `Compte bloqué, appareil MFA perdu, mauvais type de compte`)],
            [L(`Toestelbeheer`, `Gestion des appareils`), `Microsoft Intune, Windows Autopilot, Company Portal`, L(`Laptops automatisch installeren, configureren en controleren (compliance).`, `Installer, configurer et contrôler les portables automatiquement (conformité).`), L(`Toestel niet ingeschreven, pre-provisioning mislukt, niet compliant`, `Appareil non inscrit, pré-provisionnement échoué, non conforme`)],
            [L(`Besturingssysteem`, `Système d'exploitation`), `Windows 11, standaard bedrijfsimage, BitLocker + TPM`, L(`Een veilige, identieke werkplek voor iedereen.`, `Un poste sécurisé et identique pour tous.`), L(`BitLocker-PIN, updates, migratie Windows 10 → 11`, `PIN BitLocker, mises à jour, migration Windows 10 → 11`)],
            [L(`Netwerk & beveiligde toegang`, `Réseau & accès sécurisé`), `LAN / Wi-Fi (802.1X), Zscaler (Internet & Private Access), VPN`, L(`Veilig internet en toegang tot interne apps, ook van thuis (Zero Trust).`, `Internet sécurisé et accès aux applis internes, aussi à domicile (Zero Trust).`), L(`Zscaler niet verbonden, certificaat ontbreekt, Wi-Fi-authenticatie faalt`, `Zscaler déconnecté, certificat manquant, échec d'authentification Wi-Fi`)],
            [L(`Samenwerking`, `Collaboration`), `Microsoft 365: Outlook/Exchange Online, Teams, SharePoint, OneDrive`, L(`Mail, vergaderen, bestanden delen.`, `Mail, réunions, partage de fichiers.`), L(`Gedeelde mailbox, toegangsrechten SharePoint, Teams-rooms`, `Boîte partagée, droits SharePoint, salles Teams`)],
            [L(`IT-servicebeheer`, `Gestion des services IT`), `ServiceNow (incidenten, aanvragen, changes), CMDB`, L(`Elk probleem en elke vraag wordt een ticket; elk toestel staat in de CMDB.`, `Chaque problème et demande devient un ticket ; chaque appareil est dans la CMDB.`), L(`Ticket bij de verkeerde groep, verkeerde status, CMDB niet bijgewerkt`, `Ticket dans le mauvais groupe, mauvais statut, CMDB pas à jour`)],
            [L(`Data & automatisatie`, `Données & automatisation`), `Power BI, Power Automate, Excel-exports`, L(`Dashboards voor tickets, inventaris en compliance.`, `Tableaux de bord pour tickets, inventaire et conformité.`), L(`Datakwaliteit: dubbele of verouderde records`, `Qualité des données : enregistrements en double ou obsolètes`)],
            [L(`Datacenter & cloud`, `Datacenter & cloud`), `VMware/hypervisors, Microsoft Azure`, L(`Servers en applicaties; grote migraties van virtuele machines.`, `Serveurs et applications ; grandes migrations de machines virtuelles.`), L(`Applicatie onbereikbaar door infra-incident`, `Application inaccessible suite à un incident d'infrastructure`)],
          ],
        },
        {
          type: `steps`,
          heading: L(`De levenscyclus van een laptop`, `Le cycle de vie d'un portable`),
          items: [
            { title: L(`Ontvangst & registratie`, `Réception & enregistrement`), text: L(`Toestel komt binnen, wordt geregistreerd voor Autopilot en in de CMDB gezet (status: in stock).`, `L'appareil arrive, est enregistré pour Autopilot et ajouté à la CMDB (statut : en stock).`) },
            { title: L(`Voorbereiding`, `Préparation`), text: L(`Pre-provisioning: apps en beleid worden vooraf geïnstalleerd. Status: gereserveerd voor een gebruiker.`, `Pré-provisionnement : applis et stratégies installées à l'avance. Statut : réservé pour un utilisateur.`) },
            { title: L(`Overhandiging`, `Remise`), text: L(`Samen met de gebruiker: aanmelden, Windows Hello (vingerafdruk/gezicht), BitLocker-PIN, herstelsleutel bewaren, toegang tot apps testen, ontvangstbewijs laten tekenen.`, `Avec l'utilisateur : connexion, Windows Hello (empreinte/visage), PIN BitLocker, sauvegarde de la clé de récupération, test des applis, accusé de réception signé.`) },
            { title: L(`Gebruik & support`, `Utilisation & support`), text: L(`Incidenten, updates, compliance-controle, eventueel uitlenen of herstellen onder garantie.`, `Incidents, mises à jour, contrôle de conformité, prêt éventuel ou réparation sous garantie.`) },
            { title: L(`Vervanging (refresh)`, `Remplacement (refresh)`), text: L(`Na enkele jaren of bij een nieuwe hardwareleverancier: data migreren, nieuw toestel overhandigen.`, `Après quelques années ou lors d'un changement de fournisseur : migrer les données, remettre le nouvel appareil.`) },
            { title: L(`Terugname & wissen`, `Reprise & effacement`), text: L(`Toestel wissen (Intune of USB), CMDB bijwerken, recyclage volgens de WEEE-regels.`, `Effacer l'appareil (Intune ou USB), mettre à jour la CMDB, recyclage selon la directive DEEE.`) },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 5 */
    {
      id: `processen`,
      icon: `⇄`,
      title: L(`Processen`, `Processus`),
      blocks: [
        {
          type: `steps`,
          heading: L(`Incidentbeheer (ITIL), stap voor stap`, `Gestion des incidents (ITIL), étape par étape`),
          items: [
            { title: L(`Ontvangen`, `Recevoir`), text: L(`Via telefoon, mail, Teams, aan het bureau of via monitoring.`, `Par téléphone, mail, Teams, au bureau ou via la supervision.`) },
            { title: L(`Registreren`, `Enregistrer`), text: L(`Ticket in ServiceNow: wie, welk toestel, wat precies, sinds wanneer, foutmelding.`, `Ticket dans ServiceNow : qui, quel appareil, quoi exactement, depuis quand, message d'erreur.`) },
            { title: L(`Prioriteren`, `Prioriser`), text: L(`Impact × urgentie = prioriteit (P1 tot P4).`, `Impact × urgence = priorité (P1 à P4).`) },
            { title: L(`Diagnosticeren`, `Diagnostiquer`), text: L(`Van eenvoudig naar complex: fysiek → netwerk → account → toestel → applicatie.`, `Du simple au complexe : physique → réseau → compte → appareil → application.`) },
            { title: L(`Oplossen of escaleren`, `Résoudre ou escalader`), text: L(`Binnen mijn scope: oplossen. Anders: naar de juiste resolvergroep, met een duidelijke diagnose.`, `Dans mon périmètre : résoudre. Sinon : vers le bon groupe de résolution, avec un diagnostic clair.`) },
            { title: L(`Opvolgen`, `Suivre`), text: L(`Status correct houden (in behandeling / pending met reden en datum), gebruiker informeren.`, `Garder le bon statut (en cours / en attente avec raison et date), informer l'utilisateur.`) },
            { title: L(`Afsluiten`, `Clôturer`), text: L(`Oplossing documenteren, bevestiging van de gebruiker, kennis delen met het team.`, `Documenter la solution, confirmation de l'utilisateur, partager la connaissance avec l'équipe.`) },
          ],
        },
        {
          type: `table`,
          caption: L(`Prioriteiten (algemeen model)`, `Priorités (modèle général)`),
          head: [L(`Prioriteit`, `Priorité`), L(`Voorbeeld`, `Exemple`), L(`Reactie`, `Réaction`)],
          rows: [
            [`P1`, L(`Grote groep of kritieke dienst ligt plat (bv. een hele site zonder netwerk).`, `Grand groupe ou service critique à l'arrêt (ex. tout un site sans réseau).`), L(`Onmiddellijk; centraal 24/7-team en crisiscommunicatie.`, `Immédiat ; équipe centrale 24/7 et communication de crise.`)],
            [`P2`, L(`Belangrijke dienst gestoord voor meerdere gebruikers of een VIP.`, `Service important perturbé pour plusieurs utilisateurs ou un VIP.`), L(`Zeer snel, nauwe opvolging.`, `Très rapide, suivi étroit.`)],
            [`P3`, L(`Eén gebruiker kan niet normaal werken.`, `Un utilisateur ne peut pas travailler normalement.`), L(`Binnen de normale SLA.`, `Dans le SLA normal.`)],
            [`P4`, L(`Vraag of klein ongemak, er is een workaround.`, `Question ou petite gêne, il existe un contournement.`), L(`Gepland.`, `Planifié.`)],
          ],
        },
        {
          type: `callout`,
          kind: `info`,
          text: L(
            `<strong>Bij een groot incident bezorg je altijd:</strong> de site, de locatie, het aantal getroffen gebruikers, de businessimpact en een precieze beschrijving (sinds wanneer, wat al getest is).`,
            `<strong>Lors d'un incident majeur, communique toujours :</strong> le site, la localisation, le nombre d'utilisateurs touchés, l'impact métier et une description précise (depuis quand, ce qui a déjà été testé).`
          ),
        },
        {
          type: `cards`,
          heading: L(`Andere kernprocessen`, `Autres processus clés`),
          items: [
            { title: L(`Onboarding`, `Onboarding`), text: L(`Account-aanvraag → toestel voorbereiden → overhandiging en uitleg → materiaal registreren in de CMDB en het onboardingoverzicht.`, `Demande de compte → préparation de l'appareil → remise et explication → enregistrement du matériel dans la CMDB et le suivi onboarding.`), tags: [`ServiceNow`, `Autopilot`, `CMDB`] },
            { title: L(`Offboarding`, `Offboarding`), text: L(`Materiaal terugnemen (laptop, gsm, dock, lader, tas…) met terugnameformulier → toestel wissen → CMDB bijwerken → offboarding-aanvraag.`, `Reprise du matériel (portable, GSM, dock, chargeur, sac…) avec formulaire → effacement → mise à jour CMDB → demande d'offboarding.`), tags: [`Intune wipe`, `CMDB`] },
            { title: L(`Laptop refresh & migratie`, `Refresh & migration`), text: L(`Oude toestellen vervangen, migratie naar Windows 11 en overstap naar een nieuwe hardwareleverancier; planning met de gebruikers.`, `Remplacer les anciens appareils, migrer vers Windows 11 et passer à un nouveau fournisseur matériel ; planning avec les utilisateurs.`), tags: [`Windows 11`, `Hardware`] },
            { title: L(`Inventaris & CMDB`, `Inventaire & CMDB`), text: L(`Elk toestel heeft een status (in stock, gereserveerd, toegewezen, uitgeleend, quarantaine, defect, terug te sturen) en een garantiestatus.`, `Chaque appareil a un statut (en stock, réservé, affecté, prêté, quarantaine, défectueux, à retourner) et un statut de garantie.`), tags: [`Asset management`] },
            { title: L(`Aanvragen (requests)`, `Demandes (requests)`), text: L(`Software, toegangsrechten, gedeelde mailbox, nieuw materiaal: via de servicecatalogus, met goedkeuring.`, `Logiciel, droits d'accès, boîte partagée, nouveau matériel : via le catalogue de services, avec approbation.`), tags: [`Service catalog`] },
            { title: L(`Changes`, `Changements`), text: L(`Elke wijziging aan productie is gepland, getest en goedgekeurd. Als local IT voer ik vaak een stap uit of test ik na.`, `Toute modification en production est planifiée, testée et approuvée. Comme local IT, j'exécute souvent une étape ou je teste après.`), tags: [`Change management`] },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 6 */
    {
      id: `problemen`,
      icon: `⚑`,
      title: L(`Problemen & oplossingen`, `Problèmes & solutions`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<p>Echte situaties uit mijn werk, <strong>geanonimiseerd</strong>. Altijd: eerst de procedure van het bedrijf volgen, nooit beveiliging uitschakelen, en documenteren in het ticket.</p>`,
            `<p>Des situations réelles de mon travail, <strong>anonymisées</strong>. Toujours : suivre d'abord la procédure de l'entreprise, ne jamais désactiver la sécurité, et documenter dans le ticket.</p>`
          ),
        },
        {
          type: `cases`,
          items: [
            {
              title: L(`Geen internet of Microsoft 365: Zscaler niet verbonden`, `Pas d'internet ni de Microsoft 365 : Zscaler déconnecté`),
              symptom: L(`De gebruiker kan Outlook, Teams en websites niet openen. Het Zscaler-icoon toont "Disconnected" of "Authentication required", of opent niet.`, `L'utilisateur ne peut ouvrir ni Outlook, ni Teams, ni les sites web. L'icône Zscaler affiche « Disconnected » ou « Authentication required », ou ne s'ouvre pas.`),
              diagnose: [
                L(`Werkt de netwerkverbinding (Wi-Fi/kabel)? Test met <code>ipconfig</code> en <code>ping</code>.`, `La connexion réseau fonctionne-t-elle (Wi-Fi/câble) ? Tester avec <code>ipconfig</code> et <code>ping</code>.`),
                L(`Status van de Zscaler-client bekijken; aanmelden met het bedrijfsaccount en MFA.`, `Vérifier l'état du client Zscaler ; se connecter avec le compte de l'entreprise et la MFA.`),
                L(`Datum en tijd van Windows controleren (verkeerde tijd breekt certificaten en aanmelding).`, `Vérifier la date et l'heure de Windows (une heure fausse casse les certificats et la connexion).`),
                L(`Draait de dienst? (<code>services.msc</code>) Is het tray-proces actief?`, `Le service tourne-t-il ? (<code>services.msc</code>) Le processus de la barre des tâches est-il actif ?`),
              ],
              fix: [
                L(`Opnieuw authenticeren (Retry / Authenticate).`, `Se réauthentifier (Retry / Authenticate).`),
                L(`Indien toegelaten door de procedure: Restart Service of Repair App via het Troubleshoot-menu.`, `Si la procédure l'autorise : Restart Service ou Repair App via le menu Troubleshoot.`),
                L(`Werk van de gebruiker bewaren en Windows herstarten.`, `Sauvegarder le travail de l'utilisateur et redémarrer Windows.`),
              ],
              escalate: L(`het probleem blijft: foutmelding, tijdstip en toestelnaam noteren, logs exporteren en naar het bevoegde team sturen. De client nooit uitschakelen of verwijderen.`, `le problème persiste : noter le message d'erreur, l'heure et le nom de l'appareil, exporter les logs et transmettre à l'équipe compétente. Ne jamais désactiver ni désinstaller le client.`),
              intec: L(`Network Essentials (DNS, TCP/IP, troubleshooting-commando's), Firewall (proxy/VPN), Windows Client (services).`, `Network Essentials (DNS, TCP/IP, commandes de dépannage), Firewall (proxy/VPN), Windows Client (services).`),
              lesson: L(`Systematisch van onder naar boven werken (OSI-model) bespaart tijd, en ik leg de gebruiker uit wat ik doe.`, `Travailler de bas en haut (modèle OSI) fait gagner du temps, et j'explique à l'utilisateur ce que je fais.`),
            },
            {
              title: L(`BitLocker vraagt steeds opnieuw een nieuwe PIN`, `BitLocker redemande sans cesse un nouveau PIN`),
              symptom: L(`De app om de BitLocker-PIN in te stellen verschijnt telkens opnieuw, ook nadat de gebruiker een PIN heeft gekozen.`, `L'application de définition du PIN BitLocker réapparaît, même après que l'utilisateur a choisi un PIN.`),
              diagnose: [
                L(`De detectieregel van de app faalt omdat de WMI-repository van Windows beschadigd is.`, `La règle de détection de l'appli échoue car le référentiel WMI de Windows est corrompu.`),
                L(`WMI controleren met <code>winmgmt /verifyrepository</code>.`, `Vérifier WMI avec <code>winmgmt /verifyrepository</code>.`),
              ],
              fix: [
                L(`Het centrale herstelscript van het bedrijf uitvoeren als administrator: het hercompileert de WMI-klassen en -providers.`, `Exécuter en administrateur le script de réparation central de l'entreprise : il recompile les classes et fournisseurs WMI.`),
                L(`Toestel herstarten en de PIN opnieuw instellen.`, `Redémarrer l'appareil et redéfinir le PIN.`),
                L(`Resultaat: het toestel hoeft niet vervangen te worden.`, `Résultat : l'appareil ne doit pas être remplacé.`),
              ],
              escalate: L(`het script het probleem niet oplost: ticket naar de werkplekgroep (niveau 2) met de uitgevoerde stappen.`, `le script ne règle pas le problème : ticket vers le groupe poste de travail (niveau 2) avec les étapes effectuées.`),
              intec: L(`Windows Client (security, troubleshooting), Windows Server (BitLocker-encryptie).`, `Windows Client (sécurité, dépannage), Windows Server (chiffrement BitLocker).`),
              lesson: L(`Eerst de oorzaak zoeken in plaats van meteen het toestel te vervangen; dat spaart kosten en tijd voor de gebruiker.`, `Chercher d'abord la cause au lieu de remplacer directement l'appareil ; cela économise des coûts et du temps pour l'utilisateur.`),
            },
            {
              title: L(`Autopilot pre-provisioning mislukt (certificaat 0/1)`, `Échec du pré-provisionnement Autopilot (certificat 0/1)`),
              symptom: L(`Bij het voorbereiden van nieuwe laptops stopt de installatie: één vereist certificaat wordt niet geïnstalleerd (0 van 1).`, `Lors de la préparation de nouveaux portables, l'installation s'arrête : un certificat requis n'est pas installé (0 sur 1).`),
              diagnose: [
                L(`Is het één toestel of meerdere sites? (patroon herkennen)`, `Un seul appareil ou plusieurs sites ? (reconnaître un schéma)`),
                L(`Logs verzamelen met het Microsoft-hulpmiddel: <code>MdmDiagnosticsTool.exe -area DeviceEnrollment;DeviceProvisioning;Autopilot;Tpm -cab C:\\Temp\\AutopilotLog.cab</code>`, `Collecter les logs avec l'outil Microsoft : <code>MdmDiagnosticsTool.exe -area DeviceEnrollment;DeviceProvisioning;Autopilot;Tpm -cab C:\\Temp\\AutopilotLog.cab</code>`),
              ],
              fix: [
                L(`In het teamkanaal afspreken wie test, zodat niet iedereen tegelijk test.`, `Convenir dans le canal d'équipe de qui teste, pour éviter que tout le monde teste en même temps.`),
                L(`Na een wijziging door het centrale team: één nieuwe test en duidelijke feedback (0/1 of 1/1).`, `Après une modification par l'équipe centrale : un nouveau test et un retour clair (0/1 ou 1/1).`),
              ],
              escalate: L(`altijd bij een terugkerend patroon: lijst van getroffen toestellen, logbestand (.cab) en bevestiging van de juiste resolvergroep.`, `toujours en cas de schéma récurrent : liste des appareils touchés, fichier de logs (.cab) et confirmation du bon groupe de résolution.`),
              intec: L(`Windows Server (Certificate Authority, certificaattemplates), Windows Client (installatie), Virtualisatie (testen in een VM).`, `Windows Server (autorité de certification, modèles de certificats), Windows Client (installation), Virtualisation (tester dans une VM).`),
              lesson: L(`Goede samenwerking tussen sites: één tester, gestructureerde feedback en bewijs (logs) maken het verschil.`, `Bonne collaboration entre sites : un testeur, un retour structuré et des preuves (logs) font la différence.`),
            },
            {
              title: L(`Toestel niet gekoppeld aan een gebruiker`, `Appareil lié à aucun utilisateur`),
              symptom: L(`Een laptop is voor niemand ingeschreven: er bestaat geen object in Intune of Entra ID.`, `Un portable n'est inscrit pour personne : aucun objet n'existe dans Intune ni dans Entra ID.`),
              diagnose: [
                L(`In Intune en Entra ID zoeken op serienummer en primaire gebruiker.`, `Chercher dans Intune et Entra ID par numéro de série et utilisateur principal.`),
                L(`CMDB controleren: voor wie is het toestel bestemd?`, `Vérifier la CMDB : à qui l'appareil est-il destiné ?`),
              ],
              fix: [
                L(`De gebruikersinschrijving opnieuw doen via de Company Portal.`, `Refaire l'inscription utilisateur via le Portail d'entreprise (Company Portal).`),
                L(`Compliance controleren en de CMDB bijwerken.`, `Vérifier la conformité et mettre à jour la CMDB.`),
              ],
              escalate: L(`de inschrijving faalt met een foutcode: foutcode en serienummer doorgeven aan de werkplekgroep.`, `l'inscription échoue avec un code d'erreur : transmettre le code et le numéro de série au groupe poste de travail.`),
              intec: L(`Windows Server (AD DS: users en computers), Cloud (identiteits- en toegangsbeheer).`, `Windows Server (AD DS : utilisateurs et ordinateurs), Cloud (gestion des identités et des accès).`),
              lesson: L(`Lokale AD-objecten bij INTEC = Entra ID- en Intune-objecten in de cloud. Dezelfde logica, grotere schaal.`, `Les objets AD locaux chez INTEC = les objets Entra ID et Intune dans le cloud. Même logique, plus grande échelle.`),
            },
            {
              title: L(`Tickets blijven op "Open" staan`, `Des tickets restent au statut « Ouvert »`),
              symptom: L(`Een overzicht toont veel tickets op "Open", terwijl er op een latere datum pas iets moet gebeuren.`, `Un aperçu montre beaucoup de tickets « Ouverts », alors qu'il ne faut agir qu'à une date ultérieure.`),
              diagnose: [
                L(`Per ticket nagaan: wacht ik op de gebruiker, een levering of een andere groep?`, `Par ticket : est-ce que j'attends l'utilisateur, une livraison ou un autre groupe ?`),
              ],
              fix: [
                L(`Status op "Pending" zetten met een duidelijke notitie en opvolgdatum.`, `Mettre le statut sur « En attente » avec une note claire et une date de suivi.`),
                L(`Een vaste routine: elke ochtend de eigen wachtrij nakijken.`, `Une routine fixe : vérifier sa file chaque matin.`),
              ],
              escalate: L(`een ticket blokkeert door een andere groep: vriendelijk herinneren (chasing) en de teamleider informeren.`, `un ticket est bloqué par un autre groupe : relancer poliment (chasing) et informer le chef d'équipe.`),
              intec: L(`Competentiekaart: nauwkeurigheid, planmatig werken, verantwoordelijkheidszin.`, `Carte de compétences : précision, travail planifié, sens des responsabilités.`),
              lesson: L(`Correcte statussen maken dashboards en SLA's betrouwbaar; dat is ook nauwkeurigheid.`, `Des statuts corrects rendent les tableaux de bord et les SLA fiables ; c'est aussi de la précision.`),
            },
            {
              title: L(`Onboarding van een nieuwe collega`, `Onboarding d'un nouveau collègue`),
              symptom: L(`Een nieuwe medewerker begint vrijdag; het toestel ligt klaar in de kast "gereserveerd".`, `Un nouveau collaborateur commence vendredi ; l'appareil est prêt dans l'armoire « réservé ».`),
              diagnose: [
                L(`Is het toestel geregistreerd voor Autopilot en toegewezen aan de juiste gebruiker?`, `L'appareil est-il enregistré pour Autopilot et attribué au bon utilisateur ?`),
                L(`Zijn tas, lader en headset aanwezig?`, `Le sac, le chargeur et le casque sont-ils là ?`),
              ],
              fix: [
                L(`Samen aanmelden, Windows Hello instellen (vingerafdruk of gezicht).`, `Se connecter ensemble, configurer Windows Hello (empreinte ou visage).`),
                L(`BitLocker-PIN wijzigen en daarna de herstelsleutel bewaren.`, `Changer le PIN BitLocker puis sauvegarder la clé de récupération.`),
                L(`Toegang tot de bedrijfsapps en het extern bureaublad testen.`, `Tester l'accès aux applis métier et au bureau à distance.`),
                L(`Ontvangstbewijs laten tekenen en CMDB/onboardingoverzicht bijwerken.`, `Faire signer l'accusé de réception et mettre à jour la CMDB/le suivi onboarding.`),
              ],
              escalate: L(`een app of toegang ontbreekt: aanvraag via de servicecatalogus of de applicatiebeheerder contacteren.`, `une appli ou un accès manque : demande via le catalogue de services ou contacter le responsable de l'application.`),
              intec: L(`Windows Client (gebruikers, security), Hardware, Sociale vaardigheden (klantgericht communiceren).`, `Windows Client (utilisateurs, sécurité), Hardware, Compétences sociales (communication orientée client).`),
              lesson: L(`De eerste dag bepaalt het beeld van IT. Een checklist zorgt dat ik niets vergeet.`, `Le premier jour façonne l'image de l'IT. Une check-list évite d'oublier quoi que ce soit.`),
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 7 */
    {
      id: `mensen`,
      icon: `☺`,
      title: L(`Mensen & netwerk`, `Personnes & réseau`),
      blocks: [
        {
          type: `table`,
          caption: L(`Rollen bij TotalEnergies (algemeen)`, `Rôles chez TotalEnergies (général)`),
          head: [L(`Rol`, `Rôle`), L(`Wat doet die persoon?`, `Que fait cette personne ?`), L(`Wanneer contacteer ik die?`, `Quand la contacter ?`)],
          rows: [
            [L(`Eindgebruiker / key user`, `Utilisateur final / key user`), L(`Werkt in de business; de key user kent een applicatie goed.`, `Travaille dans le métier ; le key user connaît bien une application.`), L(`Om de impact te begrijpen en een oplossing te testen.`, `Pour comprendre l'impact et tester une solution.`)],
            [L(`Local IT / on-site technicus (mijn rol)`, `Local IT / technicien sur site (mon rôle)`), L(`Eerste fysieke hulp: toestellen, onboarding, incidenten op site.`, `Premier support physique : appareils, onboarding, incidents sur site.`), L(`Collega's: kennis delen, overdracht tussen sites.`, `Collègues : partage de connaissances, passation entre sites.`)],
            [L(`Service desk (niveau 1)`, `Service desk (niveau 1)`), L(`Neemt oproepen aan, lost eenvoudige vragen op afstand op.`, `Prend les appels, résout à distance les demandes simples.`), L(`Als een ticket ter plaatse moet worden opgelost.`, `Quand un ticket doit être traité sur place.`)],
            [L(`Resolvergroepen (niveau 2/3)`, `Groupes de résolution (niveaux 2/3)`), L(`Specialisten: werkplek, identiteit, netwerk, applicaties.`, `Spécialistes : poste de travail, identité, réseau, applications.`), L(`Na mijn diagnose, via het ticket.`, `Après mon diagnostic, via le ticket.`)],
            [L(`Centraal 24/7 IT-loket`, `Guichet IT central 24/7`), L(`Groot incident of crisis; maakt en verhoogt prioriteiten.`, `Incident majeur ou crise ; crée et élève les priorités.`), L(`Globale impact of buiten de kantooruren.`, `Impact global ou en dehors des heures de bureau.`)],
            [L(`Applicatiebeheerder`, `Responsable d'application`), L(`Delivery lead of business analist van een applicatie.`, `Delivery lead ou business analyst d'une application.`), L(`Bij een applicatie-incident of toegangsvraag.`, `Pour un incident applicatif ou une demande d'accès.`)],
            [L(`Service-/domeinmanager`, `Responsable de service/domaine`), L(`Relatie tussen IT en de business; terugkerende problemen en processen.`, `Relation entre l'IT et le métier ; problèmes récurrents et processus.`), L(`Bij een structureel probleem of procesvraag.`, `Pour un problème structurel ou une question de processus.`)],
            [L(`Cybersecurity-team`, `Équipe cybersécurité`), L(`Risico's, kwetsbaarheden, toegangsregels, awareness.`, `Risques, vulnérabilités, règles d'accès, sensibilisation.`), L(`Bij een verdacht incident (phishing, malware) — onmiddellijk.`, `En cas d'incident suspect (phishing, malware) — immédiatement.`)],
          ],
        },
        {
          type: `table`,
          caption: L(`Rollen bij INTEC BRUSSEL (uit de procedure en het personeelsoverzicht)`, `Rôles chez INTEC BRUSSEL (selon la procédure et la liste du personnel)`),
          head: [L(`Rol`, `Rôle`), L(`Waarvoor?`, `Pour quoi ?`)],
          rows: [
            [L(`Technische instructeurs`, `Instructeurs techniques`), L(`Lesinhoud, oefeningen, technische evaluatie, hulp bij dit project.`, `Contenu des cours, exercices, évaluation technique, aide pour ce projet.`)],
            [L(`Technisch expert`, `Expert technique`), L(`Diepere technische vragen en labo's.`, `Questions techniques approfondies et labos.`)],
            [L(`Opleidingscoördinator (OC)`, `Coordinateur de formation (OC)`), L(`Feedbacklijst, beslissingen na het communicatiemoment.`, `Liste de feedback, décisions après le moment de communication.`)],
            [L(`Tewerkstellingsconsulent (TWC) & taalcoach`, `Consultant emploi (TWC) & coach linguistique`), L(`Jobgerichte gesprekken, competentiekaart, coaching, Jobwerkbank.`, `Entretiens orientés emploi, carte de compétences, coaching, Jobwerkbank.`)],
            [L(`Administratie & onthaal`, `Administration & accueil`), L(`Afwezigheden, sollicitaties, vervoer, kinderopvang.`, `Absences, candidatures, transport, garde d'enfants.`)],
          ],
        },
        {
          type: `steps`,
          heading: L(`Mijn netwerkplan`, `Mon plan de réseautage`),
          items: [
            { title: L(`Kring 1: mijn team`, `Cercle 1 : mon équipe`), text: L(`Elke week één ding leren van een collega (een procedure, een tool). Notities bijhouden.`, `Chaque semaine, apprendre une chose d'un collègue (une procédure, un outil). Prendre des notes.`) },
            { title: L(`Kring 2: resolvergroepen`, `Cercle 2 : groupes de résolution`), text: L(`Duidelijke escalaties sturen; na de oplossing vragen wat de oorzaak was.`, `Envoyer des escalades claires ; après la solution, demander quelle était la cause.`) },
            { title: L(`Kring 3: cyber & identiteit`, `Cercle 3 : cyber & identité`), text: L(`Interne webinars en e-learnings volgen (cloud security, AI security, SRE) en één vraag stellen per sessie.`, `Suivre les webinaires et e-learnings internes (sécurité cloud, sécurité de l'IA, SRE) et poser une question par session.`) },
            { title: L(`Kring 4: INTEC`, `Cercle 4 : INTEC`), text: L(`Instructeurs om feedback vragen op dit project; met de TWC mijn competentiekaart bespreken.`, `Demander aux instructeurs un retour sur ce projet ; discuter de ma carte de compétences avec le TWC.`) },
            { title: L(`Kring 5: extern`, `Cercle 5 : externe`), text: L(`LinkedIn: na elk certificaat een korte post; cybersecurity-meetups in Brussel bezoeken.`, `LinkedIn : un court post après chaque certificat ; participer à des meetups cybersécurité à Bruxelles.`) },
          ],
        },
        {
          type: `templates`,
          heading: L(`Berichten die ik kan hergebruiken`, `Messages réutilisables`),
          items: [
            {
              title: L(`Vraag om een kort kennisgesprek`, `Demande d'un court échange`),
              nl: `Dag [naam], ik werk als local IT op de site en volg een opleiding Cybersecurity Engineer. Ik zou graag beter begrijpen hoe jullie team [onderwerp, bv. Intune-compliance] aanpakt. Heb je volgende week 15 minuten tijd? Alvast bedankt!`,
              fr: `Bonjour [nom], je travaille comme local IT sur le site et je suis une formation de Cybersecurity Engineer. J'aimerais mieux comprendre comment votre équipe gère [sujet, ex. la conformité Intune]. Auriez-vous 15 minutes la semaine prochaine ? Merci d'avance !`,
            },
            {
              title: L(`Escalatie naar een resolvergroep`, `Escalade vers un groupe de résolution`),
              nl: `Probleem: [wat]. Sinds: [datum/uur]. Impact: [aantal gebruikers / businessimpact]. Al getest: [stappen + resultaat]. Logs/screenshots: in bijlage. Gevraagd: [analyse / actie]. Bereikbaar via Teams.`,
              fr: `Problème : [quoi]. Depuis : [date/heure]. Impact : [nombre d'utilisateurs / impact métier]. Déjà testé : [étapes + résultat]. Logs/captures : en pièce jointe. Demande : [analyse / action]. Joignable via Teams.`,
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 8 */
    {
      id: `intec`,
      icon: `⇆`,
      title: L(`INTEC ↔ TotalEnergies`, `INTEC ↔ TotalEnergies`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<p>Mijn <strong>POP (Persoonlijk Opleidingsplan) Cybersecurity Engineer</strong> telt ongeveer <strong>710 uur</strong>. Per module: wat ik leer, waar ik het terugzie in een groot bedrijf en een concrete oefening die beide verbindt.</p>`,
            `<p>Mon <strong>POP (plan de formation personnel) Cybersecurity Engineer</strong> compte environ <strong>710 heures</strong>. Pour chaque module : ce que j'apprends, où je le retrouve dans une grande entreprise et un exercice concret qui relie les deux.</p>`
          ),
        },
        {
          type: `table`,
          head: [L(`Module (uren)`, `Module (heures)`), L(`Wat ik leer`, `Ce que j'apprends`), L(`Waar bij TotalEnergies`, `Où chez TotalEnergies`), L(`Oefening`, `Exercice`)],
          rows: [
            [L(`Talstelsels (7u)`, `Systèmes de numération (7h)`), L(`Binair, hexadecimaal, AND, IP-adressen`, `Binaire, hexadécimal, AND, adresses IP`), L(`MAC-adressen in de inventaris, IP-configuratie van een laptop lezen`, `Adresses MAC dans l'inventaire, lire la configuration IP d'un portable`), L(`Subnet en gateway van mijn eigen laptop berekenen en uitleggen.`, `Calculer et expliquer le sous-réseau et la passerelle de mon portable.`)],
            [L(`Virtualisatie (7u)`, `Virtualisation (7h)`), L(`Hypervisor type 1/2, VirtualBox, Hyper-V, ESXi`, `Hyperviseur type 1/2, VirtualBox, Hyper-V, ESXi`), L(`Datacenter-migraties van honderden VM's; VM-beveiliging in de cloud`, `Migrations de centaines de VM en datacenter ; sécurité des VM dans le cloud`), L(`Een Windows 11-testomgeving in Hyper-V bouwen.`, `Construire un environnement de test Windows 11 dans Hyper-V.`)],
            [L(`Hardware (7u)`, `Matériel (7h)`), L(`Onderdelen, diagnose, vervangen`, `Composants, diagnostic, remplacement`), L(`Laptop refresh, docking stations, garantie, nieuwe hardwareleverancier`, `Refresh des portables, stations d'accueil, garantie, nouveau fournisseur`), L(`Checklist "hardware-diagnose op site" schrijven.`, `Rédiger une check-list « diagnostic matériel sur site ».`)],
            [L(`Network Essentials (70u)`, `Network Essentials (70h)`), L(`TCP/IP, DHCP, DNS, ARP, routing, troubleshooting, helpdesk`, `TCP/IP, DHCP, DNS, ARP, routage, dépannage, helpdesk`), L(`Wi-Fi/LAN-tickets, DNS-problemen, Zscaler, connectiviteit op afstand`, `Tickets Wi-Fi/LAN, problèmes DNS, Zscaler, connectivité à distance`), L(`Mijn eigen netwerk-troubleshootingflow maken met <code>ping, tracert, nslookup</code>.`, `Créer mon propre flux de dépannage réseau avec <code>ping, tracert, nslookup</code>.`)],
            [L(`CCST Cybersecurity (119u)`, `CCST Cybersecurity (119h)`), L(`Beveiligingsprincipes, endpoint security, risico's, incidentbeheer`, `Principes de sécurité, sécurité des endpoints, risques, gestion des incidents`), L(`Intune-compliance, patching, phishingmeldingen, escalatie van security-incidenten`, `Conformité Intune, patching, signalements de phishing, escalade d'incidents de sécurité`), L(`Een (fictief) security-incident beschrijven volgens de incidentresponsfasen.`, `Décrire un incident de sécurité (fictif) selon les phases de réponse.`)],
            [L(`Windows Client (42u)`, `Windows Client (42h)`), L(`Installatie, UAC, firewall, users/groepen, NTFS, policies, RDP, troubleshooting`, `Installation, UAC, pare-feu, utilisateurs/groupes, NTFS, stratégies, RDP, dépannage`), L(`Windows 11-werkplek, BitLocker, Windows Hello, OneDrive, hulp op afstand`, `Poste Windows 11, BitLocker, Windows Hello, OneDrive, assistance à distance`), L(`De top 10 Windows-problemen van mijn site documenteren (geanonimiseerd).`, `Documenter le top 10 des problèmes Windows de mon site (anonymisé).`)],
            [L(`Windows Server (161u)`, `Windows Server (161h)`), L(`AD DS, GPO, BitLocker, CA/certificaten, DNS, DHCP, WSUS, firewall, VPN, RADIUS`, `AD DS, GPO, BitLocker, AC/certificats, DNS, DHCP, WSUS, pare-feu, VPN, RADIUS`), L(`Hybride identiteit (AD + Entra ID); Intune vervangt veel GPO/WSUS; certificaten voor Wi-Fi (802.1X)`, `Identité hybride (AD + Entra ID) ; Intune remplace beaucoup de GPO/WSUS ; certificats pour le Wi-Fi (802.1X)`), L(`Tabel maken: GPO-instelling ↔ Intune-configuratieprofiel.`, `Faire un tableau : paramètre GPO ↔ profil de configuration Intune.`)],
            [L(`Linux Server (115,5u)`, `Linux Server (115,5h)`), L(`Commando's, rechten, users, SSH, services, Bash, Docker`, `Commandes, droits, utilisateurs, SSH, services, Bash, Docker`), L(`Servers en containers in datacenter en cloud; logs lezen; automatisatie`, `Serveurs et conteneurs en datacenter et cloud ; lecture des logs ; automatisation`), L(`Een Bash-script dat een inventaris-CSV opschoont (met fictieve data).`, `Un script Bash qui nettoie un CSV d'inventaire (données fictives).`)],
            [L(`Cloud (10,5u)`, `Cloud (10,5h)`), L(`IaaS/PaaS/SaaS, Azure, identiteits- en toegangsbeheer`, `IaaS/PaaS/SaaS, Azure, gestion des identités et des accès`), L(`Microsoft 365 en Azure; accounttypes in Entra ID (intern, extern, gast)`, `Microsoft 365 et Azure ; types de comptes dans Entra ID (interne, externe, invité)`), L(`Uitleggen: welk accounttype voor welke gebruiker en waarom (least privilege).`, `Expliquer quel type de compte pour quel utilisateur et pourquoi (moindre privilège).`)],
            [L(`Exchange (17,5u)`, `Exchange (17,5h)`), L(`Mailboxen, Send As vs Send on Behalf, Full Access, distributielijsten`, `Boîtes mail, Send As vs Send on Behalf, Full Access, listes de distribution`), L(`Exchange Online: gedeelde mailboxen, delegatie, aanvragen`, `Exchange Online : boîtes partagées, délégation, demandes`), L(`Een uitlegfiche maken voor gebruikers over delegatierechten.`, `Créer une fiche explicative sur les droits de délégation.`)],
            [L(`Firewall (17,5u)`, `Firewall (17,5h)`), L(`pfSense, regels, NAT, DMZ, VPN`, `pfSense, règles, NAT, DMZ, VPN`), L(`Zero Trust en secure web gateway; aanvragen om flows te openen`, `Zero Trust et passerelle web sécurisée ; demandes d'ouverture de flux`), L(`Vergelijken: klassieke VPN ↔ Zero Trust-toegang.`, `Comparer : VPN classique ↔ accès Zero Trust.`)],
            [L(`Ethical Hacking (17,5u)`, `Ethical Hacking (17,5h)`), L(`Aanvalsfasen, phishing, social engineering, Kali (in een labo)`, `Phases d'attaque, phishing, ingénierie sociale, Kali (en labo)`), L(`Waarom least privilege, MFA en awareness; verdachte mails melden`, `Pourquoi le moindre privilège, la MFA et la sensibilisation ; signaler les mails suspects`), L(`Een awareness-fiche "herken phishing" in NL en FR maken.`, `Créer une fiche de sensibilisation « reconnaître le phishing » en NL et FR.`)],
            [L(`Certificaatstudie (59,5u)`, `Étude des certificats (59,5h)`), L(`CCST Cybersecurity, Linux Essentials, CompTIA Security+ + Cisco-badges`, `CCST Cybersecurity, Linux Essentials, CompTIA Security+ + badges Cisco`), L(`Bewijs voor een volgende stap (endpoint, identiteit, SOC)`, `Preuve pour une prochaine étape (endpoint, identité, SOC)`), L(`Examenplanning in het leerplan hieronder.`, `Planning d'examens dans le plan ci-dessous.`)],
            [L(`Zelfstudie (59,5u)`, `Autoformation (59,5h)`), L(`Zelfsturing, herhaling, extra materiaal`, `Autonomie, révision, matériel supplémentaire`), L(`Interne e-learnings en webinars als extra studiemateriaal`, `E-learnings et webinaires internes comme matériel d'étude`), L(`Een leerlogboek bijhouden (1 regel per dag).`, `Tenir un journal d'apprentissage (1 ligne par jour).`)],
          ],
        },
        {
          type: `steps`,
          heading: L(`De 3-luikprocedure (om de 7 à 8 weken)`, `La procédure en 3 volets (toutes les 7 à 8 semaines)`),
          items: [
            { title: L(`Week 1 · Feedbacklijst & evaluatieweek`, `Semaine 1 · Liste de feedback & semaine d'évaluation`), text: L(`Ik neem dit project mee als bewijs van wat ik leer en toepas.`, `J'apporte ce projet comme preuve de ce que j'apprends et applique.`) },
            { title: L(`Week 2 · Communicatiemoment & technische evaluatie`, `Semaine 2 · Moment de communication & évaluation technique`), text: L(`Testresultaten, oefeningen en evaluatieweken worden besproken. Mijn oefeningen uit de tabel hierboven tonen mijn niveau.`, `Résultats des tests, exercices et semaines d'évaluation sont discutés. Mes exercices du tableau ci-dessus montrent mon niveau.`) },
            { title: L(`Week 2 · Stappen naar werk`, `Semaine 2 · Étapes vers l'emploi`), text: L(`Evaluatie per cursist; eventueel jobgerichte gesprekken met de TWC en de Jobwerkbank.`, `Évaluation par stagiaire ; éventuellement entretiens orientés emploi avec le TWC et la Jobwerkbank.`) },
            { title: L(`Week 3 · Competentiekaart`, `Semaine 3 · Carte de compétences`), text: L(`Alle professionele competenties worden gescoord. Ik vergelijk met mijn eigen score in de sectie Competenties.`, `Toutes les compétences professionnelles sont notées. Je compare avec mon auto-évaluation dans la section Compétences.`) },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 9 */
    {
      id: `skills`,
      icon: `★`,
      title: L(`Competenties`, `Compétences`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<p>Klik per skill op een niveau. Je keuze wordt <strong>alleen in je eigen browser</strong> bewaard. Exporteer je voortgang voor elk communicatiemoment bij INTEC.</p>`,
            `<p>Clique sur un niveau pour chaque compétence. Ton choix est enregistré <strong>uniquement dans ton navigateur</strong>. Exporte ta progression avant chaque moment de communication chez INTEC.</p>`
          ),
        },
        {
          type: `skills`,
          key: `tech`,
          heading: L(`Technische skills`, `Compétences techniques`),
          items: [
            { id: `win`, name: L(`Windows 11-werkplek & troubleshooting`, `Poste Windows 11 & dépannage`), intec: `Windows Client`, work: L(`Dagelijkse incidenten`, `Incidents quotidiens`), proof: `MD-102` },
            { id: `intune`, name: `Intune & Autopilot`, intec: `Windows Server, Cloud`, work: L(`Toestellen voorbereiden, compliance`, `Préparer les appareils, conformité`), proof: `MD-102` },
            { id: `entra`, name: L(`Identiteit: AD DS & Entra ID`, `Identité : AD DS & Entra ID`), intec: `Windows Server, Cloud`, work: L(`Accounts, MFA, groepen`, `Comptes, MFA, groupes`), proof: `SC-900 → SC-300` },
            { id: `net`, name: L(`Netwerken (TCP/IP, DNS, DHCP, Wi-Fi)`, `Réseaux (TCP/IP, DNS, DHCP, Wi-Fi)`), intec: `Network Essentials`, work: L(`Connectiviteitstickets, Zscaler`, `Tickets de connectivité, Zscaler`), proof: `Cisco badges, CCST` },
            { id: `sec`, name: L(`Endpoint security & hardening`, `Sécurité des endpoints & durcissement`), intec: `CCST Cybersecurity`, work: L(`BitLocker, compliance, patching`, `BitLocker, conformité, patching`), proof: `CCST Cybersecurity, Security+` },
            { id: `ir`, name: L(`Incidentbeheer & security-escalatie`, `Gestion des incidents & escalade sécurité`), intec: `CCST Cybersecurity`, work: `ServiceNow`, proof: `ITIL 4 Foundation` },
            { id: `m365`, name: `Microsoft 365 / Exchange Online`, intec: `Exchange, Cloud`, work: L(`Mailboxen, Teams, SharePoint`, `Boîtes mail, Teams, SharePoint`), proof: `MS-900` },
            { id: `linux`, name: L(`Linux & Bash`, `Linux & Bash`), intec: `Linux Server`, work: L(`Servers, logs, automatisatie`, `Serveurs, logs, automatisation`), proof: `Linux Essentials` },
            { id: `ps`, name: L(`PowerShell-scripting`, `Scripts PowerShell`), intec: L(`Zelfstudie`, `Autoformation`), work: L(`Inventaris, diagnose`, `Inventaire, diagnostic`), proof: L(`Eigen scripts op GitHub`, `Scripts perso sur GitHub`) },
            { id: `virt`, name: L(`Virtualisatie & cloud`, `Virtualisation & cloud`), intec: `Virtualisatie, Cloud`, work: L(`Testomgevingen, VM-migraties`, `Environnements de test, migrations VM`), proof: `AZ-900` },
            { id: `fw`, name: L(`Firewall, VPN & Zero Trust`, `Pare-feu, VPN & Zero Trust`), intec: `Firewall`, work: L(`Beveiligde toegang`, `Accès sécurisé`), proof: `Security+` },
            { id: `itsm`, name: L(`ITSM, CMDB & asset management`, `ITSM, CMDB & gestion des actifs`), intec: L(`Praktijk`, `Pratique`), work: L(`Tickets, inventaris, onboarding`, `Tickets, inventaire, onboarding`), proof: `ITIL 4 Foundation` },
          ],
        },
        {
          type: `skills`,
          key: `comp`,
          heading: L(`Competentiekaart INTEC (professionele competenties)`, `Carte de compétences INTEC (compétences professionnelles)`),
          items: [
            { id: `zelf`, name: L(`Zelfstandig werken`, `Travailler de manière autonome`), work: L(`Alleen op site een incident afhandelen`, `Gérer seul un incident sur site`) },
            { id: `verant`, name: L(`Verantwoordelijkheidszin`, `Sens des responsabilités`), work: L(`Materiaal en tickets correct opvolgen`, `Suivre correctement matériel et tickets`) },
            { id: `init`, name: L(`Initiatief nemen`, `Prendre des initiatives`), work: L(`Een terugkerend probleem melden en een checklist voorstellen`, `Signaler un problème récurrent et proposer une check-list`) },
            { id: `nauw`, name: L(`Nauwkeurigheid`, `Précision`), work: L(`CMDB en ticketstatussen juist houden`, `Garder la CMDB et les statuts justes`) },
            { id: `result`, name: L(`Resultaatgerichtheid`, `Orientation résultats`), work: L(`De gebruiker kan weer werken`, `L'utilisateur peut retravailler`) },
            { id: `plan`, name: L(`Planmatig werken & timemanagement`, `Travail planifié & gestion du temps`), work: L(`Onboardings en refreshes plannen`, `Planifier onboardings et refreshes`) },
            { id: `veilig`, name: L(`Veilig werken`, `Travailler en sécurité`), work: L(`Procedures volgen, nooit beveiliging omzeilen`, `Suivre les procédures, ne jamais contourner la sécurité`) },
            { id: `prob`, name: L(`Problemen onderkennen en oplossen`, `Identifier et résoudre les problèmes`), work: L(`Systematische diagnose`, `Diagnostic systématique`) },
            { id: `samen`, name: L(`Samenwerken (assertief)`, `Collaborer (de manière assertive)`), work: L(`Met andere sites en resolvergroepen`, `Avec d'autres sites et groupes de résolution`) },
            { id: `stress`, name: L(`Stressbestendigheid`, `Résistance au stress`), work: L(`Meerdere urgente tickets tegelijk`, `Plusieurs tickets urgents en même temps`) },
            { id: `vertr`, name: L(`Zelfvertrouwen`, `Confiance en soi`), work: L(`Een oplossing uitleggen aan een manager`, `Expliquer une solution à un manager`) },
            { id: `flex`, name: L(`Flexibiliteit`, `Flexibilité`), work: L(`Wisselende sites, prioriteiten en talen`, `Sites, priorités et langues changeants`) },
            { id: `leer`, name: L(`Leergierigheid`, `Curiosité d'apprendre`), work: L(`Webinars, certificaten, dit project`, `Webinaires, certificats, ce projet`) },
            { id: `creat`, name: L(`Creativiteit`, `Créativité`), work: L(`Een eenvoudige uitleg vinden voor een complex probleem`, `Trouver une explication simple pour un problème complexe`) },
            { id: `comm`, name: L(`Communiceren in NL, FR en EN`, `Communiquer en NL, FR et EN`), work: L(`Elke gebruiker in zijn eigen taal helpen`, `Aider chaque utilisateur dans sa langue`) },
          ],
        },
        {
          type: `table`,
          caption: L(`Loopbaanpad (voorstel)`, `Parcours de carrière (proposition)`),
          head: [L(`Stap`, `Étape`), L(`Rol`, `Rôle`), L(`Wat moet ik tonen?`, `Que dois-je démontrer ?`)],
          rows: [
            [`1`, L(`Local IT / on-site support (nu)`, `Local IT / support sur site (maintenant)`), L(`Betrouwbaar, klantgericht, goede tickets en escalaties.`, `Fiable, orienté client, bons tickets et escalades.`)],
            [`2`, L(`Endpoint / Modern Workplace engineer`, `Ingénieur endpoint / Modern Workplace`), L(`Intune, Autopilot, compliance, PowerShell (MD-102).`, `Intune, Autopilot, conformité, PowerShell (MD-102).`)],
            [`3`, L(`Identity & Access analyst`, `Analyste identités & accès`), L(`Entra ID, MFA, accounttypes, least privilege (SC-300).`, `Entra ID, MFA, types de comptes, moindre privilège (SC-300).`)],
            [`4`, L(`SOC analyst / Cybersecurity engineer`, `Analyste SOC / ingénieur cybersécurité`), L(`Incidentrespons, logs, kwetsbaarheden (CCST, Security+).`, `Réponse aux incidents, logs, vulnérabilités (CCST, Security+).`)],
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 10 */
    {
      id: `plan`,
      icon: `▤`,
      title: L(`Leerplan 12 weken`, `Plan de 12 semaines`),
      blocks: [
        {
          type: `plan`,
          key: `plan12`,
          items: [
            { week: 1, focus: L(`Bedrijf & mijn rol`, `L'entreprise & mon rôle`), intec: L(`Talstelsels`, `Systèmes de numération`), work: L(`Lijst maken van de systemen die ik dagelijks gebruik.`, `Lister les systèmes que j'utilise chaque jour.`), out: L(`Sectie "IT-landschap" nalezen en aanvullen.`, `Relire et compléter la section « Paysage IT ».`) },
            { week: 2, focus: L(`Netwerk-troubleshooting`, `Dépannage réseau`), intec: `Network Essentials`, work: L(`Bij elk netwerkticket de OSI-lagen volgen.`, `Suivre les couches OSI pour chaque ticket réseau.`), out: L(`Eigen troubleshootingflow (1 pagina).`, `Mon flux de dépannage (1 page).`) },
            { week: 3, focus: L(`Windows 11 & BitLocker`, `Windows 11 & BitLocker`), intec: `Windows Client`, work: L(`Top 10 Windows-problemen noteren.`, `Noter le top 10 des problèmes Windows.`), out: L(`Probleemfiches (geanonimiseerd).`, `Fiches problèmes (anonymisées).`) },
            { week: 4, focus: L(`Testlab bouwen`, `Construire un labo`), intec: L(`Virtualisatie`, `Virtualisation`), work: L(`Hyper-V met Windows 11 en Windows Server.`, `Hyper-V avec Windows 11 et Windows Server.`), out: L(`Screenshots + korte uitleg.`, `Captures + courte explication.`) },
            { week: 5, focus: L(`Active Directory & GPO`, `Active Directory & GPO`), intec: `Windows Server`, work: L(`Hoe hybride identiteit werkt bij de klant begrijpen.`, `Comprendre l'identité hybride chez le client.`), out: L(`Tabel GPO ↔ Intune.`, `Tableau GPO ↔ Intune.`) },
            { week: 6, focus: L(`Certificaten & 802.1X`, `Certificats & 802.1X`), intec: L(`Windows Server (CA, RADIUS)`, `Windows Server (AC, RADIUS)`), work: L(`Uitleggen waarom een certificaat de Wi-Fi blokkeert.`, `Expliquer pourquoi un certificat bloque le Wi-Fi.`), out: L(`Schema certificaatketen.`, `Schéma de la chaîne de certificats.`) },
            { week: 7, focus: L(`Evaluatieweek (3-luik)`, `Semaine d'évaluation (3 volets)`), intec: L(`Feedbacklijst`, `Liste de feedback`), work: L(`Voortgang exporteren en dit project tonen.`, `Exporter la progression et montrer ce projet.`), out: L(`Competentiekaart vergelijken.`, `Comparer la carte de compétences.`) },
            { week: 8, focus: L(`Security-principes`, `Principes de sécurité`), intec: `CCST Cybersecurity`, work: L(`Phishingmeldingen en compliance volgen.`, `Suivre les signalements de phishing et la conformité.`), out: L(`Incidentrespons-oefening.`, `Exercice de réponse à incident.`) },
            { week: 9, focus: L(`Linux & scripting`, `Linux & scripts`), intec: `Linux Server`, work: L(`Een repetitieve taak automatiseren (fictieve data).`, `Automatiser une tâche répétitive (données fictives).`), out: L(`Script op GitHub.`, `Script sur GitHub.`) },
            { week: 10, focus: L(`Cloud & Microsoft 365`, `Cloud & Microsoft 365`), intec: `Cloud, Exchange`, work: L(`Accounttypes en mailboxrechten begrijpen.`, `Comprendre les types de comptes et les droits de boîte mail.`), out: L(`Uitlegfiche NL/FR.`, `Fiche explicative NL/FR.`) },
            { week: 11, focus: L(`Firewall & Zero Trust`, `Pare-feu & Zero Trust`), intec: `Firewall, Ethical Hacking`, work: L(`Hoe beveiligde toegang werkt, zonder interne details.`, `Comment fonctionne l'accès sécurisé, sans détails internes.`), out: L(`Vergelijking VPN ↔ Zero Trust.`, `Comparaison VPN ↔ Zero Trust.`) },
            { week: 12, focus: L(`Examen & sollicitatie`, `Examen & candidature`), intec: L(`Certificaatstudie`, `Étude des certificats`), work: L(`STAR-verhalen oefenen in NL en FR.`, `S'entraîner aux récits STAR en NL et FR.`), out: L(`CCST Cybersecurity-examen plannen.`, `Planifier l'examen CCST Cybersecurity.`) },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 11 */
    {
      id: `gesprek`,
      icon: `❝`,
      title: L(`Klaar voor het gesprek`, `Prêt pour l'entretien`),
      blocks: [
        {
          type: `prose`,
          text: L(
            `<h3>Mijn pitch (30 seconden)</h3>
             <p>"Ik werk als local IT bij TotalEnergies in België. Ik help medewerkers ter plaatse met hun laptop, account en netwerktoegang, ik bereid nieuwe toestellen voor met Intune en Autopilot en ik volg elk incident op in ServiceNow tot het opgelost is. Tegelijk volg ik bij INTEC de opleiding Cybersecurity Engineer. Wat ik daar leer over netwerken, Windows Server en security pas ik meteen toe in de praktijk. Mijn doel is doorgroeien naar endpoint security en daarna cybersecurity."</p>
             <p class="hint">Vul de verhalen hieronder aan met je eigen, echte details tussen [haakjes]. Verzin geen cijfers.</p>`,
            `<h3>Mon pitch (30 secondes)</h3>
             <p>« Je travaille comme local IT chez TotalEnergies en Belgique. J'aide les collaborateurs sur place avec leur portable, leur compte et leur accès réseau, je prépare les nouveaux appareils avec Intune et Autopilot et je suis chaque incident dans ServiceNow jusqu'à sa résolution. En parallèle, je suis la formation Cybersecurity Engineer chez INTEC. Ce que j'y apprends sur les réseaux, Windows Server et la sécurité, je l'applique directement sur le terrain. Mon objectif est d'évoluer vers la sécurité des endpoints, puis vers la cybersécurité. »</p>
             <p class="hint">Complète les récits ci-dessous avec tes propres détails réels entre [crochets]. N'invente pas de chiffres.</p>`
          ),
        },
        {
          type: `star`,
          items: [
            {
              title: L(`Een toestel redden in plaats van vervangen`, `Sauver un appareil au lieu de le remplacer`),
              s: L(`Een gebruiker kreeg steeds opnieuw de vraag om een nieuwe BitLocker-PIN.`, `Un utilisateur devait sans cesse définir un nouveau PIN BitLocker.`),
              t: L(`Het probleem oplossen zonder de gebruiker lang zonder laptop te laten.`, `Résoudre le problème sans laisser l'utilisateur longtemps sans portable.`),
              a: L(`Eerst controleerde ik de oorzaak: een beschadigde WMI-repository. Daarna voerde ik volgens de procedure het herstelscript uit als administrator, herstartte ik het toestel en stelde ik samen met de gebruiker de PIN opnieuw in.`, `J'ai d'abord vérifié la cause : un référentiel WMI corrompu. Ensuite, j'ai exécuté le script de réparation selon la procédure, en administrateur, j'ai redémarré l'appareil et redéfini le PIN avec l'utilisateur.`),
              r: L(`De gebruiker kon dezelfde dag verder werken en het toestel moest niet vervangen worden. [eigen detail]`, `L'utilisateur a pu reprendre le travail le jour même et l'appareil n'a pas dû être remplacé. [détail personnel]`),
            },
            {
              title: L(`Samenwerken tussen sites`, `Collaborer entre sites`),
              s: L(`Op meerdere sites mislukte de voorbereiding van nieuwe laptops door een ontbrekend certificaat.`, `Sur plusieurs sites, la préparation des nouveaux portables échouait à cause d'un certificat manquant.`),
              t: L(`Het centrale team helpen de oorzaak te vinden.`, `Aider l'équipe centrale à trouver la cause.`),
              a: L(`Ik verzamelde logs met het diagnosehulpmiddel van Microsoft, gaf de lijst met getroffen toestellen door en sprak af wie de volgende test deed, zodat we niet dubbel werkten.`, `J'ai collecté les logs avec l'outil de diagnostic de Microsoft, transmis la liste des appareils touchés et convenu de qui faisait le prochain test, pour éviter le travail en double.`),
              r: L(`[Resultaat invullen: bv. oorzaak gevonden / nieuwe test geslaagd.]`, `[Compléter le résultat : ex. cause trouvée / nouveau test réussi.]`),
            },
            {
              title: L(`Een vlotte eerste werkdag`, `Un premier jour de travail réussi`),
              s: L(`Een nieuwe collega begon op vrijdag.`, `Un nouveau collègue commençait un vendredi.`),
              t: L(`Zorgen dat alles werkt vanaf het eerste uur.`, `Faire en sorte que tout fonctionne dès la première heure.`),
              a: L(`Ik bereidde het toestel voor, stelde samen met de collega Windows Hello en de BitLocker-PIN in, bewaarde de herstelsleutel, testte de toegang tot de bedrijfsapps en liet het ontvangstbewijs tekenen.`, `J'ai préparé l'appareil, configuré avec le collègue Windows Hello et le PIN BitLocker, sauvegardé la clé de récupération, testé l'accès aux applis métier et fait signer l'accusé de réception.`),
              r: L(`De collega kon meteen beginnen en de CMDB was correct bijgewerkt. [eigen detail]`, `Le collègue a pu commencer tout de suite et la CMDB était correctement mise à jour. [détail personnel]`),
            },
            {
              title: L(`Orde in de ticketwachtrij`, `De l'ordre dans la file de tickets`),
              s: L(`Veel tickets stonden op "Open" terwijl er pas later actie nodig was.`, `Beaucoup de tickets étaient « Ouverts » alors qu'une action n'était nécessaire que plus tard.`),
              t: L(`De wachtrij betrouwbaar maken.`, `Rendre la file fiable.`),
              a: L(`Ik controleerde elk ticket, zette de juiste status (pending) met een notitie en opvolgdatum en maakte er een dagelijkse routine van.`, `J'ai vérifié chaque ticket, mis le bon statut (en attente) avec une note et une date de suivi, et j'en ai fait une routine quotidienne.`),
              r: L(`Het overzicht klopte weer en niets werd vergeten. [eigen detail]`, `L'aperçu était de nouveau juste et rien n'était oublié. [détail personnel]`),
            },
          ],
        },
        {
          type: `table`,
          caption: L(`Nuttige zinnen`, `Phrases utiles`),
          head: [`Nederlands`, `Français`],
          rows: [
            [`Eerst controleer ik de netwerkverbinding, daarna het account.`, `Je vérifie d'abord la connexion réseau, ensuite le compte.`],
            [`Ik ben het probleem aan het onderzoeken.`, `Je suis en train d'analyser le problème.`],
            [`Ik heb het probleem opgelost en het ticket gedocumenteerd.`, `J'ai résolu le problème et documenté le ticket.`],
            [`Ik escaleer naar het juiste team, met een duidelijke diagnose.`, `J'escalade vers la bonne équipe, avec un diagnostic clair.`],
            [`Ik hou u op de hoogte.`, `Je vous tiens au courant.`],
            [`Ik geef enkel de rechten die nodig zijn (least privilege).`, `J'accorde uniquement les droits nécessaires (moindre privilège).`],
            [`Ik maak een groep aan, zodat we de rechten centraal kunnen beheren.`, `Je crée un groupe pour pouvoir gérer les droits de manière centralisée.`],
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 12 */
    {
      id: `woorden`,
      icon: `Aa`,
      title: L(`Woordenlijst`, `Glossaire`),
      blocks: [
        {
          type: `glossary`,
          items: [
            { nl: `het incident`, fr: `l'incident`, en: `incident`, def: L(`Onverwachte onderbreking of vermindering van een dienst.`, `Interruption ou dégradation imprévue d'un service.`) },
            { nl: `de aanvraag`, fr: `la demande`, en: `request`, def: L(`Vraag naar iets nieuws (software, toegang, materiaal).`, `Demande de quelque chose de nouveau (logiciel, accès, matériel).`) },
            { nl: `escaleren`, fr: `escalader`, en: `to escalate`, def: L(`Doorgeven aan een team met meer kennis of rechten.`, `Transmettre à une équipe avec plus de connaissances ou de droits.`) },
            { nl: `de prioriteit`, fr: `la priorité`, en: `priority`, def: L(`Impact × urgentie.`, `Impact × urgence.`) },
            { nl: `de resolvergroep`, fr: `le groupe de résolution`, en: `resolver group`, def: L(`Team dat een type ticket oplost.`, `Équipe qui résout un type de ticket.`) },
            { nl: `in afwachting`, fr: `en attente`, en: `pending`, def: L(`Ticketstatus wanneer je wacht op iets of iemand.`, `Statut d'un ticket quand on attend quelque chose ou quelqu'un.`) },
            { nl: `de CMDB`, fr: `la CMDB`, en: `CMDB`, def: L(`Database met alle IT-middelen en hun relaties.`, `Base de données de tous les actifs IT et de leurs relations.`) },
            { nl: `de inschrijving`, fr: `l'inscription`, en: `enrollment`, def: L(`Een toestel registreren in het beheersysteem (Intune).`, `Enregistrer un appareil dans le système de gestion (Intune).`) },
            { nl: `naleving / compliant`, fr: `conformité / conforme`, en: `compliance`, def: L(`Het toestel voldoet aan de beveiligingsregels.`, `L'appareil respecte les règles de sécurité.`) },
            { nl: `het wissen`, fr: `l'effacement`, en: `wipe`, def: L(`Alle data en instellingen van een toestel verwijderen.`, `Supprimer toutes les données et paramètres d'un appareil.`) },
            { nl: `de herstelsleutel`, fr: `la clé de récupération`, en: `recovery key`, def: L(`Sleutel om een BitLocker-schijf te ontgrendelen.`, `Clé pour déverrouiller un disque BitLocker.`) },
            { nl: `meervoudige authenticatie`, fr: `authentification multifacteur`, en: `MFA`, def: L(`Aanmelden met minstens twee bewijzen (bv. telefoon + biometrie).`, `Connexion avec au moins deux preuves (ex. téléphone + biométrie).`) },
            { nl: `wachtwoordloos`, fr: `sans mot de passe`, en: `passwordless`, def: L(`Aanmelden met Windows Hello of de Authenticator-app.`, `Connexion avec Windows Hello ou l'application Authenticator.`) },
            { nl: `het minste privilege`, fr: `le moindre privilège`, en: `least privilege`, def: L(`Alleen de rechten die nodig zijn voor de job.`, `Uniquement les droits nécessaires au travail.`) },
            { nl: `de machtiging`, fr: `l'autorisation`, en: `permission`, def: L(`Recht om iets te lezen, wijzigen of uitvoeren.`, `Droit de lire, modifier ou exécuter quelque chose.`) },
            { nl: `het groepsbeleid`, fr: `la stratégie de groupe`, en: `Group Policy (GPO)`, def: L(`Centrale instellingen voor computers en gebruikers in AD.`, `Paramètres centralisés pour ordinateurs et utilisateurs dans AD.`) },
            { nl: `het certificaat`, fr: `le certificat`, en: `certificate`, def: L(`Digitaal bewijs van identiteit (voor Wi-Fi, VPN, websites).`, `Preuve numérique d'identité (pour Wi-Fi, VPN, sites web).`) },
            { nl: `de netwerkverbinding`, fr: `la connexion réseau`, en: `network connection`, def: L(`Kabel of Wi-Fi naar het netwerk.`, `Câble ou Wi-Fi vers le réseau.`) },
            { nl: `de standaardgateway`, fr: `la passerelle par défaut`, en: `default gateway`, def: L(`Router naar andere netwerken.`, `Routeur vers d'autres réseaux.`) },
            { nl: `de naamomzetting (DNS)`, fr: `la résolution de noms (DNS)`, en: `name resolution`, def: L(`Een naam omzetten naar een IP-adres.`, `Convertir un nom en adresse IP.`) },
            { nl: `de firewall`, fr: `le pare-feu`, en: `firewall`, def: L(`Filtert netwerkverkeer volgens regels.`, `Filtre le trafic réseau selon des règles.`) },
            { nl: `Zero Trust`, fr: `Zero Trust`, en: `Zero Trust`, def: L(`Nooit automatisch vertrouwen; elke toegang controleren.`, `Ne jamais faire confiance par défaut ; vérifier chaque accès.`) },
            { nl: `de kwetsbaarheid`, fr: `la vulnérabilité`, en: `vulnerability`, def: L(`Zwakte die een aanvaller kan misbruiken.`, `Faiblesse qu'un attaquant peut exploiter.`) },
            { nl: `de patch / update`, fr: `le correctif / la mise à jour`, en: `patch`, def: L(`Software-update die een fout of kwetsbaarheid oplost.`, `Mise à jour qui corrige un bug ou une vulnérabilité.`) },
            { nl: `phishing`, fr: `l'hameçonnage`, en: `phishing`, def: L(`Valse mail of bericht om gegevens te stelen.`, `Faux mail ou message pour voler des données.`) },
            { nl: `de virtuele machine`, fr: `la machine virtuelle`, en: `virtual machine`, def: L(`Computer die als software op een hypervisor draait.`, `Ordinateur qui tourne comme un logiciel sur un hyperviseur.`) },
            { nl: `de gedeelde mailbox`, fr: `la boîte aux lettres partagée`, en: `shared mailbox`, def: L(`Mailbox die door meerdere mensen gebruikt wordt.`, `Boîte mail utilisée par plusieurs personnes.`) },
            { nl: `de onboarding`, fr: `l'intégration / l'onboarding`, en: `onboarding`, def: L(`Een nieuwe medewerker klaarmaken om te werken.`, `Préparer un nouveau collaborateur à travailler.`) },
            { nl: `het ontvangstbewijs`, fr: `l'accusé de réception`, en: `acknowledgement of receipt`, def: L(`Document dat de gebruiker tekent bij ontvangst van materiaal.`, `Document signé par l'utilisateur à la réception du matériel.`) },
            { nl: `de garantie`, fr: `la garantie`, en: `warranty`, def: L(`Herstelling of vervanging door de leverancier.`, `Réparation ou remplacement par le fournisseur.`) },
          ],
        },
      ],
    },
  ],
};

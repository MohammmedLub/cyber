/*
 * BE-versie van de procesmodellen / Version belge des modèles de processus.
 * Voegt per protocol Belgische regels, taal, termijnen en contacten toe.
 * Algemene, publieke informatie; geen interne gegevens. Geen juridisch advies:
 * bij twijfel beslissen HR, legal, DPO of security.
 */
(function () {
  const L = (nl, fr) => ({ nl, fr });
  const C = window.CONTENT;

  Object.assign(C.ui.nl, { beLbl: `België`, beSum: `BE-versie: wat is anders in België`, beOnLbl: `Toon BE-versie`, beOff: `BE-versie aan (klik om te verbergen)` });
  Object.assign(C.ui.fr, { beLbl: `Belgique`, beSum: `Version BE : ce qui change en Belgique`, beOnLbl: `Afficher la version BE`, beOff: `Version BE active (clique pour masquer)` });

  /* gedeelde regels */
  const HOL = L(`Wettelijke feestdagen tellen niet als werkdag in je termijnen: 1 jan, paasmaandag, 1 mei, O.L.H.-Hemelvaart, pinkstermaandag, 21 juli, 15 aug, 1 nov, 11 nov, 25 dec (+ eventuele brugdagen van de site).`,
    `Les jours fériés légaux ne comptent pas dans tes délais : 1er janv., lundi de Pâques, 1er mai, Ascension, lundi de Pentecôte, 21 juillet, 15 août, 1er nov., 11 nov., 25 déc. (+ ponts éventuels du site).`);
  const LANG = L(`Communiceer in de taal van de gebruiker (NL of FR; soms DE of EN). In Brussel kies je de taal van de medewerker; formulieren en mails in die taal.`,
    `Communique dans la langue de l'utilisateur (NL ou FR ; parfois DE ou EN). À Bruxelles, utilise la langue du collaborateur ; formulaires et mails dans cette langue.`);
  const GDPR = L(`GDPR (AVG/RGPD): verzamel alleen wat nodig is. Een datalek met persoonsgegevens meldt de DPO binnen 72 uur aan de Gegevensbeschermingsautoriteit (GBA/APD). Jouw rol: snel intern melden met feiten en tijdstippen.`,
    `RGPD : ne collecte que le nécessaire. Une violation de données personnelles est notifiée par le DPO dans les 72 h à l'Autorité de protection des données (APD/GBA). Ton rôle : signaler vite en interne avec faits et heures.`);
  const NIS2 = L(`NIS2 (Belgische wet van 26 april 2024): energie is een essentiële sector. Een significant incident meldt het securityteam aan het CCB: vroege waarschuwing binnen 24 u, melding binnen 72 u, eindrapport binnen 1 maand. Jij levert feiten, tijdstippen en bewijs.`,
    `NIS2 (loi belge du 26 avril 2024) : l'énergie est un secteur essentiel. Un incident significatif est notifié par l'équipe sécurité au CCB : alerte précoce sous 24 h, notification sous 72 h, rapport final sous 1 mois. Toi, tu fournis faits, heures et preuves.`);
  const CAO81 = L(`CAO/CCT nr. 81: controle van elektronische communicatie van werknemers mag alleen met een gekend doel en volgens de procedure. IT opent nooit op eigen initiatief de mailbox of bestanden van een collega.`,
    `CCT n° 81 : le contrôle des communications électroniques des travailleurs n'est permis que dans un but connu et selon la procédure. L'IT n'ouvre jamais de sa propre initiative la boîte mail ou les fichiers d'un collègue.`);
  const KB = L(`Toetsenbord: Belgisch AZERTY is de norm, maar sommige collega's werken in QWERTY. Vraag het en stel Windows-taal + toetsenbordindeling juist in.`,
    `Clavier : l'AZERTY belge est la norme, mais certains collègues travaillent en QWERTY. Demande-le et règle la langue de Windows + la disposition du clavier.`);

  const BE = {
    bpOn: { sum: [LANG, HOL, L(`Plan de levering niet op een feestdag of brugdag; check ook de badgetoegang tot de Belgische site.`, `Ne planifie pas la livraison un jour férié ou de pont ; vérifie aussi l'accès badge au site belge.`)],
      n: { t4: [HOL], t5: [KB, L(`Windows-taal (NL/FR/EN) kiezen vóór de eerste aanmelding: achteraf wijzigen kost tijd.`, `Choisir la langue de Windows (NL/FR/EN) avant la première connexion : la changer après prend du temps.`)],
        t6: [LANG, L(`Geef de korte gebruikersgids in de taal van de gebruiker.`, `Donne le guide utilisateur court dans la langue de l'utilisateur.`)],
        t7: [L(`Formulier in NL of FR; alleen naam, tag en handtekening: geen privé-telefoon of adres (GDPR).`, `Formulaire en NL ou FR ; seulement nom, tag et signature : pas de téléphone privé ni d'adresse (RGPD).`)] } },
    bpOff: { sum: [CAO81, L(`In België kan de einddatum verschuiven (opzegtermijn, ziekte, akkoord). Bevestig de datum met HR vlak voor de deactivatie.`, `En Belgique, la date de fin peut bouger (préavis, maladie, accord). Confirme la date avec RH juste avant la désactivation.`), GDPR],
      n: { t2: [LANG], g1: [L(`Materiaal niet terug: HR/legal volgt op volgens het contract. IT dreigt niet en houdt geen loon in.`, `Matériel non rendu : RH/juridique assure le suivi selon le contrat. L'IT ne menace pas et ne retient rien sur le salaire.`)],
        t4: [CAO81, L(`Mailbox: automatisch antwoord en eventuele doorsturing alleen op vraag van HR/manager, beperkt in tijd, volgens procedure.`, `Boîte mail : réponse automatique et éventuel transfert seulement à la demande RH/manager, limités dans le temps, selon la procédure.`)],
        t5: [L(`Privébestanden van de gebruiker op het toestel: niet openen; laat ze vóór de teruggave zelf verwijderen.`, `Fichiers privés de l'utilisateur sur l'appareil : ne pas les ouvrir ; qu'il les supprime lui-même avant la restitution.`)] } },
    bpSwap: { sum: [LANG, KB], n: { t2: [L(`Lokale data die niet in OneDrive staat: de gebruiker kiest zelf wat mee moet; jij kijkt niet in privémappen (GDPR).`, `Données locales hors OneDrive : l'utilisateur choisit lui-même ; tu ne regardes pas dans ses dossiers privés (RGPD).`)], t3: [KB], t4: [L(`Swap-formulier in de taal van de gebruiker.`, `Formulaire de swap dans la langue de l'utilisateur.`)] } },
    bpWipe: { sum: [GDPR, L(`Einde levensduur: alleen via een erkende verwerker van elektronisch afval (WEEE/AEEA) die een certificaat van datavernietiging geeft. Bewaar dat certificaat bij het toestel in de inventaris.`, `Fin de vie : uniquement via un opérateur agréé de déchets électroniques (DEEE/AEEA) qui fournit un certificat de destruction des données. Conserve ce certificat avec l'appareil dans l'inventaire.`)],
      n: { g1: [CAO81, L(`Data van een vertrokken medewerker overdragen gebeurt alleen op schriftelijke vraag van manager/HR, volgens procedure.`, `Transférer les données d'un collaborateur parti se fait seulement sur demande écrite du manager/RH, selon la procédure.`)],
        t1: [L(`Wissen volgens een erkende methode (bv. NIST SP 800-88) en bewijs bewaren: dat is je verantwoording onder GDPR.`, `Effacer selon une méthode reconnue (ex. NIST SP 800-88) et garder la preuve : c'est ta justification RGPD.`)],
        e2: [L(`Uit dienst: erkende WEEE-verwerker + certificaat; nooit zelf verkopen of meegeven.`, `Hors service : opérateur DEEE agréé + certificat ; jamais vendre ou donner soi-même.`)] } },
    bpAcc: { sum: [GDPR, L(`Externe consultants (vaak via Belgische consultancykantoren): altijd een einddatum en een interne eigenaar; verleng alleen op vraag van die eigenaar.`, `Consultants externes (souvent via des sociétés belges de consultance) : toujours une date de fin et un propriétaire interne ; prolonger seulement à sa demande.`)],
      n: { g2: [L(`Gastaccounts: geen persoonsgegevens meer vragen dan nodig (naam, e-mail, bedrijf).`, `Comptes invités : ne pas demander plus de données que nécessaire (nom, e-mail, société).`)], w1: [L(`Review is ook je GDPR-bewijs: wie had toegang en waarom.`, `La revue est aussi ta preuve RGPD : qui avait accès et pourquoi.`)] } },
    bpInc: { sum: [HOL, LANG, NIS2],
      n: { t2: [LANG, HOL], g1: [NIS2], t3: [L(`Noteer vanaf de eerste minuut tijdstippen (detectie, impact, acties): het CCB-meldschema telt vanaf het moment van kennisname.`, `Note les heures dès la première minute (détection, impact, actions) : le délai CCB court à partir de la prise de connaissance.`)], w1: [HOL] } },
    bpAuth: { sum: [L(`De Authenticator-app op een privé-gsm vraagt het akkoord van de gebruiker. Weigert hij, bied dan het alternatief van het beleid (bv. FIDO-sleutel).`, `L'app Authenticator sur un GSM privé demande l'accord de l'utilisateur. S'il refuse, propose l'alternative prévue (ex. clé FIDO).`), LANG],
      n: { t2: [L(`Nieuwe privé-gsm: nooit de gsm zelf overnemen of privé-apps bekijken; de gebruiker registreert zelf.`, `Nouveau GSM privé : ne jamais prendre le GSM ni regarder les applis privées ; l'utilisateur enregistre lui-même.`)], t4: [NIS2] } },
    bpBit: { sum: [L(`Telewerk is in België wijdverspreid: identiteitscheck op afstand via videogesprek met badge of terugbellen op het gekende nummer, volgens procedure.`, `Le télétravail est très répandu en Belgique : vérification d'identité à distance par appel vidéo avec badge ou rappel sur le numéro connu, selon la procédure.`)],
      n: { t1: [L(`Op afstand: videogesprek + badge of terugbellen; nooit op basis van alleen een e-mail.`, `À distance : appel vidéo + badge ou rappel ; jamais sur base d'un simple e-mail.`)] } },
    bpNet: { sum: [L(`Telewerk: veel problemen komen van de thuisaansluiting (Belgische providers zoals Proximus, Telenet, Orange). Check eerst de storingspagina van de provider en of andere toestellen thuis werken.`, `Télétravail : beaucoup de problèmes viennent de la connexion domestique (opérateurs belges comme Proximus, Telenet, Orange). Vérifie d'abord la page de pannes de l'opérateur et si d'autres appareils fonctionnent.`)],
      n: { t1: [L(`Thuis: router herstarten, bekabeld testen, andere toestellen? Thuisnetwerk = verantwoordelijkheid van de gebruiker; IT helpt met de laptop.`, `À domicile : redémarrer le routeur, tester en filaire, autres appareils ? Réseau domestique = responsabilité de l'utilisateur ; l'IT aide pour le PC.`)], t4: [NIS2] } },
    bpPrint: { sum: [L(`Follow-me printen met badge beschermt persoonsgegevens op papier (GDPR): raad gebruikers aan om gevoelige documenten nooit direct te printen.`, `L'impression follow-me avec badge protège les données personnelles sur papier (RGPD) : conseille de ne jamais imprimer directement les documents sensibles.`)],
      n: { t1: [L(`Badge niet gekoppeld: gebruiker helpt zichzelf de volgende keer, toon het in zijn taal.`, `Badge non associé : montre-le dans sa langue pour qu'il se débrouille la prochaine fois.`)] } },
    bpRma: { sum: [HOL, L(`Technieker van de fabrikant ter plaatse: plan badge/begeleiding en een vrije werkplek; "volgende werkdag" telt zonder feestdagen.`, `Technicien du fabricant sur site : prévois badge/accompagnement et un poste libre ; « jour ouvrable suivant » se compte sans jours fériés.`)],
      n: { t3: [HOL, L(`Defecte schijf die terug moet naar de fabrikant: vraag de optie om de schijf te houden of laat ze eerst wissen (GDPR).`, `Disque défectueux à renvoyer au fabricant : demande l'option de garder le disque ou fais-le effacer d'abord (RGPD).`)] } },
    bpPhish: { sum: [NIS2, GDPR, L(`Tip voor privé (niet voor werkmail): verdachte privéberichten kun je doorsturen naar suspect@safeonweb.be (Safeonweb, CCB).`, `Conseil privé (pas pour le mail pro) : les messages privés suspects peuvent être transférés à suspect@safeonweb.be (Safeonweb, CCB).`)],
      n: { t2: [L(`Noteer tijdstip van klik/ingave en wat je deed: nodig voor de 24u/72u-termijnen.`, `Note l'heure du clic/de la saisie et tes actions : nécessaire pour les délais 24 h/72 h.`)], t3: [NIS2, GDPR] } },
    bpLoan: { sum: [L(`Leentoestel thuis of op verplaatsing: gebruiker volgt de IT-gebruiksrichtlijn; schade of verlies meldt hij meteen (verlies = mogelijk datalek, GDPR).`, `PC de prêt à domicile ou en déplacement : l'utilisateur suit la directive d'utilisation IT ; dommage ou perte à signaler tout de suite (perte = violation de données possible, RGPD).`), HOL],
      n: { w1: [HOL], t3: [L(`Verlies of diefstal: politieaangifte (PV) + meteen IT/security verwittigen om het toestel te blokkeren.`, `Perte ou vol : déclaration à la police (PV) + prévenir tout de suite l'IT/la sécurité pour bloquer l'appareil.`)] } },
    bpDesk: { sum: [L(`Codex over het welzijn op het werk (beeldschermwerk): de werkgever zorgt voor een geschikte beeldschermwerkplek. Meld ergonomische klachten (schermhoogte, licht) aan de preventieadviseur.`, `Code du bien-être au travail (travail sur écran) : l'employeur fournit un poste de travail sur écran adapté. Signale les plaintes ergonomiques (hauteur d'écran, éclairage) au conseiller en prévention.`)],
      n: { t1: [L(`Zie je een slechte opstelling (scherm te laag, tegenlicht)? Noteer het als probleem en verwijs naar de preventieadviseur.`, `Mauvaise installation (écran trop bas, contre-jour) ? Note-le comme problème et renvoie au conseiller en prévention.`)] } },
  };

  const hits = [];
  for (const s of C.sections) for (const b of s.blocks) if (b.type === `bpmn` && !b.beDone) hits.push([s, b]);
  for (const [sec, b] of hits) {
    b.beDone = true;
    b.items.forEach((p) => { if (BE[p.id]) p.be = BE[p.id]; });
    sec.blocks.splice(sec.blocks.indexOf(b), 0, { type: `callout`, kind: `info`, text: L(
      `<b>🇧🇪 BE-versie.</b> Klik bij een diagram op <i>Toon BE-versie</i>: je ziet dan per protocol wat in België anders is (taal, feestdagen, GDPR/GBA, NIS2/CCB, CAO 81, afvalverwerking, welzijn op het werk), en de stappen met een Belgische regel krijgen een 🇧🇪. Dit is algemene informatie, geen juridisch advies: HR, legal, DPO of security beslissen. <a href="docs/protocollen-be-nl.pdf" download>PDF BE (NL)</a> · <a href="docs/protocollen-be-fr.pdf" download>PDF BE (FR)</a>.`,
      `<b>🇧🇪 Version BE.</b> Clique sur <i>Afficher la version BE</i> sous un diagramme : tu vois pour chaque protocole ce qui change en Belgique (langue, jours fériés, RGPD/APD, NIS2/CCB, CCT 81, déchets électroniques, bien-être au travail), et les étapes avec une règle belge reçoivent un 🇧🇪. Information générale, pas un avis juridique : RH, juridique, DPO ou sécurité décident. <a href="docs/protocollen-be-fr.pdf" download>PDF BE (FR)</a> · <a href="docs/protocollen-be-nl.pdf" download>PDF BE (NL)</a>.`) });
  }
})();

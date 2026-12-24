/* Rules of the simulated workplace. No page code here, so it can be tested in Node.
   Every tool reads and changes the same `state` object. Texts are [en, fr, nl, ar]. */
(function (root) {
"use strict";
const M = {
  done: ["Done.", "Fait.", "Klaar.", "تم."],
  closed: ["This ticket is already resolved.", "Ce ticket est déjà résolu.", "Dit ticket is al opgelost.", "هذه التذكرة محلولة بالفعل."],
  needTicket: ["Open a ticket for this person first. No ticket, no change.", "Ouvre d'abord un ticket pour cette personne. Pas de ticket, pas de changement.", "Open eerst een ticket voor deze persoon. Geen ticket, geen wijziging.", "افتح أولاً تذكرة لهذا الشخص. لا تغيير بدون تذكرة."],
  needId: ["Check the person's identity in the ticket first.", "Vérifie d'abord l'identité de la personne dans le ticket.", "Controleer eerst de identiteit in het ticket.", "تحقق أولاً من هوية الشخص في التذكرة."],
  needNote: ["Write a work note of at least 15 characters first.", "Écris d'abord une note de travail d'au moins 15 caractères.", "Schrijf eerst een werknotitie van minstens 15 tekens.", "اكتب أولاً ملاحظة عمل من 15 حرفاً على الأقل."],
  needTest: ["Test together with the user before you resolve.", "Teste avec l'utilisateur avant de résoudre.", "Test samen met de gebruiker voor je oplost.", "اختبر مع المستخدم قبل إغلاق المشكلة."],
  needCode: ["Choose a resolution code.", "Choisis un code de résolution.", "Kies een oplossingscode.", "اختر رمز الحل."],
  notFixed: ["The user tests: it still does not work.", "L'utilisateur teste : cela ne marche toujours pas.", "De gebruiker test: het werkt nog niet.", "اختبر المستخدم: ما زال لا يعمل."],
  works: ["The user tests: it works.", "L'utilisateur teste : cela marche.", "De gebruiker test: het werkt.", "اختبر المستخدم: يعمل الآن."],
  resolved: ["Ticket resolved.", "Ticket résolu.", "Ticket opgelost.", "تم حل التذكرة."],
  bounceEvidence: ["Sent back: no test results in the ticket. Run a check first.", "Renvoyé : aucun résultat de test dans le ticket. Fais d'abord un contrôle.", "Teruggestuurd: geen testresultaten in het ticket. Doe eerst een controle.", "أُعيدت التذكرة: لا توجد نتائج فحص. نفّذ فحصاً أولاً."],
  bounceTeam: ["Sent back: this is not our area.", "Renvoyé : ce n'est pas notre domaine.", "Teruggestuurd: dit is niet ons domein.", "أُعيدت التذكرة: هذا ليس من اختصاصنا."],
  teamFixed: ["The team fixed it and sent the ticket back to you. Test with the user.", "L'équipe a réparé et te renvoie le ticket. Teste avec l'utilisateur.", "Het team loste het op en stuurt het ticket terug. Test met de gebruiker.", "أصلح الفريق المشكلة وأعاد التذكرة إليك. اختبر مع المستخدم."],
  soc: ["Security isolated the laptop and asks you: revoke the sessions and reset the password.", "La sécurité a isolé le portable et te demande : révoque les sessions et réinitialise le mot de passe.", "Security isoleerde de laptop en vraagt je: trek de sessies in en reset het wachtwoord.", "عزل فريق الأمن الجهاز ويطلب منك: إلغاء الجلسات وإعادة تعيين كلمة المرور."],
  chg: ["The team needs an emergency change to restore the service. See Changes.", "L'équipe a besoin d'un changement urgent pour rétablir le service. Voir Changements.", "Het team heeft een spoedwijziging nodig om de dienst te herstellen. Zie Wijzigingen.", "يحتاج الفريق إلى تغيير طارئ لاستعادة الخدمة. انظر التغييرات."],
  verified: ["Identity checked and noted.", "Identité vérifiée et notée.", "Identiteit gecontroleerd en genoteerd.", "تم التحقق من الهوية وتسجيلها."],
  tap: ["Temporary Access Pass created. The user registered the new phone with it.", "Temporary Access Pass créé. L'utilisateur a enregistré son nouveau téléphone.", "Temporary Access Pass aangemaakt. De gebruiker registreerde de nieuwe telefoon.", "تم إنشاء رمز TAP وسجّل المستخدم هاتفه الجديد به."],
  approvalAsked: ["The owner approved the access. It is written in the ticket.", "Le propriétaire a approuvé l'accès. C'est noté dans le ticket.", "De eigenaar keurde de toegang goed. Het staat in het ticket.", "وافق المالك على الوصول، وسُجل ذلك في التذكرة."],
  needApproval: ["Not allowed: the owner has not approved this access.", "Interdit : le propriétaire n'a pas approuvé cet accès.", "Niet toegestaan: de eigenaar heeft deze toegang niet goedgekeurd.", "غير مسموح: لم يوافق المالك على هذا الوصول."],
  evidenceLost: ["Restarted. On a suspicious laptop this destroys evidence. Call Security first.", "Redémarré. Sur un portable suspect, cela détruit des preuves. Appelle d'abord la sécurité.", "Herstart. Op een verdachte laptop vernietigt dit bewijs. Bel eerst Security.", "أُعيد التشغيل. في جهاز مشبوه يُتلف ذلك الأدلة. اتصل بالأمن أولاً."],
  restarted: ["Laptop restarted.", "Portable redémarré.", "Laptop herstart.", "أُعيد تشغيل الجهاز."],
  noEffect: ["Done, but nothing changed.", "Fait, mais rien n'a changé.", "Gedaan, maar er veranderde niets.", "تم، لكن لم يتغير شيء."],
  neighbour: ["The colleague at the next desk works normally.", "Le collègue du bureau voisin travaille normalement.", "De collega aan het bureau ernaast werkt normaal.", "الزميل في المكتب المجاور يعمل بشكل طبيعي."],
  neighbourToo: ["The colleague at the next desk has the same problem.", "Le collègue du bureau voisin a le même problème.", "De collega ernaast heeft hetzelfde probleem.", "الزميل المجاور لديه المشكلة نفسها."],
  majorEarly: ["Not proven yet. Show that more than one user is hit.", "Pas encore prouvé. Montre que plusieurs utilisateurs sont touchés.", "Nog niet bewezen. Toon dat meer dan één gebruiker getroffen is.", "لم يثبت ذلك بعد. أثبت أن أكثر من مستخدم متأثر."],
  major: ["Major incident declared. The other tickets are linked to this one.", "Incident majeur déclaré. Les autres tickets sont liés à celui-ci.", "Groot incident gemeld. De andere tickets zijn hieraan gekoppeld.", "أُعلن حادث كبير، ورُبطت التذاكر الأخرى به."],
  chgOrder: ["A change must be approved before it is carried out.", "Un changement doit être approuvé avant d'être exécuté.", "Een wijziging moet goedgekeurd zijn voor de uitvoering.", "يجب اعتماد التغيير قبل تنفيذه."],
  problem: ["Problem record created to look for the cause.", "Fiche problème créée pour chercher la cause.", "Probleemrecord aangemaakt om de oorzaak te zoeken.", "أُنشئ سجل مشكلة للبحث عن السبب."],
  noDelete: ["Do not delete the account: mail and files would be lost. Disable it.", "Ne supprime pas le compte : mails et fichiers seraient perdus. Désactive-le.", "Verwijder het account niet: mail en bestanden gaan verloren. Schakel het uit.", "لا تحذف الحساب: ستضيع الرسائل والملفات. عطّله بدلاً من ذلك."],
  mailFirst: ["First give the manager access to the mailbox.", "Donne d'abord au responsable l'accès à la boîte mail.", "Geef eerst de manager toegang tot de mailbox.", "امنح المدير أولاً الوصول إلى البريد."],
  accountFirst: ["Create the account first.", "Crée d'abord le compte.", "Maak eerst het account aan.", "أنشئ الحساب أولاً."],
  apCmdb: ["Set the device to Quarantine in the CMDB first.", "Mets d'abord l'appareil en Quarantaine dans la CMDB.", "Zet het toestel eerst op Quarantaine in de CMDB.", "ضع الجهاز أولاً في الحجر في CMDB."],
  apStock: ["Update the inventory list first.", "Mets d'abord la liste d'inventaire à jour.", "Werk eerst de inventarislijst bij.", "حدّث قائمة الجرد أولاً."],
  apAsked: ["Removal requested. The central team removes it once the Intune record is gone.", "Suppression demandée. L'équipe centrale l'exécute dès que la fiche Intune est supprimée.", "Verwijdering aangevraagd. Het centrale team voert dit uit zodra het Intune-record weg is.", "طُلب الحذف. ينفّذه الفريق المركزي بعد حذف سجل Intune."],
  apGone: ["Intune record deleted. The central team removed the device from Autopilot.", "Fiche Intune supprimée. L'équipe centrale a retiré l'appareil d'Autopilot.", "Intune-record verwijderd. Het centrale team haalde het toestel uit Autopilot.", "حُذف سجل Intune، وأزال الفريق المركزي الجهاز من Autopilot."],
  inUse: ["Stop: this device is in use by an employee.", "Stop : cet appareil est utilisé par un employé.", "Stop: dit toestel is in gebruik door een medewerker.", "توقف: هذا الجهاز مستخدم من قبل موظف."],
  entraBlocked: ["Entra refuses: the device is still registered in Autopilot.", "Entra refuse : l'appareil est encore enregistré dans Autopilot.", "Entra weigert: het toestel staat nog in Autopilot.", "يرفض Entra: الجهاز ما زال مسجلاً في Autopilot."],
  wipeEarly: ["Too early: remove it from Autopilot, Intune and Entra first.", "Trop tôt : retire-le d'abord d'Autopilot, d'Intune et d'Entra.", "Te vroeg: haal het eerst uit Autopilot, Intune en Entra.", "مبكر جداً: أزله أولاً من Autopilot وIntune وEntra."],
  wiped: ["Secure wipe finished. Certificate saved.", "Effacement sécurisé terminé. Certificat enregistré.", "Veilig wissen voltooid. Certificaat bewaard.", "اكتمل المسح الآمن وحُفظت الشهادة."],
  verifyFail: ["The final check fails. A step is still missing.", "Le contrôle final échoue. Il manque une étape.", "De eindcontrole mislukt. Er ontbreekt nog een stap.", "فشل التحقق النهائي. هناك خطوة ناقصة."],
  verifyOk: ["Final check passed. The device is Retired in the CMDB.", "Contrôle final réussi. L'appareil est Retiré dans la CMDB.", "Eindcontrole geslaagd. Het toestel staat op Afgevoerd in de CMDB.", "نجح التحقق النهائي، والجهاز خارج الخدمة في CMDB."],
  notReady: ["This laptop is not free in stock.", "Ce portable n'est pas libre en stock.", "Deze laptop is niet vrij in voorraad.", "هذا الجهاز غير متاح في المخزون."],
  tasksOpen: ["Some tasks are still open.", "Des tâches sont encore ouvertes.", "Er staan nog taken open.", "ما زالت هناك مهام مفتوحة."],
  locked: ["The laptop is locked by BitLocker. First unlock it with the right key.", "Le portable est verrouillé par BitLocker. Déverrouille-le d'abord avec la bonne clé.", "De laptop is vergrendeld door BitLocker. Ontgrendel hem eerst met de juiste sleutel.", "الجهاز مقفل بواسطة BitLocker. افتحه أولاً بالمفتاح الصحيح."],
  wrongKey: ["Wrong key. Compare the key ID on the laptop screen with the ID in Entra.", "Mauvaise clé. Compare l'ID à l'écran du portable avec l'ID dans Entra.", "Verkeerde sleutel. Vergelijk de sleutel-ID op het scherm met de ID in Entra.", "مفتاح خاطئ. قارن معرّف المفتاح على الشاشة بالمعرّف في Entra."],
  unlocked: ["Key accepted. Windows starts.", "Clé acceptée. Windows démarre.", "Sleutel aanvaard. Windows start.", "تم قبول المفتاح وبدأ Windows."],
  readLog: ["You are guessing. Read the Windows event log first.", "Tu devines. Lis d'abord le journal d'événements Windows.", "Je gokt. Lees eerst het Windows-logboek.", "أنت تخمّن. اقرأ أولاً سجل أحداث Windows."],
  webOk: ["Outlook on the web works. So the mailbox is fine and the fault is on the laptop.", "Outlook sur le web marche. La boîte mail va bien, la panne est sur le portable.", "Outlook op het web werkt. De mailbox is in orde, de fout zit op de laptop.", "يعمل Outlook على الويب، فالبريد سليم والعطل في الجهاز."],
  webFirst: ["First check Outlook on the web: is it the mailbox or the laptop?", "Vérifie d'abord Outlook sur le web : est-ce la boîte mail ou le portable ?", "Controleer eerst Outlook op het web: is het de mailbox of de laptop?", "افحص أولاً Outlook على الويب: هل المشكلة في البريد أم في الجهاز؟"],
  unknownCmd: ["Unknown command. Type help.", "Commande inconnue. Tape help.", "Onbekend commando. Typ help.", "أمر غير معروف. اكتب help."],
};
const TEAMS = ["Service desk", "On-site IT", "Workplace", "Network", "Applications", "Security"];
const CODES = ["Fixed on site", "Fixed by other team", "Access granted", "User guided", "Service restored"];
const clone = x => JSON.parse(JSON.stringify(x));
/* impact x urgency -> priority, 1 = high */
const priority = t => [[1, 2, 3], [2, 3, 4], [3, 4, 5]][t.impact - 1][t.urgency - 1];

const by = (list, id) => list.find(x => x.id === id);
const user = (s, id) => by(s.users, id), device = (s, id) => by(s.devices, id), ticket = (s, id) => by(s.tickets, id), service = (s, id) => by(s.services, id);
const deviceOf = (s, u) => s.devices.find(d => d.user === u);
const openTicket = (s, u) => s.tickets.find(t => (t.caller === u || t.subject === u) && t.state !== "Resolved");
const isUp = (s, id) => { const x = service(s, id); return x.up && x.needs.every(n => isUp(s, n)); };

/* Why can this device not reach a service? "" means it can. */
function blocker(s, d, id) {
  if (d.isolated) return "isolated";
  if (d.port === "off" && !d.wifi) return "noip";
  if (d.dns === "manual") return "dns";
  if (d.restart) return "restart";
  if (d.ztna === "stuck") return "ztna";
  return isUp(s, id) ? "" : "service";
}
/* Is the problem behind this ticket really gone? */
function fixed(s, t) {
  const u = user(s, t.caller), d = deviceOf(s, t.caller);
  switch (t.fault) {
    case "port": return d.port === "on";
    case "dns": case "restart": case "ztna": case "service": return !blocker(s, d, t.service);
    case "mfa": return u.mfa === "ok";
    case "access": return u.groups.includes(t.group);
    case "dock": return d.dock === "ok";
    case "bitlocker": return d.bitlocker !== "locked";
    case "driver": return d.driver !== "bad";
    case "disk": return d.disk !== "full";
    case "outlook": return d.outlook !== "broken";
    case "teams": return d.teams !== "wrong device";
    case "phish": return t.soc && u.revoked && u.pwReset;
    default: return t.tasks.every(k => TASKS[k](s, t));
  }
}
/* Request tasks tick themselves when the shared data is right. */
const dv = (s, t) => device(s, t.device), us = (s, t) => user(s, t.subject);
const TASKS = {
  quarantine: (s, t) => ["Quarantine", "Retired"].includes(dv(s, t).cmdb),
  inventory: (s, t) => dv(s, t).stock === "To recycle",
  autopilot: (s, t) => dv(s, t).apRequested,
  cloud: (s, t) => !dv(s, t).intune && !dv(s, t).autopilot && !dv(s, t).entra,
  wipe: (s, t) => dv(s, t).wiped,
  verify: (s, t) => dv(s, t).verified,
  disable: (s, t) => us(s, t).account === "disabled",
  revoke: (s, t) => us(s, t).revoked,
  mailbox: (s, t) => us(s, t).mailboxTo === us(s, t).manager,
  rights: (s, t) => !us(s, t).groups.length && !us(s, t).licence,
  collect: (s, t) => !deviceOf(s, t.subject) && s.devices.some(d => d.returnedBy === t.subject && d.stock === "In stock"),
  account: (s, t) => us(s, t).account === "enabled",
  group: (s, t) => us(s, t).groups.includes(t.group),
  licence: (s, t) => us(s, t).licence,
  laptop: (s, t) => !!deviceOf(s, t.subject),
  firstlogin: (s, t) => us(s, t).mfa === "ok" && !!deviceOf(s, t.subject) && deviceOf(s, t.subject).intune,
};

function ok(msg, extra) { return Object.assign({ ok: true, msg }, extra); }
const no = msg => ({ ok: false, msg });
function penal(t, points, why) { if (t) { t.score = Math.max(0, t.score - points); t.mistakes.push(why); } }

const A = {
  setField(s, { id, field, value }) {
    const t = ticket(s, id);
    if (t.state === "Resolved") return no(M.closed);
    if (!["impact", "urgency"].includes(field)) throw new Error("field");
    t[field] = +value; return ok(M.done);
  },
  note(s, { id, text }) {
    const t = ticket(s, id);
    if (t.state === "Resolved") return no(M.closed);
    if (text.trim().length < 15) return no(M.needNote);
    t.notes.push({ by: "You", text: text.trim() }); if (t.state === "New") t.state = "In progress";
    return ok(M.done);
  },
  /* something you saw on a screen, kept as a test result */
  saw(s, { id, text }) {
    const t = ticket(s, id); if (t && t.state !== "Resolved" && !t.evidence.includes(text)) t.evidence.push(text);
    return ok(M.done);
  },
  /* link a knowledge article to the ticket; this is not a test result */
  attach(s, { id, code }) {
    const t = ticket(s, id); if (!t || t.state === "Resolved") return no(M.noEffect);
    t.kb = t.kb || []; if (!t.kb.includes(code)) t.kb.push(code);
    return ok(M.done);
  },
  identity(s, { id }) {
    const t = ticket(s, id); if (t.state === "Resolved") return no(M.closed);
    t.identity = true; if (t.state === "New") t.state = "In progress"; return ok(M.verified);
  },
  askOwner(s, { id }) {
    const t = ticket(s, id); if (t.state === "Resolved") return no(M.closed);
    t.approved = true; t.notes.push({ by: "Owner", text: "Approved." }); return ok(M.approvalAsked);
  },
  assign(s, { id, team }) {
    const t = ticket(s, id);
    if (t.state === "Resolved") return no(M.closed);
    if (team === "On-site IT") { t.team = team; return ok(M.done); }
    if (!t.notes.some(n => n.by === "You")) return no(M.needNote);
    const right = { port: "Network", service: "Applications", phish: "Security" }[t.fault];
    if (team !== right) { t.moves++; penal(t, 10, M.bounceTeam); return no(M.bounceTeam); }
    if (t.fault === "phish") { t.soc = true; deviceOf(s, t.caller).isolated = true; t.notes.push({ by: team, text: "Laptop isolated." }); return ok(M.soc); }
    if (!t.evidence.length) { t.moves++; penal(t, 10, M.bounceEvidence); return no(M.bounceEvidence); }
    t.moves++;
    if (t.fault === "service") {
      if (!s.changes.length) s.changes.push({ id: "CHG-01", service: t.service, state: "To approve", ticket: t.id });
      return ok(M.chg);
    }
    deviceOf(s, t.caller).port = "on"; t.notes.push({ by: team, text: "Wall port was switched off. Port enabled." });
    return ok(M.teamFixed);
  },
  major(s, { id }) {
    const t = ticket(s, id);
    const same = s.tickets.filter(x => x.service === t.service && x.fault === t.fault && x.state !== "Resolved");
    if (t.fault !== "service" || same.length < 2) { penal(t, 10, M.majorEarly); return no(M.majorEarly); }
    t.major = true; same.forEach(x => { if (x !== t) x.parent = t.id; }); return ok(M.major);
  },
  problem(s, { id }) {
    const t = ticket(s, id);
    if (!s.problems.some(p => p.ticket === id)) s.problems.push({ id: "PRB-0" + (s.problems.length + 1), ticket: id, service: t.service || "", state: "Looking for the cause" });
    return ok(M.problem);
  },
  change(s, { id, step }) {
    const c = by(s.changes, id);
    if (step === "approve" && c.state === "To approve") { c.state = "Approved"; return ok(M.done); }
    if (step === "implement" && c.state === "Approved") { c.state = "Done"; service(s, c.service).up = true; return ok(M.teamFixed); }
    if (step === "implement" && c.state === "To approve") penal(ticket(s, c.ticket), 15, M.chgOrder);
    return no(M.chgOrder);
  },
  test(s, { id }) {
    const t = ticket(s, id);
    t.tested = fixed(s, t);
    return t.tested ? ok(M.works) : no(t.kind === "request" ? M.tasksOpen : M.notFixed);
  },
  resolve(s, { id, code }) {
    const t = ticket(s, id);
    if (t.state === "Resolved") return no(M.closed);
    if (!t.notes.some(n => n.by === "You")) return no(M.needNote);
    if (!CODES.includes(code)) return no(M.needCode);
    if (!t.tested) { penal(t, 5, M.needTest); return no(M.needTest); }
    if (!fixed(s, t)) { t.tested = false; return no(t.kind === "request" ? M.tasksOpen : M.notFixed); }
    t.priorityOk = priority(t) === t.expected; if (!t.priorityOk) t.score = Math.max(0, t.score - 10);
    t.state = "Resolved"; t.code = code;
    s.tickets.forEach(x => { if (x.parent === t.id && x.state !== "Resolved") { x.state = "Resolved"; x.code = code; x.byParent = true; } });
    return ok(M.resolved);
  },
  /* identity system */
  entra(s, { user: uid, op, group }) {
    const u = user(s, uid), t = openTicket(s, uid);
    if (!t) return no(M.needTicket);
    const sensitive = ["tap", "resetPassword", "bitlocker", "showKey"];
    if (sensitive.includes(op) && !t.identity) { penal(t, 15, M.needId); return no(M.needId); }
    if (u.account === "none" && op !== "create") return no(M.accountFirst);
    switch (op) {
      case "create": if (u.account === "none") u.account = "enabled"; return ok(M.done);
      case "disable": u.account = "disabled"; return ok(M.done);
      case "enable": u.account = "enabled"; return ok(M.done);
      case "revoke": u.revoked = true; return ok(M.done);
      case "resetPassword": u.pwReset = true; return ok(M.done);
      case "tap": u.mfa = "ok"; return ok(M.tap);
      case "mailbox": u.mailboxTo = u.manager; return ok(M.done);
      case "licence":
        if (u.licence && t.kind === "request" && u.leaving && !u.mailboxTo) { penal(t, 10, M.mailFirst); return no(M.mailFirst); }
        u.licence = !u.licence; return ok(M.done);
      case "addGroup":
        if (!t.approved) { penal(t, 15, M.needApproval); return no(M.needApproval); }
        if (!u.groups.includes(group)) u.groups.push(group); return ok(M.done);
      case "showKey": return ok(M.done);
      case "bitlocker": { const d = deviceOf(s, uid);
        if (!d || d.bitlocker !== "locked") return ok(M.noEffect);
        if (group !== d.keyId) { penal(t, 5, M.wrongKey); return no(M.wrongKey); }
        d.bitlocker = "open"; return ok(M.unlocked); }
      case "removeGroup": u.groups = u.groups.filter(g => g !== group); return ok(M.done);
      case "delete": penal(t, 20, M.noDelete); return no(M.noDelete);
    }
    throw new Error("entra " + op);
  },
  /* devices: CMDB, inventory, Autopilot, Intune, wipe */
  asset(s, { device: id, op, value }) {
    const d = device(s, id), t = s.tickets.find(x => x.device === id && x.state !== "Resolved");
    const guard = () => { if (d.user) { penal(openTicket(s, d.user), 20, M.inUse); return true; } return false; };
    switch (op) {
      case "cmdb": if (["Quarantine", "Retired"].includes(value) && guard()) return no(M.inUse);
        if (value === "Retired" && !d.verified) return no(M.verifyFail);
        if (value === "In use" && !d.user) return no(M.noEffect);
        d.cmdb = value; return ok(M.done);
      case "stock": if (guard()) return no(M.inUse); d.stock = value; return ok(M.done);
      case "apRequest": if (guard()) return no(M.inUse);
        if (d.cmdb !== "Quarantine") return no(M.apCmdb);
        if (d.stock !== "To recycle") return no(M.apStock);
        d.apRequested = true; if (!d.intune) d.autopilot = false; return ok(M.apAsked);
      case "intuneDelete": if (guard()) return no(M.inUse);
        d.intune = false; if (d.apRequested) { d.autopilot = false; return ok(M.apGone); } return ok(M.done);
      case "entraDelete": if (guard()) return no(M.inUse);
        if (d.autopilot) return no(M.entraBlocked); d.entra = false; return ok(M.done);
      case "wipe": if (guard()) return no(M.inUse);
        if (d.autopilot || d.intune || d.entra) { penal(t, 10, M.wipeEarly); return no(M.wipeEarly); }
        d.wiped = true; return ok(M.wiped);
      case "verify": if (guard()) return no(M.inUse);
        if (!d.wiped || d.autopilot || d.intune || d.entra || d.cmdb !== "Quarantine" || d.stock !== "To recycle") { penal(t, 5, M.verifyFail); return no(M.verifyFail); }
        d.verified = true; d.cmdb = "Retired"; return ok(M.verifyOk);
      case "collect": { if (!d.user) return no(M.noEffect);
        const x = openTicket(s, d.user); if (!x || !user(s, d.user).leaving) return no(M.inUse);
        d.returnedBy = d.user; d.user = null; d.cmdb = "In stock"; d.stock = "In stock"; return ok(M.done); }
      case "give": { const u = user(s, value);
        if (d.user || d.cmdb !== "In stock" || d.stock !== "In stock" || !d.autopilot || d.returnedBy) return no(M.notReady);
        if (!u || !openTicket(s, value) || deviceOf(s, value)) return no(M.needTicket);
        if (u.account !== "enabled") return no(M.accountFirst);
        d.user = value; d.cmdb = "In use"; d.stock = "Issued"; d.intune = true; d.entra = true; return ok(M.done); }
      case "sync": return ok(M.noEffect);
    }
    throw new Error("asset " + op);
  },
  /* what you do at the desk */
  desk(s, { device: id, op }) {
    const d = device(s, id), t = openTicket(s, d.user);
    const seen = (what) => { if (t && !t.evidence.includes(what)) t.evidence.push(what); };
    if (d.bitlocker === "locked" && !["cable", "neighbour"].includes(op)) return no(M.locked);
    switch (op) {
      case "rollback": if (d.driver !== "bad") return ok(M.noEffect);
        if (!t || !t.evidence.some(x => /^get-winevent/i.test(x))) { penal(t, 5, M.readLog); return no(M.readLog); }
        d.driver = "old version"; return ok(M.done);
      case "clean": if (d.disk !== "full") return ok(M.noEffect); d.disk = "ok"; return ok(M.done);
      case "webmail": seen("Outlook on the web checked"); return ok(M.webOk);
      case "profile": if (d.outlook !== "broken") return ok(M.noEffect);
        if (!t || !t.evidence.includes("Outlook on the web checked")) { penal(t, 5, M.webFirst); return no(M.webFirst); }
        d.outlook = "ok"; return ok(M.done);
      case "audio": if (d.teams !== "wrong device") return ok(M.noEffect); d.teams = "ok"; return ok(M.done);
      case "restart": if (d.infected && !d.isolated) { penal(t, 25, M.evidenceLost); return no(M.evidenceLost); }
        if (d.restart) { d.restart = false; d.lastBoot = "today 10:05"; return ok(M.restarted); } return ok(M.restarted);
      case "relogin": if (d.ztna === "stuck") { d.ztna = "on"; return ok(M.done); } return ok(M.noEffect);
      case "dock": if (d.dock === "fault") { d.dock = "ok"; return ok(M.done); } return ok(M.noEffect);
      case "cable": seen("cable changed"); return ok(M.noEffect);
      case "neighbour": { seen("colleague checked"); return ok(t && t.fault === "service" ? M.neighbourToo : M.neighbour); }
    }
    throw new Error("desk " + op);
  },
};
function act(s, name, args) { return A[name](s, args); }

/* Command line of one laptop. Output depends on the shared data. */
function run(s, id, line) {
  const d = device(s, id), t = d.user && openTicket(s, d.user), c = line.trim().toLowerCase().replace(/\s+/g, " ");
  const log = out => { if (t && !t.evidence.includes(line.trim())) t.evidence.push(line.trim()); return { out }; };
  const noip = (d.port === "off" && !d.wifi) || d.isolated;
  const target = (c.match(/(erp|intranet|files)\.example/) || [])[1];
  const svc = { erp: "erp", intranet: "portal", files: "files" }[target];
  if (!c) return { out: "" };
  if (d.bitlocker === "locked") return log(`BitLocker recovery\nEnter the recovery key for this drive.\nRecovery key ID: ${d.keyId}`);
  if (c === "help") return { out: "ipconfig /all\nping 192.0.2.1\nping intranet.example\nnslookup intranet.example\nTest-NetConnection erp.example -Port 3200\nGet-CimInstance Win32_OperatingSystem\nSet-DnsClientServerAddress -InterfaceAlias Ethernet -ResetServerAddresses\nipconfig /renew\nipconfig /flushdns\nGet-WinEvent -LogName System -MaxEvents 5\nGet-PSDrive C\nGet-Process | Sort-Object CPU -Descending | Select-Object -First 5" };
  if (/^ipconfig( \/all)?$/.test(c)) return log(noip
    ? "Ethernet adapter\n  Autoconfiguration IPv4 . : 169.254.18.77\n  Subnet Mask . . . . . . : 255.255.0.0\n  Default Gateway . . . . :"
    : `Ethernet adapter\n  DHCP Enabled . . . . . : Yes\n  IPv4 Address . . . . . : 192.0.2.${40 + s.devices.indexOf(d)}\n  Default Gateway . . . . : 192.0.2.1\n  DNS Servers . . . . . . : ${d.dns === "manual" ? "203.0.113.99  (set by hand)" : "192.0.2.10"}`);
  if (c === "ipconfig /renew") return log(noip ? "Unable to contact your DHCP server. Request has timed out." : "IP address renewed.");
  if (c === "ipconfig /flushdns") return { out: "Successfully flushed the DNS Resolver Cache." };
  if (/^ping \d/.test(c)) return log(noip ? "PING: transmit failed. General failure." : "Reply from 192.0.2.1: time<1ms TTL=64\nPackets: Sent = 4, Received = 4, Lost = 0");
  if (/^ping .+\.example$/.test(c)) return log(noip || d.dns === "manual" ? "Ping request could not find host. Please check the name and try again." : "Reply from 198.51.100.20: time=9ms TTL=120");
  if (/^nslookup /.test(c)) return log(noip || d.dns === "manual" ? `Server:  UnKnown\nAddress: ${noip ? "(none)" : "203.0.113.99"}\n*** Request timed out.` : "Server:  dns01.example\nAddress: 192.0.2.10\nName:    " + c.split(" ")[1] + "\nAddress: 198.51.100.20");
  if (/^test-netconnection /.test(c)) {
    if (!svc) return { out: "Use erp.example, intranet.example or files.example" };
    const b = blocker(s, d, svc);
    return log(`ComputerName     : ${target}.example\n` + (["noip", "isolated", "dns"].includes(b) ? "WARNING: Name resolution failed\n" : "RemoteAddress    : 198.51.100.20\n") + `TcpTestSucceeded : ${b ? "False" : "True"}`);
  }
  if (/^get-ciminstance (-classname )?win32_operatingsystem/.test(c)) return log(`LastBootUpTime : ${d.lastBoot}\nPending update : ${d.restart ? "BIOS and network client, restart required" : "none"}`);
  if (/^get-winevent -logname system/.test(c)) return log(d.driver === "bad"
    ? "Id    Level        Message\n1001  Error        The computer has rebooted from a bugcheck: 0x000000d1 (usbdock.sys)\n41    Critical     The system has rebooted without cleanly shutting down first\n7045  Information  A service was installed: USB dock driver 4.2 (2 days ago)"
    : "Id    Level        Message\n7036  Information  No errors in the last 5 events");
  if (/^get-psdrive( -name)? c$/.test(c)) return log(d.disk === "full" ? "Name  Used (GB)  Free (GB)\nC     236.1      1.4" : "Name  Used (GB)  Free (GB)\nC     121.0      116.5");
  if (/^get-process/.test(c)) return log("CPU(s)  ProcessName\n 41.2   msedge\n 30.8   ms-teams\n 12.1   explorer\n  9.7   OUTLOOK\n  4.0   svchost");
  if (/^set-dnsclientserveraddress .*-resetserveraddresses$/.test(c)) { d.dns = "auto"; return log("DNS servers now come from DHCP."); }
  if (/^restart-computer/.test(c)) { const r = A.desk(s, { device: id, op: "restart" }); return { out: r.msg[0], res: r }; }
  return { out: M.unknownCmd[0], unknown: true };
}
const api = { M, TEAMS, CODES, TASKS, clone, priority, user, device, ticket, service, deviceOf, openTicket, isUp, blocker, fixed, act, run };
if (typeof module !== "undefined") module.exports = api; else root.Engine = api;
})(this);

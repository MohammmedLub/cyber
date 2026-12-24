{
const E = Engine, D = Data, $ = i => document.getElementById(i), KEY = "it-workplace-1";
const LG = ["en", "fr", "nl", "ar"];
const esc = x => String(x ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const T = {
  brand: ["Virtual IT workplace", "Bureau IT virtuel", "Virtuele IT-werkplek", "مكتب الدعم التقني الافتراضي"],
  home: ["Missions", "Missions", "Missies", "المهام"], tickets: ["Tickets", "Tickets", "Tickets", "التذاكر"], diag: ["Diagnose", "Diagnostic", "Diagnose", "التشخيص"], cli: ["Laptop console", "Console du portable", "Laptopconsole", "وحدة التحكم"],
  entra: ["Entra ID", "Entra ID", "Entra ID", "Entra ID"], intune: ["Intune", "Intune", "Intune", "Intune"], autopilot: ["Autopilot", "Autopilot", "Autopilot", "Autopilot"], cmdb: ["CMDB", "CMDB", "CMDB", "CMDB"], stock: ["Inventory", "Inventaire", "Inventaris", "الجرد"],
  changes: ["Changes and problems", "Changements et problèmes", "Wijzigingen en problemen", "التغييرات والمشاكل"], map: ["Company map", "Carte de l'entreprise", "Bedrijfskaart", "خريطة الشركة"], insights: ["Incident totals", "Totaux des incidents", "Incidenttotalen", "إحصاءات الحوادث"],
  homeT: ["Your working day", "Ta journée de travail", "Je werkdag", "يوم عملك"],
  homeP: ["Solve each ticket with the tools in the menu. All tools share the same data: what you change in one, you see in the others.", "Résous chaque ticket avec les outils du menu. Tous partagent les mêmes données : un changement ici se voit partout.", "Los elk ticket op met de tools in het menu. Ze delen dezelfde gegevens: wat je hier wijzigt, zie je overal.", "حُلّ كل تذكرة بالأدوات في القائمة. كل الأدوات تتشارك البيانات نفسها، فما تغيره في واحدة تراه في الأخرى."],
  code: ["Protocol", "Protocole", "Protocol", "البروتوكول"], mission: ["Mission", "Mission", "Missie", "المهمة"], level: ["Level", "Niveau", "Niveau", "المستوى"], score: ["Score", "Score", "Score", "النتيجة"], state: ["State", "État", "Status", "الحالة"], user: ["User", "Utilisateur", "Gebruiker", "المستخدم"], prio: ["Priority", "Priorité", "Prioriteit", "الأولوية"],
  open: ["Open", "Ouvrir", "Openen", "افتح"], outage: ["Start the big outage", "Lancer la grande panne", "Start de grote storing", "ابدأ العطل الكبير"], outageP: ["Do this last: it stops the ERP for everyone.", "À faire en dernier : l'ERP s'arrête pour tous.", "Doe dit als laatste: het ERP valt uit voor iedereen.", "اترك هذا للنهاية، فهو يوقف ERP للجميع."],
  reset: ["Start again from zero", "Recommencer à zéro", "Opnieuw beginnen", "ابدأ من الصفر"], sure: ["Click again to erase your progress", "Clique encore pour effacer ta progression", "Klik nog eens om je voortgang te wissen", "انقر مرة أخرى لمسح تقدمك"],
  says: ["The user says", "L'utilisateur dit", "De gebruiker zegt", "يقول المستخدم"], effect: ["Business effect", "Effet pour l'entreprise", "Effect voor het bedrijf", "الأثر على العمل"],
  step: ["Show the next step", "Montrer l'étape suivante", "Toon de volgende stap", "أظهر الخطوة التالية"], proto: ["Protocol", "Protocole", "Protocol", "البروتوكول"], protoP: ["Try it yourself first. Open a step only when you are stuck.", "Essaie d'abord seul. Ouvre une étape seulement si tu es bloqué.", "Probeer eerst zelf. Open een stap alleen als je vastzit.", "حاول بنفسك أولاً، وافتح خطوة فقط عند الحاجة."],
  tell: ["What to tell the user", "Que dire à l'utilisateur", "Wat zeg je tegen de gebruiker", "ماذا تقول للمستخدم"], risk: ["Risk", "Risque", "Risico", "الخطر"], escal: ["Escalate when", "Escalader quand", "Escaleren wanneer", "صعّد عندما"], result: ["Result", "Résultat", "Resultaat", "النتيجة"], clean: ["No mistakes.", "Aucune erreur.", "Geen fouten.", "بدون أخطاء."], wrongP: ["Priority was not right. Correct:", "La priorité n'était pas juste. Correcte :", "De prioriteit klopte niet. Juist:", "الأولوية غير صحيحة. الصحيحة:"], hints: ["Steps shown:", "Étapes affichées :", "Getoonde stappen:", "الخطوات المعروضة:"],
  impact: ["Impact", "Impact", "Impact", "التأثير"], urgency: ["Urgency", "Urgence", "Urgentie", "الاستعجال"], high: ["1 High", "1 Élevé", "1 Hoog", "1 عالٍ"], mid: ["2 Medium", "2 Moyen", "2 Middel", "2 متوسط"], low: ["3 Low", "3 Faible", "3 Laag", "3 منخفض"],
  note: ["Work note", "Note de travail", "Werknotitie", "ملاحظة عمل"], save: ["Save note", "Enregistrer la note", "Notitie opslaan", "حفظ الملاحظة"], assign: ["Assign to team", "Attribuer à l'équipe", "Toewijzen aan team", "تحويل إلى فريق"], ident: ["Check identity", "Vérifier l'identité", "Identiteit controleren", "التحقق من الهوية"], owner: ["Ask the owner for approval", "Demander l'accord du propriétaire", "Goedkeuring van eigenaar vragen", "طلب موافقة المالك"], major: ["Declare major incident", "Déclarer incident majeur", "Groot incident melden", "إعلان حادث كبير"], prob: ["Create problem record", "Créer une fiche problème", "Probleemrecord maken", "إنشاء سجل مشكلة"],
  test: ["Test with the user", "Tester avec l'utilisateur", "Testen met de gebruiker", "الاختبار مع المستخدم"], resolve: ["Resolve", "Résoudre", "Oplossen", "إغلاق التذكرة"], rcode: ["Resolution code", "Code de résolution", "Oplossingscode", "رمز الحل"], evid: ["Test results saved in the ticket", "Résultats de test dans le ticket", "Testresultaten in het ticket", "نتائج الفحص المحفوظة"], none: ["None yet", "Encore aucun", "Nog geen", "لا يوجد بعد"], tasks: ["Tasks (they tick themselves when the systems are right)", "Tâches (cochées quand les systèmes sont corrects)", "Taken (vinken zichzelf af als de systemen kloppen)", "المهام (تُعلَّم تلقائياً عندما تصبح الأنظمة صحيحة)"],
  all: ["All", "Tous", "Alle", "الكل"], find: ["Search", "Rechercher", "Zoeken", "بحث"], dev: ["Laptop", "Portable", "Laptop", "الجهاز"], desk: ["At the desk", "Au bureau", "Aan het bureau", "في مكان العمل"], cmd: ["Command (type help)", "Commande (tape help)", "Commando (typ help)", "الأمر (اكتب help)"], runs: ["Run", "Exécuter", "Uitvoeren", "تنفيذ"],
  dRestart: ["Restart laptop", "Redémarrer le portable", "Laptop herstarten", "إعادة تشغيل الجهاز"], dRelogin: ["Sign in again to secure access", "Reconnecter l'accès sécurisé", "Opnieuw aanmelden bij veilige toegang", "إعادة الدخول للوصول الآمن"], dDock: ["Reset the dock", "Réinitialiser le dock", "Dock resetten", "إعادة ضبط القاعدة"], dCable: ["Change the cable", "Changer le câble", "Kabel vervangen", "تبديل الكابل"], dNeighbour: ["Check the colleague's desk", "Vérifier chez le collègue", "Bij de collega controleren", "فحص مكتب الزميل"],
  dRollback: ["Roll back the last driver", "Revenir au pilote précédent", "Vorige driver terugzetten", "إعادة التعريف السابق"], dClean: ["Clean temporary files", "Nettoyer les fichiers temporaires", "Tijdelijke bestanden opruimen", "تنظيف الملفات المؤقتة"], dWebmail: ["Open Outlook on the web", "Ouvrir Outlook sur le web", "Outlook op het web openen", "فتح Outlook على الويب"], dProfile: ["Make a new Outlook profile", "Créer un nouveau profil Outlook", "Nieuw Outlook-profiel maken", "إنشاء ملف Outlook جديد"], dAudio: ["Choose the headset in Teams", "Choisir le casque dans Teams", "Headset kiezen in Teams", "اختيار السماعة في Teams"],
  prioP: ["Several departments stopped: 1 and 1. Security: 2 and 1. One person cannot work: 2 and 2. There is another way to work: 3 and 2. Only annoying: 3 and 3.", "Plusieurs départements arrêtés : 1 et 1. Sécurité : 2 et 1. Une personne ne peut pas travailler : 2 et 2. Il y a une autre solution : 3 et 2. Seulement gênant : 3 et 3.", "Meerdere afdelingen liggen stil: 1 en 1. Beveiliging: 2 en 1. Eén persoon kan niet werken: 2 en 2. Er is een andere manier: 3 en 2. Alleen vervelend: 3 en 3.", "توقف عدة أقسام: 1 و1. أمن: 2 و1. شخص واحد لا يستطيع العمل: 2 و2. يوجد بديل: 3 و2. مزعج فقط: 3 و3."],
  again: ["Start again", "Recommencer", "Opnieuw", "من جديد"], found: ["Use this protocol", "Utilise ce protocole", "Gebruik dit protocol", "استخدم هذا البروتوكول"], mapP: ["Click a department or service to see what it depends on. Coral means it is stopped now.", "Clique sur un service pour voir ses dépendances. Corail : arrêté maintenant.", "Klik op een afdeling of dienst om de afhankelijkheden te zien. Koraal betekent: nu uitgevallen.", "انقر على قسم أو خدمة لرؤية ما تعتمد عليه. اللون المرجاني يعني أنها متوقفة الآن."], mapN: ["A general model of a large energy company, not the internal structure of TotalEnergies.", "Modèle général d'une grande entreprise d'énergie, pas la structure interne de TotalEnergies.", "Een algemeen model van een groot energiebedrijf, niet de interne structuur van TotalEnergies.", "نموذج عام لشركة طاقة كبيرة، وليس الهيكل الداخلي لشركة TotalEnergies."],
  l1: ["Departments and their work", "Départements et leur travail", "Afdelingen en hun werk", "الأقسام وأعمالها"], l2: ["Applications", "Applications", "Applicaties", "التطبيقات"], l3: ["Infrastructure", "Infrastructure", "Infrastructuur", "البنية التحتية"],
  insP: ["Totals only, no names. These sample numbers are invented. Load the report.json that the pipeline makes on your own computer; the file stays in this browser.", "Seulement des totaux, sans noms. Ces chiffres d'exemple sont inventés. Charge le report.json créé sur ton ordinateur ; il reste dans ce navigateur.", "Alleen totalen, geen namen. Deze voorbeeldcijfers zijn verzonnen. Laad de report.json van je eigen computer; het bestand blijft in deze browser.", "إجماليات فقط دون أسماء. هذه الأرقام التجريبية مختلقة. حمّل ملف report.json من جهازك، وسيبقى داخل هذا المتصفح."], load: ["Load report.json", "Charger report.json", "report.json laden", "تحميل report.json"], badfile: ["This is not a report made by the pipeline.", "Ce n'est pas un rapport du pipeline.", "Dit is geen rapport van de pipeline.", "هذا ليس تقريراً من أداة المعالجة."], loaded: ["Your report", "Ton rapport", "Jouw rapport", "تقريرك"], sample: ["Sample", "Exemple", "Voorbeeld", "مثال"],
  fam: ["Problem family", "Famille de problème", "Probleemfamilie", "عائلة المشكلة"], cnt: ["Tickets", "Tickets", "Tickets", "التذاكر"], share: ["Share %", "Part %", "Aandeel %", "النسبة %"], med: ["Median hours", "Heures médianes", "Mediaan uren", "وسيط الساعات"], nore: ["Not reassigned %", "Non réattribués %", "Niet doorgestuurd %", "دون إعادة تحويل %"], unk: ["not classified", "non classés", "niet ingedeeld", "غير مصنفة"], cand: ["Candidates for problem management", "Candidats pour la gestion des problèmes", "Kandidaten voor probleembeheer", "مرشحة لإدارة المشاكل"], svc: ["Service", "Service", "Dienst", "الخدمة"],
  appr: ["Approve", "Approuver", "Goedkeuren", "موافقة"], impl: ["Carry out", "Exécuter", "Uitvoeren", "تنفيذ"], empty: ["Nothing here yet. The outage mission uses this screen.", "Rien ici pour l'instant. La mission de la grande panne utilise cet écran.", "Hier staat nog niets. De storingsmissie gebruikt dit scherm.", "لا شيء هنا بعد. مهمة العطل الكبير تستخدم هذه الشاشة."],
  foot: ["Training simulation. All people, devices and tickets are fictional. Not a Microsoft, ServiceNow or TotalEnergies product. Your progress stays in this browser.", "Simulation de formation. Personnes, appareils et tickets sont fictifs. Ce n'est pas un produit Microsoft, ServiceNow ou TotalEnergies. Ta progression reste dans ce navigateur.", "Trainingssimulatie. Alle personen, toestellen en tickets zijn verzonnen. Geen product van Microsoft, ServiceNow of TotalEnergies. Je voortgang blijft in deze browser.", "محاكاة تدريبية. كل الأشخاص والأجهزة والتذاكر خيالية. ليست منتجاً لشركات Microsoft أو ServiceNow أو TotalEnergies. يبقى تقدمك في هذا المتصفح."],
  tk: { quarantine: ["CMDB: Quarantine", "CMDB : Quarantine", "CMDB: Quarantine", "CMDB: Quarantine"], inventory: ["Inventory: To recycle", "Inventaire : To recycle", "Inventaris: To recycle", "الجرد: To recycle"], autopilot: ["Autopilot removal requested", "Suppression Autopilot demandée", "Autopilot-verwijdering aangevraagd", "طلب الحذف من Autopilot"], cloud: ["Gone from Autopilot, Intune and Entra", "Absent d'Autopilot, Intune et Entra", "Weg uit Autopilot, Intune en Entra", "محذوف من Autopilot وIntune وEntra"], wipe: ["Secure wipe", "Effacement sécurisé", "Veilig gewist", "مسح آمن"], verify: ["Final check", "Contrôle final", "Eindcontrole", "التحقق النهائي"], disable: ["Account disabled", "Compte désactivé", "Account uitgeschakeld", "تعطيل الحساب"], revoke: ["Sessions revoked", "Sessions révoquées", "Sessies ingetrokken", "إلغاء الجلسات"], mailbox: ["Mailbox given to manager", "Boîte mail donnée au responsable", "Mailbox naar manager", "منح البريد للمدير"], rights: ["Groups and licence removed", "Groupes et licence retirés", "Groepen en licentie verwijderd", "إزالة المجموعات والترخيص"], collect: ["Laptop back in stock", "Portable de retour en stock", "Laptop terug in voorraad", "إعادة الجهاز إلى المخزون"], account: ["Account created", "Compte créé", "Account aangemaakt", "إنشاء الحساب"], group: ["Role group added", "Groupe du rôle ajouté", "Rolgroep toegevoegd", "إضافة مجموعة الدور"], licence: ["Licence on", "Licence active", "Licentie aan", "تفعيل الترخيص"], laptop: ["Laptop given", "Portable remis", "Laptop gegeven", "تسليم الجهاز"], firstlogin: ["First sign-in works", "Première connexion réussie", "Eerste aanmelding werkt", "نجاح أول تسجيل دخول"] },
};
const NAV = ["home", "tickets", "diag", "cli", "cmdb", "stock", "autopilot", "intune", "entra", "changes", "map", "insights"];
const DESK = [["restart", "dRestart"], ["relogin", "dRelogin"], ["dock", "dDock"], ["cable", "dCable"], ["neighbour", "dNeighbour"], ["rollback", "dRollback"], ["clean", "dClean"], ["webmail", "dWebmail"], ["profile", "dProfile"], ["audio", "dAudio"]];

let mem = {}; try { mem = JSON.parse(localStorage[KEY] || "{}"); } catch (e) {}
let s = mem.s || E.clone(D.seed);
/* Progress saved by an older version gets the new missions added. */
for (const k of ["users", "devices", "tickets"]) D.seed[k].forEach(x => { if (!s[k].some(y => y.id === x.id)) s[k].push(E.clone(x)); });
let  steps = mem.steps || {}, li = LG.indexOf(new URLSearchParams(location.search).get("lang"));
if (li < 0) li = LG.indexOf(mem.l); if (li < 0) li = Math.max(0, LG.indexOf((navigator.language || "").slice(0, 2)));
let view = "home", tid = null, dev = "LAP-05", q = "start", sel = null, filt = { text: "", state: "" }, logs = {}, rep = window.SAMPLE_REPORT, own = false, draft = {}, sure = false;
const t = a => a[li], tr = k => t(T[k]);
const save = () => { try { localStorage[KEY] = JSON.stringify({ s, steps, l: LG[li] }); } catch (e) {} };
const say = r => { $("msg").textContent = r ? t(r.msg) : ""; $("msg").className = r && !r.ok ? "no" : ""; };
const btn = (act, label, x = "") => `<button type="button" data-a="${act}" ${x}>${esc(label)}</button>`;
const opts = (list, cur) => list.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${v == cur ? " selected" : ""}>${esc(l)}</option>`; }).join("");
const table = (heads, rows) => `<div class="scroll"><table><thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const uname = id => esc(E.user(s, id)?.name || "");
const tag = (x, k = "") => `<span class="tag ${k}">${esc(x)}</span>`;
const yes = b => b ? tag("Yes", "ok") : tag("No");
const main = x => x.id !== "INC-111";
const person = x => E.user(s, x.subject || x.caller);

const V = {
  home() {
    const done = s.tickets.filter(x => main(x) && x.state === "Resolved"), n = s.tickets.filter(main).length;
    return `<h1>${tr("homeT")}</h1><p>${tr("homeP")}</p><p><b>${done.length} / ${n}</b>${done.length ? ` · ${tr("score")} ${Math.round(done.reduce((a, x) => a + x.score, 0) / done.length)} / 100` : ""}</p>` +
      table([tr("code"), tr("mission"), tr("level"), tr("state"), tr("score"), ""], s.tickets.filter(main).map(x => { const m = D.story[x.id]; return [esc(m.code), esc(t(m.title)), m.level, tag(x.state, x.state === "Resolved" ? "ok" : ""), x.state === "Resolved" ? x.score : "", btn("ticket", tr("open"), `data-id="${x.id}" aria-label="${esc(tr("open") + " " + x.id)}"`)]; })) +
      `<div class="row">${s.tickets.some(x => x.id === "INC-110") ? "" : btn("outage", tr("outage"))}${btn("reset", sure ? tr("sure") : tr("reset"))}</div>${s.tickets.some(x => x.id === "INC-110") ? "" : `<p class="mute">${tr("outageP")}</p>`}`;
  },
  tickets() {
    if (tid) return ticketView(E.ticket(s, tid));
    return `<h1>${tr("tickets")}</h1><div class="row"><label>${tr("find")}<input id="ft" data-f="text" value="${esc(filt.text)}"></label><label>${tr("state")}<select id="fs" data-f="state">${opts([["", tr("all")], "New", "In progress", "Resolved"], filt.state)}</select></label></div><div id="list">${ticketList()}</div>`;
  },
  diag() {
    const go = q.startsWith("INC") ? D.story[q] : null;
    if (go) { const has = E.ticket(s, q); return `<h1>${tr("diag")}</h1><div class="panel"><h2>${esc(go.code)} · ${esc(t(go.title))}</h2><p>${tr("found")}:</p><ol>${go.steps.map(x => `<li>${esc(t(x))}</li>`).join("")}</ol><p><b>${tr("escal")}:</b> ${esc(t(go.esc))}</p><p><b>${tr("risk")}:</b> ${esc(t(go.risk))}</p><div class="row">${has ? btn("ticket", tr("open") + " " + q, `data-id="${q}"`) : ""}${btn("q", tr("again"), 'data-id="start"')}</div></div>`; }
    const n = D.tree[q];
    return `<h1>${tr("diag")}</h1><div class="panel"><h2>${esc(t(n.q))}</h2><div class="row">${n.a.map(([l, to]) => btn("q", t(l), `data-id="${to.split(":")[1]}"`)).join("")}</div>${q === "start" ? "" : btn("q", tr("again"), 'data-id="start"')}</div>`;
  },
  cli() {
    const d = E.device(s, dev);
    return `<h1>${tr("cli")}</h1><div class="row"><label>${tr("dev")}<select id="dv">${opts(s.devices.filter(x => x.user).map(x => [x.id, `${x.id} · ${E.user(s, x.user).name}`]), dev)}</select></label></div>` +
      (d.user ? `<div class="two"><div><pre id="out" tabindex="0">${esc((logs[dev] || "PS C:\\> ").trimEnd())}</pre><form id="cf" class="row"><label>${tr("cmd")}<input class="cli" id="ci" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="main">${tr("runs")}</button></form></div><div class="panel"><h2>${tr("desk")}</h2>${DESK.map(([o, k]) => `<div>${btn("desk", tr(k), `data-op="${o}"`)}</div>`).join("")}</div></div>` : "");
  },
  cmdb: () => `<h1>CMDB</h1>` + table(["Device", "Model", "User", "Status", ""], s.devices.map(d => [d.id, esc(d.model), uname(d.user), `<select data-as="cmdb" data-id="${d.id}" aria-label="Status ${d.id}">${opts(["In use", "In stock", "Quarantine", "Retired"], d.cmdb)}</select>`,
    d.user ? btn("asset", "Collect device", `data-op="collect" data-id="${d.id}"`) : `<div class="row"><select id="g-${d.id}" aria-label="User for ${d.id}" style="width:auto">${opts(s.users.filter(u => !E.deviceOf(s, u.id)).map(u => [u.id, u.name]))}</select>${btn("give", "Give to user", `data-id="${d.id}"`)}</div>`])),
  stock: () => `<h1>${tr("stock")}</h1>` + table(["Device", "Model", "Stock status", "Wiped", "", ""], s.devices.map(d => [d.id, esc(d.model), `<select data-as="stock" data-id="${d.id}" aria-label="Stock status ${d.id}">${opts(["Issued", "In stock", "To recycle"], d.stock)}</select>`, yes(d.wiped), btn("asset", "BIOS secure wipe", `data-op="wipe" data-id="${d.id}"`), btn("asset", "Final check", `data-op="verify" data-id="${d.id}"`)])),
  autopilot: () => `<h1>Autopilot</h1>` + table(["Device", "Registered", "Removal requested", ""], s.devices.map(d => [d.id, yes(d.autopilot), yes(d.apRequested), btn("asset", "Request removal", `data-op="apRequest" data-id="${d.id}"`)])),
  intune: () => `<h1>Intune</h1>` + table(["Device", "User", "Managed", "Restart needed", "", ""], s.devices.map(d => [d.id, uname(d.user), yes(d.intune), d.intune && d.restart ? tag("Yes", "bad") : tag("No"), d.intune ? btn("asset", "Sync", `data-op="sync" data-id="${d.id}"`) : "", d.intune ? btn("asset", "Delete record", `data-op="intuneDelete" data-id="${d.id}"`) : ""])),
  entra() {
    const u = E.user(s, sel) || s.users[0]; sel = u.id;
    const o = (op, l) => btn("entra", l, `data-op="${op}"`);
    return `<h1>Entra ID</h1><div class="row"><label>${tr("user")}<select id="eu">${opts(s.users.map(x => [x.id, `${x.name} · ${x.dept}`]), u.id)}</select></label></div>` +
      table(["Account", "MFA", "Licence", "Sessions revoked", "Password reset", "Mailbox access"], [[tag(u.account, u.account === "enabled" ? "ok" : "bad"), esc(u.mfa), yes(u.licence), yes(u.revoked), yes(u.pwReset), uname(u.mailboxTo) || "–"]]) +
      `<div class="row">${u.account === "none" ? o("create", "Create account") : (u.account === "enabled" ? o("disable", "Disable account") : o("enable", "Enable account")) + o("revoke", "Revoke sessions") + o("resetPassword", "Reset password") + o("tap", "Create Temporary Access Pass") + o("licence", u.licence ? "Remove licence" : "Add licence") + o("mailbox", "Give mailbox to manager") + o("delete", "Delete account")}</div>` +
      `<h2>Groups</h2>${table(["Group", ""], u.groups.map(g => [esc(g), btn("entra", "Remove", `data-op="removeGroup" data-g="${esc(g)}" aria-label="Remove ${esc(g)}"`)]))}<div class="row"><label>Group<select id="gr">${opts(["GRP-Project-Files", "GRP-Procurement", "GRP-Finance", "GRP-CRM", "GRP-Managers"])}</select></label>${o("addGroup", "Add to group")}</div>` +
      `<h2>Devices</h2>` + table(["Device", "In Entra", ""], s.devices.filter(d => d.user === u.id || !d.user).map(d => [d.id, yes(d.entra), (d.keys || []).map(k => btn("entra", "Use BitLocker key " + k, `data-op="bitlocker" data-g="${k}"`)).join(" ") + (d.entra ? " " + btn("asset", "Delete device", `data-op="entraDelete" data-id="${d.id}"`) : "")]));
  },
  changes: () => `<h1>${tr("changes")}</h1>` + (s.changes.length + s.problems.length ? table(["Record", tr("svc"), tr("state"), ""], [...s.changes.map(c => [c.id, esc(E.service(s, c.service).name), tag(c.state, c.state === "Done" ? "ok" : ""), c.state === "Done" ? "" : `<div class="row">${btn("change", tr("appr"), `data-id="${c.id}" data-step="approve"`)}${btn("change", tr("impl"), `data-id="${c.id}" data-step="implement"`)}</div>`]), ...s.problems.map(p => [p.id, esc(p.service && E.service(s, p.service).name), tag(p.state), btn("ticket", p.ticket, `data-id="${p.ticket}"`)])]) : `<p>${tr("empty")}</p>`),
  map() {
    const deps = id => { const x = E.service(s, id); return [id, ...x.needs.flatMap(deps)]; };
    const p = s.processes.find(x => x[0] === sel), rel = new Set(p ? p[2].flatMap(deps) : E.service(s, sel) ? deps(sel) : []);
    const users = s.processes.filter(x => x[2].flatMap(deps).includes(sel)).map(x => x[0]);
    const cell = (id, l, up, on) => btn("sel", l, `data-id="${id}" class="${up ? "" : "down "}${on ? "rel" : ""}" aria-pressed="${sel === id}"`).replace(/aria-pressed="(true|false)"/, "");
    const lay = (h, c) => `<div class="layer"><h2>${h}</h2><div class="cells">${c}</div></div>`;
    return `<h1>${tr("map")}</h1><p>${tr("mapP")}</p><div class="layers">${lay(tr("l1"), s.processes.map(x => cell(x[0], `${x[0]}: ${t(x[1])}`, x[2].every(y => E.isUp(s, y)), sel === x[0] || users.includes(x[0]))).join(""))}${[2, 3].map(n => lay(tr("l" + n), s.services.filter(x => x.layer === n).map(x => cell(x.id, x.name, E.isUp(s, x.id), rel.has(x.id))).join(""))).join("")}</div><p class="mute">${tr("mapN")}</p>`;
  },
  insights() {
    const n = x => x == null ? "–" : Number(x).toLocaleString(LG[li]), max = Math.max(1, ...rep.families.map(f => +f.tickets || 0));
    return `<h1>${tr("insights")}</h1><p>${tr("insP")}</p><label>${tr("load")}<input type="file" id="rf" accept=".json,application/json"></label><h2>${own ? tr("loaded") : tr("sample")}: ${n(rep.total)} ${tr("cnt")}, ${n(rep.not_classified)} ${tr("unk")}</h2>` +
      table([tr("fam"), "", tr("cnt"), tr("share"), tr("med"), tr("nore")], rep.families.map(f => [esc(f.name), `<span class="bar" style="width:${Math.round(140 * f.tickets / max)}px"></span>`, n(f.tickets), n(f.share), n(f.median_hours), n(f.no_reassign_pct)])) +
      `<h2>${tr("cand")}</h2>` + table([tr("svc"), tr("fam"), tr("cnt"), tr("med")], (rep.problem_candidates || []).map(f => [esc(f.service), esc(f.family), n(f.tickets), n(f.median_hours)]));
  },
};
function ticketList() {
  const w = filt.text.toLowerCase(), rows = s.tickets.filter(x => (!filt.state || x.state === filt.state) && (x.id + " " + E.user(s, x.caller).name + " " + D.story[x.id].title.join(" ")).toLowerCase().includes(w));
  return rows.length ? table(["ID", tr("user"), tr("mission"), tr("prio"), tr("state"), ""], rows.map(x => [x.id, uname(x.caller), esc(t(D.story[x.id].title)), "P" + E.priority(x), tag(x.state, x.state === "Resolved" ? "ok" : ""), btn("ticket", tr("open"), `data-id="${x.id}" aria-label="${esc(tr("open") + " " + x.id)}"`)])) : `<p>${tr("none")}</p>`;
}
function ticketView(x) {
  const m = D.story[x.id], c = E.user(s, x.caller), ul = LG.indexOf(c.lang), done = x.state === "Resolved", dis = done ? "disabled" : "", k = steps[x.id] || 0, L = [[1, tr("high")], [2, tr("mid")], [3, tr("low")]];
  const both = a => `<p class="quote" lang="${c.lang}" dir="ltr">“${esc(a[ul])}”</p>${ul === li ? "" : `<p class="mute" dir="auto">${esc(t(a))}</p>`}`;
  const proc = s.processes.find(p => p[0] === c.dept), d = E.deviceOf(s, x.caller);
  const guide = `<h2>${tr("proto")} ${esc(m.code)}</h2>${done ? "" : `<p class="mute">${tr("protoP")}</p>`}<ol>${m.steps.slice(0, done ? 9 : k).map(y => `<li>${esc(t(y))}</li>`).join("")}</ol>${!done && k < m.steps.length ? btn("step", tr("step")) : ""}<h3>${tr("escal")}</h3><p>${esc(t(m.esc))}</p><h3>${tr("risk")}</h3><p>${esc(t(m.risk))}</p>${done || k >= m.steps.length ? `<h3>${tr("tell")}</h3>${both(m.tell)}` : ""}`;
  return `<div class="row"><h1>${x.id} · ${esc(t(m.title))}</h1>${tag(x.state, done ? "ok" : "")}${tag("P" + E.priority(x), E.priority(x) < 3 ? "bad" : "")}${x.major ? tag("Major", "bad") : ""}${x.parent ? tag("→ " + x.parent) : ""}</div>
  <ul class="chain"><li>${esc(c.name)}</li><li>${esc(c.dept)}</li>${proc ? `<li>${esc(t(proc[1]))}</li>` : ""}${x.service ? `<li${done ? "" : ' class="bad"'}>${esc(E.service(s, x.service).name)}</li>` : ""}${x.device ? `<li>${x.device}</li>` : ""}</ul>
  ${done && !x.byParent ? `<div class="panel"><h2>${tr("result")}: ${x.score} / 100</h2>${x.mistakes.length ? `<ul>${x.mistakes.map(y => `<li>${esc(t(y))}</li>`).join("")}</ul>` : `<p>${x.priorityOk ? tr("clean") : ""}</p>`}${x.priorityOk ? "" : `<p>${tr("wrongP")} P${x.expected}</p>`}<p class="mute">${tr("hints")} ${k} / ${m.steps.length}</p></div>` : ""}
  <div class="two"><div><h2>${tr("says")}</h2>${both(m.say)}<p><b>${tr("effect")}:</b> ${esc(t(m.effect))}</p>
  <div class="row"><label>${tr("impact")}<select data-tf="impact" ${dis}>${opts(L, x.impact)}</select></label><label>${tr("urgency")}<select data-tf="urgency" ${dis}>${opts(L, x.urgency)}</select></label></div><p class="mute">${tr("prioP")}</p>
  ${x.tasks.length ? `<h2>${tr("tasks")}</h2><ul class="tasks">${x.tasks.map(y => `<li>${E.TASKS[y](s, x) ? tag("✓", "ok") : tag("–")} ${esc(t(T.tk[y]))}</li>`).join("")}</ul>` : ""}
  <div class="row">${d ? btn("goto", tr("cli") + " " + d.id, `data-v="cli" data-d="${d.id}"`) : ""}${btn("goto", "Entra ID: " + person(x).name, `data-v="entra" data-u="${person(x).id}"`)}${x.device ? btn("goto", "CMDB", 'data-v="cmdb"') : ""}</div>
  <div class="row">${btn("identity", tr("ident") + (x.identity ? " ✓" : ""), dis)}${btn("askOwner", tr("owner") + (x.approved ? " ✓" : ""), dis)}${x.kind === "incident" ? btn("major", tr("major"), dis) + btn("problem", tr("prob")) : ""}</div>
  <label>${tr("note")}<textarea id="nt" ${dis}>${esc(draft[x.id])}</textarea></label>${btn("note", tr("save"), dis)}
  ${x.notes.length ? `<ul>${x.notes.map(n => `<li><b>${esc(n.by)}:</b> ${esc(n.text)}</li>`).join("")}</ul>` : ""}
  <p class="mute">${tr("evid")}: ${x.evidence.length ? x.evidence.map(esc).join(" · ") : tr("none")}</p>
  <div class="row"><label>${tr("assign")}<select id="tm" ${dis}>${opts(E.TEAMS, x.team)}</select></label>${btn("assign", tr("assign"), dis)}</div>
  <div class="row">${btn("test", tr("test") + (x.tested ? " ✓" : ""), dis)}<label>${tr("rcode")}<select id="rc" ${dis}>${opts([["", "–"], ...E.CODES], x.code || draft[x.id + "c"] || "")}</select></label><button type="button" class="main" data-a="resolve" ${dis}>${tr("resolve")}</button></div></div>
  <aside class="panel">${guide}</aside></div>`;
}
function draw(focus) {
  document.documentElement.lang = LG[li]; document.documentElement.dir = li === 3 ? "rtl" : "ltr";
  $("brand").textContent = tr("brand"); $("foot").textContent = tr("foot");
  $("langs").innerHTML = ["EN", "FR", "NL", "ع"].map((x, i) => `<button type="button" data-l="${i}" aria-pressed="${i === li}" aria-label="${["English", "Français", "Nederlands", "العربية"][i]}">${x}</button>`).join("");
  $("nav").innerHTML = NAV.map(k => `<button type="button" data-nav="${k}"${k === view ? ' aria-current="page"' : ""}>${esc(tr(k))}</button>`).join("");
  $("view").innerHTML = V[view](); const o = $("out"); if (o) o.scrollTop = o.scrollHeight;
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true });
}
const go = v => { view = v; sure = false; say(); draw(); $("view").focus({ preventScroll: true }); scrollTo(0, 0); };
/* Redraw after an action and keep keyboard focus on the same control. */
function acted(r, b) { say(r); save(); const at = b && [...b.attributes].filter(a => a.name.startsWith("data-")).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join(""); draw(at); }
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const x = b.dataset, a = x.a;
  if (x.l) { li = +x.l; save(); say(); return draw(`[data-l="${li}"]`); }
  if (x.nav) { tid = null; return go(x.nav); }
  if (!a) return;
  if (a !== "reset") sure = false;
  if (a === "ticket") { tid = x.id; return go("tickets"); }
  if (a === "goto") { if (x.d) dev = x.d; if (x.u) sel = x.u; return go(x.v); }
  if (a === "outage") { D.outage(s); save(); tid = "INC-110"; return go("tickets"); }
  if (a === "reset") { if (!sure) { sure = true; return draw('[data-a="reset"]'); } s = E.clone(D.seed); steps = {}; logs = {}; draft = {}; tid = null; save(); return go("home"); }
  if (a === "q") { q = x.id; return go("diag"); }
  if (a === "sel") { sel = x.id; return draw(`[data-a="sel"][data-id="${x.id}"]`); }
  if (a === "step") { steps[tid] = (steps[tid] || 0) + 1; save(); return draw('[data-a="step"]'); }
  if (a === "asset") return acted(E.act(s, "asset", { device: x.id, op: x.op }), b);
  if (a === "give") return acted(E.act(s, "asset", { device: x.id, op: "give", value: $("g-" + x.id).value }), b);
  if (a === "entra") return acted(E.act(s, "entra", { user: sel, op: x.op, group: x.g || $("gr").value }), b);
  if (a === "desk") return acted(E.act(s, "desk", { device: dev, op: x.op }), b);
  if (a === "change") return acted(E.act(s, "change", { id: x.id, step: x.step }), b);
  const args = { id: tid };
  if (a === "note") args.text = $("nt").value;
  if (a === "assign") args.team = $("tm").value;
  if (a === "resolve") args.code = $("rc").value;
  const r = E.act(s, a, args); if (a === "note" && r.ok) delete draft[tid];
  acted(r, b);
});
document.addEventListener("input", e => {
  const x = e.target; if (x.id === "nt") draft[tid] = x.value; if (x.id === "rc") draft[tid + "c"] = x.value;
  if (x.dataset.f) { filt[x.dataset.f] = x.value; $("list").innerHTML = ticketList(); }
});
document.addEventListener("change", e => {
  const x = e.target, d = x.dataset;
  if (x.id === "dv") { dev = x.value; say(); draw("#dv"); }
  else if (x.id === "eu") { sel = x.value; say(); draw("#eu"); }
  else if (d.as) acted(E.act(s, "asset", { device: d.id, op: d.as, value: x.value }), x);
  else if (d.tf) acted(E.act(s, "setField", { id: tid, field: d.tf, value: x.value }), x);
  else if (x.id === "rf" && x.files[0]) x.files[0].text().then(y => { const r = JSON.parse(y); if (!Array.isArray(r.families) || !(r.total >= 0)) throw 0; rep = r; own = true; say(); draw("#rf"); }).catch(() => say({ ok: false, msg: T.badfile }));
});
document.addEventListener("submit", e => {
  e.preventDefault(); const line = $("ci").value, r = E.run(s, dev, line);
  logs[dev] = (logs[dev] || "PS C:\\> ") + line + "\n" + (r.unknown ? t(E.M.unknownCmd) : r.out) + "\n\nPS C:\\> ";
  say(r.res); save(); draw("#ci");
});
if (!s.tickets.some(x => x.id === "INC-110")) sel = null;
const h = location.hash.slice(1); if (NAV.includes(h)) view = h; else if (E.ticket(s, h)) { tid = h; view = "tickets"; }
draw();
}

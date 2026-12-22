/* =====================================================================
   לומדת דו״ח 1 – גרסת טלפון
   - אותו תוכן כמו בלומדה המלאה, בתצוגה אנכית.
   - במקום flipcards: כרטיסי מידע פתוחים.
   - במקום הסימולציה: 3 שאלות מקרה.
   - ציון עד 100, מוצג בקטנה במסך האחרון.
   ===================================================================== */

const TOPICS = [
  { n: 1, label: "חשיבות דו״ח 1", short: "חשיבות", start: "lesson", blurb: "מי מדווח, מתי ואיך מבקרים" },
  { n: 2, label: "אופן מילוי הדו״ח", short: "מילוי הדו״ח", start: "statusTypes", blurb: "סטטוסים, הערות מערכת ודרכי בקרה" },
  { n: 3, label: "אישור הדו״ח", short: "אישור", start: "approval", blurb: "שמור ובדוק, שמור ואשר ותהליך הסגירה" },
  { n: 4, label: "דו״ח 1 דיגיטלי", short: "דיגיטלי", start: "digitalCalendar", blurb: "דיווח באפליקציה ואישור המפקד" },
  { n: 5, label: "נוהל עבודה ידנית", short: "עבודה ידנית", start: "manualWork", blurb: "דיווח טלפוני ודיווח בדוא״ל" },
  { n: 6, label: "תיקוני דו״ח 1", short: "תיקונים", start: "correctionWho", blurb: "מי מתקן, כללי תיקון ופערי דו״ח" }
];
// לכל שאלה משקל שווה: ללא טעויות – 100%, טעות אחת – 70%, שתיים – 40%, שלוש ומעלה – 20%.
const MISTAKE_FACTORS = [1, 0.7, 0.4, 0.2];

/* ---------- שאלות ---------- */
const QUIZ = [
  { q: "חייל נמצא בחופשה שנתית. בעת עדכון הדיווח במערכת, איזה שילוב סטטוסים מתאים למצבו?", opts: [
    { t: "סטטוס ראשי – חופשה שנתית; סטטוס משני – חופשה שנתית חובה.", ok: true, fb: "נכון! חופשה שנתית היא הסטטוס הראשי, והסטטוס המשני מפרט את סוג החופשה." },
    { t: "סטטוס ראשי – נוכח; סטטוס משני – חופשה.", fb: "לא נכון. ״נוכח״ אינו מתאר חייל שנמצא בחופשה שנתית." },
    { t: "סטטוס ראשי – מחוץ ליחידה; סטטוס משני – בתפקיד.", fb: "לא נכון. ״מחוץ ליחידה״ אינו הסטטוס המתאים לחופשה שנתית בדוגמה הזו." },
    { t: "סטטוס ראשי – חו״ל; סטטוס משני – חופשת מחלה.", fb: "לא נכון. חו״ל וחופשת מחלה אינם תואמים למצב המתואר בשאלה." }
  ] },
  { q: "כל הסטטוסים של החיילים מוזנים. מהו סדר הפעולות הנכון להשלמת הדיווח?", opts: [
    { t: "ללחוץ על ״שמור ובדוק״, לבדוק את הערות המערכת, ולאחר מכן ללחוץ על ״שמור ואשר דו״ח״.", ok: true, fb: "נכון! תחילה לוחצים על ״שמור ובדוק״, בוחנים את הערות המערכת ומתקנים לפי הצורך, ורק לאחר מכן מאשרים סופית." },
    { t: "ללחוץ על ״שמור ואשר דו״ח״ ולאחר מכן לבדוק את ההערות.", fb: "לא נכון. יש לבדוק את הערות המערכת לפני האישור הסופי, כדי לאשר דו״ח תקין." },
    { t: "לצאת מהמערכת ולחזור אליה כדי שהדו״ח יישמר.", fb: "לא נכון. יציאה מהמערכת וחזרה אליה אינן מחליפות את פעולת השמירה והבדיקה." },
    { t: "לייצא את הדו״ח לאקסל ולשלוח אותו לאישור.", fb: "לא נכון. ייצוא לאקסל אינו שלב באישור הדו״ח במערכת." }
  ] },
  { q: "לאחר בדיקה של הדיווח היומי מתברר שיש חיילים שעדיין לא הוזן עבורם שום סטטוס. באיזו אפשרות במערכת תשתמשו כדי לאתר אותם?", opts: [
    { t: "אי התאמה בדיווח.", fb: "לא נכון. ״אי התאמה בדיווח״ מתייחסת לנתונים שאינם תואמים, ולא בהכרח לדיווח חסר." },
    { t: "הערות מערכת.", fb: "לא נכון. ״הערות מערכת״ מציגות הערות ובדיקות, אך אינן המסנן הייעודי לאיתור מי שלא דווח." },
    { t: "פערי דיווח.", ok: true, fb: "נכון! ״פערי דיווח״ מאפשר לאתר חיילים שעבורם עדיין חסר דיווח או סטטוס." },
    { t: "ייצוא לאקסל.", fb: "לא נכון. ייצוא לאקסל מיועד להפקת קובץ, ולא לאיתור פערי דיווח במערכת." }
  ] },
  { multi: true, q: "אילו שלוש אפשרויות עומדות לרשותכם כדי לבדוק את תקינות דו״ח 1 במערכת?", hint: "סמנו את שלוש התשובות הנכונות.", opts: [
    { t: "אי התאמה בדיווח.", ok: true },
    { t: "הערות מערכת.", ok: true },
    { t: "פערי דיווח.", ok: true },
    { t: "ייצוא לאקסל, הדפסת הדו״ח ושליחת מייל." }
  ] },
  { q: "עד איזו שעה, בימי חול, על הפרט לדווח נוכחות באפליקציה ועד איזו שעה על המפקד לאשר את הדיווחים?", opts: [
    { t: "הפרט עד 13:00, המפקד עד 15:00.", fb: "לא נכון. 13:00 ו־15:00 הן שעות האישור של קצין המשא״ן, לא שעות הדיווח של הפרט והמפקד." },
    { t: "הפרט עד 10:15, המפקד עד 10:30.", ok: true, fb: "נכון! הפרט מדווח עד 10:15, המפקד מאשר עד 10:30, ואחר כך קצין המשא״ן מאשר סופית." },
    { t: "הפרט עד 10:30, המפקד עד 10:15.", fb: "לא נכון. סדר השעות הפוך: הפרט מדווח ראשון והמפקד מאשר אחריו." },
    { t: "הפרט והמפקד עד 12:00.", fb: "לא נכון. הדיווח עד 12:00 נוגע ליום שישי בלבד." }
  ] },
  { q: "הדו״ח כבר נסגר ומפקד מסגרת מגלה טעות בדיווח. מי רשאי לתקן אותה?", opts: [
    { t: "מפקד המסגרת בעצמו, דרך האפליקציה.", fb: "לא נכון. מפקד מסגרת לא יכול לתקן את הדו״ח בעצמו, אלא רק לפנות לסגל המשא״ן." },
    { t: "הפרט שהדיווח נוגע אליו.", fb: "לא נכון. הפרט אינו רשאי לתקן את הדו״ח לאחר סגירתו." },
    { t: "כל אחד, בכל זמן, בקובץ האקסל הריכוזי.", fb: "לא נכון. התיקון נעשה במערכת בלבד, ולא בקובץ אקסל." },
    { t: "סגל המשא״ן וקצין המשא״ן בלבד.", ok: true, fb: "נכון! רק סגל המשא״ן וקצין המשא״ן רשאים לתקן, ולאחר התיקון על מפקד המסגרת לאשר אותו." }
  ] },
  // שאלות מקרה – מחליפות את הסימולציה בגרסת הטלפון
  { caseQ: true, q: "אלירן שם טוב נמצא בחו״ל בחופשה. איזה שילוב סטטוסים יש להזין לו בטבלת הדיווח?", opts: [
    { t: "סטטוס ראשי – נמצא ביחידה; סטטוס משני – נוכח.", fb: "לא נכון. זה הדיווח הקודם של אלירן, והוא נמצא כעת בחו״ל." },
    { t: "סטטוס ראשי – חו״ל; סטטוס משני – חו״ל בחופשה (חובה).", ok: true, fb: "נכון! חו״ל הוא הסטטוס הראשי, והמשני מפרט שמדובר בחופשה (חובה)." },
    { t: "סטטוס ראשי – מחוץ ליחידה; סטטוס משני – בתפקיד.", fb: "לא נכון. ״מחוץ ליחידה – בתפקיד״ מתאים לחייל שנמצא בתפקיד מחוץ למסגרת הארגונית שלו." },
    { t: "סטטוס ראשי – חופשת מחלה; סטטוס משני – חו״ל בחופשה (חובה).", fb: "לא נכון. חופשת מחלה אינה תואמת לחייל שנמצא בחו״ל בחופשה." }
  ] },
  { caseQ: true, q: "לחצתם על ״שמור ובדוק״ ונפתחה הערת אזהרה: גילי סהר מדווחת בחו״ל בחופשה, אך היא נמצאת ביחידה. מה עושים?", opts: [
    { t: "סוגרים את ההערה ומאשרים את הדו״ח כמו שהוא.", fb: "לא נכון. הערת אזהרה אומנם אינה חוסמת, אבל הדיווח אינו תואם את המציאות ויש לתקן אותו לפני האישור." },
    { t: "סוגרים את ההערה, מתקנים את הדיווח ל״נמצא ביחידה״ ו״נוכח״, ולוחצים שוב על ״שמור ובדוק״.", ok: true, fb: "נכון! מתקנים את הסטטוסים, בודקים שוב שאין הערות, ורק אז מאשרים." },
    { t: "מוחקים את גילי סהר מהטבלה.", fb: "לא נכון. חייל לא נמחק מהדו״ח; מתקנים את הסטטוס שלו." },
    { t: "מייצאים את הדו״ח לאקסל ושולחים אותו.", fb: "לא נכון. ייצוא לאקסל אינו פותר את הערת המערכת." }
  ] },
  { caseQ: true, q: "בעת בדיקת הדו״ח הופיעה הערת מערכת בצבע אדום. מה משמעותה?", opts: [
    { t: "זו הערת חסימה: לא ניתן לסגור את הדו״ח לפני תיקון ההזנה.", ok: true, fb: "נכון! הערת חסימה מופיעה בצבע אדום וחוסמת את סגירת הדו״ח עד לתיקון." },
    { t: "זו הערת אזהרה בלבד, ואפשר להמשיך כרגיל.", fb: "לא נכון. הערת אזהרה מופיעה בצבע שחור ואינה חוסמת." },
    { t: "הדו״ח אושר סופית.", fb: "לא נכון. הערה אדומה אינה מעידה על אישור." },
    { t: "יש לייצא את הדו״ח לאקסל.", fb: "לא נכון. הערה אדומה דורשת תיקון של ההזנה, לא ייצוא." }
  ] }
];
const LETTERS = ["א", "ב", "ג", "ד", "ה"];
const quizState = QUIZ.map(() => ({ done: false, mistakes: 0 }));

/* ---------- עזרים ל-HTML ---------- */
const fig = (src, alt, inner = "") =>
  `<figure class="zoom-fig" data-zoom role="button" tabindex="0" aria-label="הגדלת התמונה: ${alt}"><div class="zoom-inner"><img src="${src}" alt="${alt}">${inner}</div><span class="zoom-badge">🔍 הקשה להגדלה</span></figure>`;
const phones = (...imgs) =>
  `<div class="card white phones ${imgs.length === 1 ? "one" : ""}">${imgs.map(([src, alt]) => `<div class="phone"><img src="${src}" alt="${alt}"></div>`).join("")}</div>`;
const infoCard = (iconHtml, title, body) =>
  `<div class="card info-card"><div class="info-icon">${iconHtml}</div><div class="info-body"><h3>${title}</h3>${body}</div></div>`;
const step = (cls, n, text) => `<div class="step ${cls}"><span class="num">${n}</span><span>${text}</span></div>`;

/* ---------- המסכים ---------- */
const SCREENS = [];
const add = (id, topic, section, html, opts = {}) => SCREENS.push({ id, topic, section, html, ...opts });

add("welcome", 0, "", `
  <div class="welcome">
    <p class="greeting">שלום, קורס משא״ן סדיר</p>
    <section class="course-card"><img src="assets/mountain.png" alt="הר עם דגל"><h1>לומדת דו״ח 1</h1><p class="sub">מגמת משא״ן</p></section>
    <button type="button" class="big-btn" data-next>לתחילת הלומדה!</button>
  </div>`, { dock: false });

add("overview", 0, "", `
  <h1 class="s-title center">מה נלמד היום?</h1>
  <ul class="topic-list">${TOPICS.map((t) => `<li><button type="button" class="topic-item" data-goto="${t.start}"><span class="num">${t.n}</span><span><strong>${t.label}</strong><small>${t.blurb}</small></span></button></li>`).join("")}</ul>
  <div class="center"><button type="button" class="big-btn" data-next>אני רוצה להתחיל</button></div>`, { dock: false });

add("lesson", 1, "חשיבות דו״ח 1", `
  <h1 class="s-title">חשיבות דו״ח 1</h1>
  ${[["control", "שליטה בכוח אדם"], ["person", "טיפול בפרט"], ["insight", "הפקת משמעויות למפקדים"], ["office", "ריכוז תנועות במשרד המשא״ן"]].map(([icon, title]) => `<div class="card info-card middle"><div class="info-icon"><img src="assets/ic-${icon}.png" alt=""></div><h3>${title}</h3></div>`).join("")}`);


add("reportFlow", 1, "חשיבות דו״ח 1", `
  <h1 class="s-title">דו״ח 1 = שיקוף תמונת המצב של כלל יחידות המשנה</h1>
  ${infoCard('<img src="assets/icon3.png" alt="">', "מי מדווח?", "<p>הפרט מדווח על עצמו ואז מפקד המסגרת מאשר.</p>")}
  ${infoCard('<img src="assets/icon2.png" alt="">', "מתי?", `<p>מזינים את הדו״ח בכל ימי השבוע ובערבי חג.</p><ul><li>הפרט יכול להזין באפליקציה בימי חול עד 10:15, והמפקד יכול לאשר עד 10:30.</li><li>ביום שישי ניתן לדווח עד 12:00, ובשבת בין 19:30 ל־23:00 (הפרט והמפקד).</li></ul>`)}
  ${infoCard('<img src="assets/icon1.png" alt="">', "בקרה + אישור סופי", `<p>סגלי המשא״ן יבדקו את הדו״ח.</p><ul><li>ביחידות פתוחות: קצין המשא״ן מאשר עד 13:00 בכל ימות השבוע.</li><li>ביחידות סגורות: עד 13:00, ובימי ראשון ובחזרה מחג – עד 15:00.</li></ul>`)}`);

add("statusTypes", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title">אופן מילוי הדו״ח</h1>
  <p class="s-sub">סטטוס לדיווח – קטגוריה המדווחת על החייל מדי יום.</p>
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">1</span>', "סטטוס ראשי", '<p>מתאר באופן כללי היכן נמצא החייל.</p><div class="eg">לדוגמה: חופשה שנתית.</div>')}
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">2</span>', "סטטוס מומלץ", "<p>הסטטוס שהמערכת ממליצה להזין לחייל. הזנה שאינה תואמת אותו תסומן במערכת כהערת אזהרה.</p>")}
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">3</span>', "סטטוס משני", '<p>מפרט את הסטטוס הראשי.</p><div class="eg">לדוגמה: חו״ל – חו״ל בחופשה (חובה).</div>')}`);

add("statusList", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title" style="font-size:21px">סטטוסים נפוצים בדיווח היומי ביחידה</h1>
  <div class="card">
    <div class="def"><strong>נוכח</strong><span>החייל נמצא ביחידת האם.</span></div>
    <div class="def"><strong>חופשת מחלה</strong><span>החייל נמצא בגימלים.</span></div>
    <div class="def"><strong>נעדר משירות שלא ברשות</strong><span>חייל נפקד.</span></div>
    <div class="def"><strong>חו״ל</strong><span>החייל נמצא בחופשה מחוץ לארץ (לאחר הגשת היתר יציאה לחו״ל).</span></div>
    <div class="def"><strong>מאושפז</strong><span>חייל המסופח ליחידת ר״ם 2 לאחר החלטה של גורם רפואי.</span></div>
    <div class="def"><strong>בקורס / בהכשרה</strong><span>חייל המסופח לקורס או להכשרה מקצועית לתקופה מוגדרת מראש, ובסיומה חוזר ליחידת האם שלו.</span></div>
  </div>
  <p class="note-green">נוהל ״ירוק בעיניים״ מופעל בדיגיטל בעת הפעלת ״כנס לאומי״, בתרגיל או במצב אמת.</p>`);

add("controlWays", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title">3 דרכים לבצע בקרה על נכונות הדו״ח</h1>
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">1</span>', "הערות מערכת", "<p>הערות אזהרה וחסימה שהמערכת מציגה.</p><p><strong>כשמופיעה הערת חסימה, לא ניתן לדווח את הסטטוס שנבחר.</strong></p>")}
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">2</span>', "פערי דיווח", "<p>חיילים שלא דווח עליהם שום סטטוס.</p><p><strong>יש לשים דגש על מסגרת ״ממתינים״.</strong></p>")}
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">3</span>', "אי התאמה בדיווח", "<p>חיילים שהדיווח עליהם אינו תואם את המלצות המערכת.</p><p><strong>פערי רישומות = אי התאמה בדיווח.</strong></p>")}`);

add("outsideUnit", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title">רישום סטטוס ״מחוץ ליחידה – בתפקיד״</h1>
  <div class="card"><p>הסטטוס ״מחוץ ליחידה – בתפקיד״ משמש לחיילים הנמצאים בתפקיד מחוץ למסגרת הארגונית שלהם.</p><div class="eg">לדוגמה: חובש מגדוד 727 שעושה יומית בבקעה.</div></div>
  <div class="note-important"><span class="badge">⚠ חשוב</span><br>סטטוס ״מחוץ ליחידה – בתפקיד״ <mark>לא ידווח ברציפות מעל 7 ימים</mark></div>`);

add("systemNotes", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title">הערות מערכת</h1>
  <div class="card"><p>המערכת מציגה הערות באופן אוטומטי, על סמך הנתונים שכבר מוזנים בה.</p><p>הערה קופצת כאשר יש אי התאמה בין מה שהוזן לבין היתרים או אינדיקציות במערכת.</p><div class="eg">לדוגמה: חייל נמצא ביחידה, אך הוזן עליו ״חו״ל בחופשה (חובה)״.</div></div>
  <p class="s-sub" style="margin-top:6px"><strong>הערות המערכת מתחלקות ל־2 סוגים:</strong></p>
  <div class="card" style="border-color:#c62828"><h3 style="color:#b3261e">הערת חסימה – בצבע אדום</h3><p>חוסמת את האפשרות לסגור את הדו״ח עקב הזנה לא תקינה של סטטוס.</p><div class="eg">לדוגמה: לא ניתן לדווח דח״ש למשרת קבע או חל״ת לחייל חובה.</div></div>
  <div class="card" style="border-color:#2b2b2b"><h3>הערת אזהרה – בצבע שחור</h3><p>אינה חוסמת את האפשרות לסגור את הדו״ח.</p><p>מיידעת אותנו במידע חשוב, ולעיתים משמשת התראה מקדימה לפני הערת חסימה.</p></div>`);


add("orgTree", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title" style="font-size:21px">בעזרת הכפתור ״הצג/הסתר עץ ארגוני״ ניתן לפתוח את עץ הסד״כ ולבחור מתוכו את היחידה שעליה רוצים למלא דו״ח 1</h1>
  ${fig("assets/page10.png", "מסך המערכת – עץ ארגוני")}`);

add("page11", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title" style="font-size:21px">לאחר בחירת החייל הרצוי, יש להזין בעמודות ״סטטוס ראשי״ ו״סטטוס משני״ את הדיווח המתאים</h1>
  ${fig("assets/page11.png", "מסך המערכת – הזנת סטטוס ראשי ומשני")}
  <p class="note-green">ניתן לייצא את דו״ח 1 לקובץ אקסל, לערוך מסמכי חייל, לארכב מסמכים ולשנותם.</p>`);

add("page12", 2, "אופן מילוי הדו״ח", `
  <h1 class="s-title" style="font-size:21px">ההזנה המרוכזת מתבצעת על ידי סגל המשא״ן או קצין המשא״ן בלבד!</h1>
  <p class="s-sub">ניתן גם לסנן את הרשימה בעזרת תפריט ״הצג״:</p>
  ${fig("assets/page12.png", "מסך המערכת – תפריט הצג", '<span class="hl hl-filter"></span>')}
  <div class="card"><strong>תפריט ״הצג״ – סינון הרשימה</strong><div class="eg">הכל · פערי דיווח · אי התאמה בדיווח · הערות</div></div>`);

add("approval", 3, "אישור הדו״ח", `
  <h1 class="s-title center">אישור הדו״ח</h1>
  <div class="card white center">
    <p>לאחר הזנת הדיווח לוחצים על ״שמור ובדוק״ ורואים אם יש הערות מערכת לדיווח.</p>
    <p>לאחר הבדיקה והתיקון לפי הצורך, ניתן ללחוץ על ״שמור ואשר דו״ח״.</p>
    <div class="demo-row"><span class="demo-btn">שמור ובדוק</span><span class="arrow">←</span><span class="demo-btn primary">שמור ואשר דו״ח</span></div>
  </div>`);

add("closing", 3, "אישור הדו״ח", `
  <h1 class="s-title">תהליך סגירת הדו״ח</h1>
  <div class="steps">
    ${step("s-default", 1, "בסיום הדיווח יעבור המפקד למסך אישור הדו״ח.")}
    ${step("s-default", 2, "סגלי המשא״ן יבצעו בקרה על הדיווחים.")}
    ${step("s-default", 3, "סגלי המשא״ן יוודאו את תקינות הדו״ח.")}
    ${step("s-default", 4, "קצין המשא״ן יאשר את הדו״ח.")}
  </div>`);

add("dailySummary", 3, "אישור הדו״ח", `
  <h1 class="s-title">דו״ח 1 – סיכום יום ריכוזי</h1>
  <p>לאחר לחיצה על ״אישור סופי״ של הדו״ח, ייפתח דו״ח אקסל ריכוזי.</p>
  ${fig("assets/page15.webp", "דוגמה לדו״ח 1 – סיכום יום ריכוזי")}`);

add("digitalCalendar", 4, "דו״ח 1 דיגיטלי", `
  <h1 class="s-title">דו״ח 1 דיגיטלי</h1>
  <div class="card"><p>האפליקציה מאפשרת לכל חייל ואיש קבע לדווח בעצמם, ומסייעת לשלוט בכוח האדם ביחידה.</p></div>
  ${fig("assets/page16.png", "לוח שנה המדגים הזנת דיווחים עתידיים")}
  <div class="card"><p>בשנת 2022 נוספה לדו״ח 1 האפשרות להזין דיווחים עתידיים. כלומר, הפרט יכול להזין ביום אחד את הסטטוסים שלו לכל השבוע.</p></div>`);

add("reportHours", 4, "דו״ח 1 דיגיטלי", `
  <h1 class="s-title">שעות הזנת הדו״ח</h1>
  <div class="times">
    <div class="time-box"><b>10:15</b><span>על הפרט לדווח נוכחות עד השעה</span></div>
    <div class="time-box"><b>10:30</b><span>על המפקד לאשר את הדיווחים עד השעה</span></div>
  </div>
  <p>בכל יום כל אחד מדווח נוכחות על עצמו, גם מי שמשמש כמפקד.</p>
  <div class="steps">
    ${step("s-default", 1, "תחילה הפרט מדווח נוכחות על עצמו באפליקציה.")}
    ${step("s-default", 2, "לאחר מכן המפקד מאשר את הדיווח באפליקציה.")}
    ${step("s-default", 3, "לבסוף קצין המשא״ן מאשר סופית את הדו״ח במערכת ״אופק״.")}
  </div>
  <p>השעות מתייחסות לימי חול. בחלק הבא נלמד איך מבצעים את שלושת השלבים.</p>`);

add("dStep1", 4, "דו״ח 1 דיגיטלי", `
  <span class="q-count">שלב 1 מתוך 5</span>
  <h1 class="s-title">דיווח ראשוני</h1>
  <p>ברירת המחדל של הדיווח היא שהחייל נמצא בבסיס.</p>
  ${phones(["assets/page18-1.webp", "מסך דיווח ראשוני באפליקציה"], ["assets/page18-2.webp", "מסך בחירת תאריך לדיווח"])}`);
add("dStep2", 4, "דו״ח 1 דיגיטלי", `
  <span class="q-count">שלב 2 מתוך 5</span>
  <h1 class="s-title">לא בבסיס?</h1>
  <p>אם אינכם נמצאים בבסיס, יש לדווח היכן אתם, מבין האפשרויות שיוצגו.</p>
  ${phones(["assets/digital-location-options.webp", "אפשרויות מיקום לדיווח"])}`);
add("dStep3", 4, "דו״ח 1 דיגיטלי", `
  <span class="q-count">שלב 3 מתוך 5</span>
  <h1 class="s-title">פירוט הדיווח</h1>
  <p>לאחר בחירת אפשרות הדיווח יש לפרט אותה.</p><p class="eg">לדוגמה: אם דיווחנו על חופשה, יש לבחור את סוג החופשה מבין האפשרויות.</p>
  ${phones(["assets/page20.webp", "מסך פירוט הדיווח"])}`);
add("dStep4", 4, "דו״ח 1 דיגיטלי", `
  <span class="q-count">שלב 4 מתוך 5</span>
  <h1 class="s-title">התרעה או חסימה</h1>
  <p>המערכת יכולה להתריע על דיווח שאינו תואם את המציאות, או לחסום אותו.</p><p class="eg">לדוגמה: לא ניתן לדווח על חופשה שנתית אם לא נותרו ימי חופשה.</p>
  ${phones(["assets/page21.webp", "מסך התראת מערכת על דיווח"])}`);
add("dStep5", 4, "דו״ח 1 דיגיטלי", `
  <span class="q-count">שלב 5 מתוך 5</span>
  <h1 class="s-title">צירוף אסמכתאות</h1>
  <p>יש דיווחים שמחייבים העלאת אסמכתא. המערכת תתריע על כך אוטומטית לאחר הזנת הדיווח.</p><p>ניתן לצרף עד 2 מסמכים ולבחור את טווח התאריכים שאליו הם רלוונטיים.</p>
  ${phones(["assets/page22.webp", "מסך בחירת טווח תאריכים"], ["assets/page22-2.webp", "מסך העלאת אסמכתאות"])}`);

add("newReportCheck", 4, "דו״ח 1 דיגיטלי", `
  <h1 class="s-title">בדיקת הדיווחים ואישור סופי</h1>
  <div class="steps">
    ${step("check-black", 1, "בעמודת ״פקיד״ קצין המשא״ן רואה אם הוזן דיווח נוכחות לפרט (סימון V).")}
    ${step("check-pink", 2, "בעמודת ״מפקד״ קצין המשא״ן רואה אם המפקד אישר את הדיווח (סימון V).")}
    ${step("check-blue", 3, "בעמודת ״ק. משא״ן״ קצין המשא״ן מסמן V על הדיווחים שהוא מאשר.")}
    ${step("check-green", 4, "לאחר שכלל המשרתים דיווחו וכל האישורים התקבלו, קצין המשא״ן מאשר סופית את הדו״ח.")}
  </div>
  ${fig("assets/page24.webp", "מסך המערכת – בדיקת דיווחים ואישורים", '<span class="hl hl-black"></span><span class="hl hl-pink"></span><span class="hl hl-blue"></span><span class="hl hl-green"></span>')}`);

add("manualWork", 5, "נוהל עבודה ידנית", `
  <h1 class="s-title">נוהל עבודה ידנית</h1>
  <div class="card"><p>הנוהל נועד למקרים שבהם היחידה אינה יכולה לדווח נוכחות במערכת.</p><div class="eg">לדוגמה: תרגיל או אימון, טיול יחידתי, שבוע נופש.</div></div>
  <p class="s-sub"><strong>יש 2 אפשרויות לדיווח ידני:</strong></p>
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">1</span>', "דיווח טלפוני", "<p>סגל המשא״ן מבצע את ההזנה. לאחר מכן אישור הדיווח נשלח למשימות של מפקד המסגרת, וכשיגיע למשרד (באותו היום או למחרת) עליו לאשר במערכת את דיווחי הנוכחות.</p>")}
  ${infoCard('<span class="info-icon letter" style="border:0;background:none">2</span>', "אסמכתא מהמסגרת בדוא״ל", "<p>סגל המשא״ן מבצע את ההזנה. לאחר מכן יש לקלוט את האסמכתא באמצעות האפשרות ״הוסף מסמך״ במסך דיווח הנוכחות.</p>")}`);

add("correctionWho", 6, "תיקוני דו״ח 1", `
  <h1 class="s-title">מי מתקן את הדו״ח לאחר סגירתו?</h1>
  <div class="card" style="border-color:#2e7d32"><h3 style="color:#2e7d32">✓ רשאים לתקן</h3><p><strong>סגל המשא״ן וקצין המשא״ן</strong> הם הגורמים היחידים הרשאים לתקן את הדו״ח לאחר סגירתו.</p></div>
  <div class="card" style="border-color:#c62828"><h3 style="color:#b3261e">✕ לא רשאי לתקן</h3><p><strong>מפקד מסגרת</strong> אינו יכול לתקן את הדו״ח בעצמו. אם נדרש תיקון, עליו לפנות לסגל המשא״ן, והם יבצעו אותו.</p></div>
  <div class="card"><p><strong>לאחר התיקון של סגל המשא״ן, על מפקד המסגרת לאשר אותו.</strong></p></div>`);


add("correctionRules", 6, "תיקוני דו״ח 1", `
  <h1 class="s-title">איך מתקנים את דו״ח 1?</h1>
  <div class="card"><h3>מתי נדרש תחקיר?</h3><p>כאשר משנים הזנה בדו״ח 1:</p>
    <div class="times" style="margin:0"><div class="time-box"><b style="font-size:21px">מעל 10 ימים</b><span>חייל סדיר</span></div><div class="time-box"><b style="font-size:21px">מעל 147 ימים</b><span>איש קבע</span></div></div>
  </div>
  <div class="steps">
    ${step("s-default", 1, "בוחרים את התאריך ואת החייל שעבורו רוצים לבצע את התיקון.")}
    ${step("s-default", 2, "רושמים את ההסבר לתיקון בשדה ״הערת משתמש״.")}
    ${step("s-default", 3, "ניתן לצרף מסמך המנמק את סיבת התיקון.")}
  </div>`);


add("reportGaps", 6, "תיקוני דו״ח 1", `
  <h1 class="s-title">פערי דו״ח 1</h1>
  <div class="steps">
    ${step("s-default", "•", "אישורי תיקונים שבוצעו ע״י ק. משא״ן.")}
    ${step("s-default", "•", "דיווח שלא אושר ע״י ק. משא״ן.")}
    ${step("s-default", "•", "דיווח שלא אושר ע״י מפקד המסגרת.")}
    ${step("s-default", "•", "הזנה חסרה מדיווחים קודמים.")}
  </div>`);

add("practiceIntro", 0, "תרגול", `
  <div class="center" style="padding-top:8vh">
    <h1 class="s-title center">תרגול</h1>
    <p style="font-size:22px;font-weight:700;margin-bottom:6px">כל הכבוד! סיימתם ללמוד.</p>
    <p style="font-size:20px">מוכנים להתחיל לתרגל?</p>
    <p class="s-sub">${QUIZ.length - 3} שאלות תרגול ועוד 3 שאלות מקרה.</p>
    <button type="button" class="big-btn" data-next>יאללה!</button>
  </div>`, { dock: false });

// שאלות
const quizHtml = (qi) => {
  const item = QUIZ[qi];
  const label = item.caseQ ? `שאלת מקרה ${qi - 5} מתוך 3` : `שאלה ${qi + 1} מתוך 6`;
  return `
    <span class="q-count">${label}</span>
    <h1 class="q-text">${item.q}</h1>
    <div class="opts" data-q="${qi}">
      ${item.opts.map((o, oi) => item.multi
        ? `<button type="button" class="opt" data-o="${oi}" aria-pressed="false"><span class="box"></span><span><b>${LETTERS[oi]}.</b> ${o.t}</span></button>`
        : `<button type="button" class="opt" data-o="${oi}"><span class="letter">${LETTERS[oi]}</span><span>${o.t}</span></button>`).join("")}
    </div>
    <p class="feedback ${item.multi ? "neutral" : ""}" id="fb${qi}">${item.hint || ""}</p>`;
};
QUIZ.forEach((item, qi) => {
  if (qi === 6) {
    add("refresh", 0, "תרגול", `
      <h1 class="s-title center">צריך רענון לפני שאלות המקרה?</h1>
      <p class="s-sub center">אפשר לחזור לכל נושא בלומדה. כשתהיו מוכנים – המשיכו לשאלות.</p>
      <ul class="topic-list">${TOPICS.map((t) => `<li><button type="button" class="topic-item" data-refresh="${t.start}"><span class="num">${t.n}</span><span><strong>${t.label}</strong><small>${t.blurb}</small></span></button></li>`).join("")}</ul>
      <div class="center"><button type="button" class="big-btn" data-next>המשך לשאלות מקרה</button></div>`, { dock: false });
  }
  add(`q${qi}`, 0, "תרגול", quizHtml(qi), { quiz: qi });
});

add("finish", 0, "תרגול", `
  <div class="finish">
    <p class="kicker">כל הכבוד!</p>
    <img class="finish-mountain" src="assets/mountain.png" alt="">
    <h1>סיימתם את הלומדה!</h1>
    <p class="final-score">ציון הלומדה הוא: <span id="scoreValue"></span></p>
    <button type="button" class="big-btn" id="restartBtn">לתחילת הלומדה</button>
  </div>`, { dock: false });

/* ---------- בנייה ---------- */
const app = document.getElementById("app");
SCREENS.forEach((s, i) => {
  const el = document.createElement("section");
  el.className = "screen";
  el.id = `scr-${s.id}`;
  el.innerHTML = s.html;
  app.appendChild(el);
  s.el = el;
  s.index = i;
});
const indexOf = (id) => SCREENS.findIndex((s) => s.id === id);

const dock = document.getElementById("dock");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const topicNav = document.getElementById("topicNav");
const sectionName = document.getElementById("sectionName");
const progressFill = document.getElementById("progressFill");
const returnPill = document.getElementById("returnPill");
let current = 0;
let cameFromRefresh = false;

topicNav.innerHTML = TOPICS.map((t) => `<button type="button" class="topic-btn" data-topic="${t.n}" aria-label="מעבר לנושא ${t.n}: ${t.label}"><span class="flag">${t.n}</span><small>${t.short}</small></button>`).join("");

const gateOpen = (s) => (s.quiz === undefined ? true : quizState[s.quiz].done);

function updateDock() {
  const s = SCREENS[current];
  const showDock = s.dock !== false;
  dock.hidden = !showDock;
  app.classList.toggle("no-dock", !showDock);
  const lite = !s.topic;
  dock.classList.toggle("lite", lite);
  topicNav.hidden = lite;
  document.documentElement.style.setProperty("--dock-h", lite ? "84px" : "126px");
  prevBtn.disabled = current === 0;
  const last = current === SCREENS.length - 1;
  nextBtn.hidden = last;
  nextBtn.disabled = !gateOpen(s);
  nextBtn.textContent = s.id === "reportGaps" ? "לתרגול ←" : "הבא ←";
  topicNav.querySelectorAll(".topic-btn").forEach((b) => {
    const n = Number(b.dataset.topic);
    b.classList.toggle("current", n === s.topic);
    b.classList.toggle("done", s.topic > 0 && n < s.topic);
    if (n === s.topic) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
  });
}

function showScreen(i, { scroll = true } = {}) {
  current = Math.max(0, Math.min(SCREENS.length - 1, i));
  SCREENS.forEach((s) => s.el.classList.toggle("active", s.index === current));
  const s = SCREENS[current];
  sectionName.textContent = s.section;
  progressFill.style.width = `${(current / (SCREENS.length - 1)) * 100}%`;
  // כפתור חזרה לדף הרענון – רק למי שקפץ לנושא מהדף
  if (!s.topic) cameFromRefresh = false;
  returnPill.hidden = !cameFromRefresh;
  if (s.id === "finish") renderScore();
  updateDock();
  if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
}
const goTo = (id) => showScreen(indexOf(id));

nextBtn.addEventListener("click", () => { if (!nextBtn.disabled) showScreen(current + 1); });
prevBtn.addEventListener("click", () => showScreen(current - 1));
topicNav.addEventListener("click", (e) => {
  const b = e.target.closest(".topic-btn");
  if (b) goTo(TOPICS[Number(b.dataset.topic) - 1].start);
});
returnPill.addEventListener("click", () => goTo("refresh"));
app.addEventListener("click", (e) => {
  const next = e.target.closest("[data-next]");
  if (next) return showScreen(current + 1);
  const go = e.target.closest("[data-goto]");
  if (go) return goTo(go.dataset.goto);
  const ref = e.target.closest("[data-refresh]");
  if (ref) { cameFromRefresh = true; return goTo(ref.dataset.refresh); }
});

/* ---------- שאלות: לוגיקה ---------- */
QUIZ.forEach((item, qi) => {
  const wrap = app.querySelector(`.opts[data-q="${qi}"]`);
  const fb = document.getElementById(`fb${qi}`);
  const btns = [...wrap.querySelectorAll(".opt")];
  const finish = () => { quizState[qi].done = true; updateDock(); };

  if (!item.multi) {
    btns.forEach((btn) => btn.addEventListener("click", () => {
      if (quizState[qi].done) return;
      const o = item.opts[Number(btn.dataset.o)];
      btn.classList.add(o.ok ? "right" : "wrong");
      fb.textContent = o.fb;
      fb.className = `feedback ${o.ok ? "ok" : "bad"}`;
      if (o.ok) { btns.forEach((b) => (b.disabled = true)); finish(); }
      else { quizState[qi].mistakes += 1; btn.disabled = true; }
    }));
    return;
  }
  // בחירה מרובה: צריך לסמן בדיוק את שלוש התשובות הנכונות
  btns.forEach((btn) => btn.addEventListener("click", () => {
    if (quizState[qi].done) return;
    const on = btn.classList.toggle("selected");
    btn.setAttribute("aria-pressed", String(on));
    const o = item.opts[Number(btn.dataset.o)];
    if (on && !o.ok) quizState[qi].mistakes = 1; // יש רק תשובה שגויה אחת, ולכן נספרת פעם אחת
    btns.forEach((b) => {
      b.classList.remove("right", "wrong");
      if (b.classList.contains("selected")) b.classList.add(item.opts[Number(b.dataset.o)].ok ? "right" : "wrong");
    });
    const picked = btns.filter((b) => b.classList.contains("selected")).map((b) => Number(b.dataset.o));
    const hasWrong = picked.some((k) => !item.opts[k].ok);
    const exact = picked.length === 3 && !hasWrong;
    if (exact) {
      fb.textContent = "נכון! שלוש האפשרויות משלימות זו את זו: אי התאמה בדיווח מאתרת נתונים שאינם תואמים, הערות מערכת מציגות התראות, ופערי דיווח מאתרים דיווחים חסרים.";
      fb.className = "feedback ok";
      btns.forEach((b) => (b.disabled = true));
      finish();
    } else if (hasWrong) {
      fb.textContent = "הבחירה בתשובה ד׳ אינה נכונה: ייצוא לאקסל, הדפסת הדו״ח ושליחת מייל אינן אפשרויות הבקרה המבוקשות. סמנו את שלוש אפשרויות הבדיקה במערכת.";
      fb.className = "feedback bad";
    } else {
      fb.textContent = picked.length ? `סימנתם ${picked.length} מתוך 3 התשובות הנכונות.` : item.hint;
      fb.className = "feedback neutral";
    }
  }));
});

/* ---------- ציון ---------- */
function renderScore() {
  const points = quizState.reduce((sum, q) => sum + MISTAKE_FACTORS[Math.min(q.mistakes, MISTAKE_FACTORS.length - 1)], 0);
  document.getElementById("scoreValue").textContent = Math.round((points / QUIZ.length) * 100);
}
document.getElementById("restartBtn").addEventListener("click", () => window.location.reload());

/* ---------- הגדלת תמונות ---------- */
const zoomOverlay = document.getElementById("zoomOverlay");
const zoomScroller = document.getElementById("zoomScroller");
const openZoom = (figure) => {
  zoomScroller.innerHTML = "";
  zoomScroller.appendChild(figure.querySelector(".zoom-inner").cloneNode(true));
  zoomOverlay.hidden = false;
  zoomScroller.scrollTo(0, 0);
};
const closeZoom = () => { zoomOverlay.hidden = true; zoomScroller.innerHTML = ""; };
app.addEventListener("click", (e) => { const f = e.target.closest("[data-zoom]"); if (f) openZoom(f); });
app.addEventListener("keydown", (e) => { const f = e.target.closest("[data-zoom]"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openZoom(f); } });
document.getElementById("zoomClose").addEventListener("click", closeZoom);

/* ---------- קרדיטים ---------- */
const creditOverlay = document.getElementById("creditOverlay");
document.getElementById("madorLogo").addEventListener("click", () => (creditOverlay.hidden = false));
document.getElementById("creditClose").addEventListener("click", () => (creditOverlay.hidden = true));
creditOverlay.addEventListener("click", (e) => { if (e.target === creditOverlay) creditOverlay.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeZoom(); creditOverlay.hidden = true; } });

window.__go = (id) => goTo(id); // לשימוש בבדיקות
showScreen(0, { scroll: false });

"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { createStoredValue } from "@/lib/use-stored"

export type Lang = "ar" | "en"

/** A bilingual string. Data (courses, alerts, explanations) carries both languages. */
export type L = { ar: string; en: string }

const dict = {
  appName: { ar: "مساري", en: "Masari" },
  appTagline: { ar: "مرشدك الأكاديمي الذكي", en: "Your AI academic advisor" },
  navDashboard: { ar: "الرئيسية", en: "Dashboard" },
  navChat: { ar: "اسأل مساري", en: "Ask Masari" },
  navSchedule: { ar: "جدولي", en: "My timetable" },

  // Timetable (/schedule): simulated from the registered courses, in the faculty's period times
  ttTitle: { ar: "جدولي الدراسي", en: "My timetable" },
  ttSection: { ar: "سكشن", en: "Section" },
  ttDays: { ar: "أيام الحضور", en: "Days on campus" },
  ttClasses: { ar: "محاضرة وسكشن في الأسبوع", en: "classes a week" },
  ttHours: { ar: "ساعة في الكلية أسبوعياً", en: "hours of class a week" },
  ttRest: { ar: "إجازة", en: "Day off" },
  ttDay: { ar: "اليوم", en: "Day" },
  ttEmpty: { ar: "مفيش مواد مسجلة الترم ده، فمفيش جدول.", en: "You aren't registered in any course this term, so there's no timetable." },
  ttFree: { ar: "فاضي", en: "Free" },

  // Timetable page: courses to register whose section is full, and the one email to the advisor about them
  regTitle: { ar: "مقررات لسه مسجلتهاش الترم ده", en: "Courses you haven't registered this term" },
  regOpenSub: {
    ar: "السكاشن دي مكتملة على سيستم الجامعة. التسجيل والإضافة والحذف شغالين لحد",
    en: "These sections are full on the university system. Registration and add/drop are open until",
  },
  regOver: { ar: "التسجيل خلص. آخر ميعاد كان", en: "Registration is over. The last day was" },
  regSendHintPaper: {
    ar: "هيفتحلك إيميل جاهز فيه بياناتك والمواد دي. المرشد هيوافق وإنت بتسجلها ورقي من إدارة البرنامج. الطلب ده بيتبعت مرة واحدة بس.",
    en: "Opens a ready email with your details and these courses. Your advisor approves and you register on paper at the program administration. You can send this request once.",
  },
  regSend: { ar: "ارسل طلب للمرشد الأكاديمي", en: "Send a request to your advisor" },
  regSendHint: {
    ar: "هيفتحلك إيميل جاهز فيه بياناتك والمواد دي، راجعه واضغط إرسال. الطلب ده بيتبعت مرة واحدة بس.",
    en: "Opens a ready email with your details and these courses; review it and press send. You can send this request once.",
  },
  regSent: { ar: "اتبعت طلبك للمرشد الأكاديمي", en: "Your request was sent to your advisor" },
  regSentHint: {
    ar: "مرشدك هيراجع الطلب ويرد عليك. لو اتأخر، روحله في ساعاته المكتبية.",
    en: "Your advisor will review it and reply. If it takes long, visit them in office hours.",
  },
  regReopen: { ar: "مبعتّش الإيميل؟ افتحه تاني", en: "Didn't send the email? Open it again" },
  regSendFailed: {
    ar: "الإيميل اتفتح بس الطلب ماتسجلش عندنا، دوس تاني.",
    en: "The email opened but the request wasn't saved here; press again.",
  },
  regClosed: { ar: "التسجيل قفل على سيستم الجامعة.", en: "Registration is closed on the university system." },
  regClosedPaper: {
    ar: "ينفع تسجل ورقي بس في الحالات الضرورية، من إدارة البرنامج، لحد",
    en: "Paper registration from the program administration is possible only in necessary cases, until",
  },
  regFull: { ar: "مكتمل", en: "full" },
  regAllFull: { ar: "كل السكاشن مكتملة", en: "All sections full" },
  regSeatsLeft: { ar: "مقاعد متاحة", en: "seats left" },
  regTo: { ar: "لـ", en: "To" },
  seatGoSent: { ar: "توجّه لجدولي لتتحقق من الطلب المرسل للمرشد", en: "Go to My timetable to check the request sent to your advisor" },
  seatGoSend: { ar: "ارسل طلب لمرشدك من خانة جدولي", en: "Send a request to your advisor from My timetable" },
  seatGoClosed: {
    ar: "التسجيل قفل على السيستم، وينفع تسجل ورقي بس في الحالات الضرورية.",
    en: "Registration is closed on the system; paper registration only in necessary cases.",
  },
  ttKindLecture: { ar: "محاضرة", en: "Lecture" },
  ttKindTutorial: { ar: "تمارين", en: "Tutorial" },
  ttKindLab: { ar: "معمل", en: "Lab" },
  ttRoom: { ar: "المكان", en: "Room" },
  navCourses: { ar: "التوصيات", en: "Recommendations" },
  navPlan: { ar: "خطة التخرج", en: "Graduation plan" },
  demoData: { ar: "بيانات تجريبية", en: "Demo data" },
  demoDataHint: {
    ar: "المقررات واللائحة من دليل برنامج AIE، لكن الطالب والدكاترة ودرجاتهم والمقاعد بيانات تجريبية. مش مربوط بنظام الجامعة.",
    en: "Courses and regulations come from the AIE Program Guide; the student, instructors, their grade records and seats are simulated. Not connected to a university system.",
  },
  switchLang: { ar: "English", en: "العربية" },
  deadlineSoon: { ar: "ميعاد مهم قرّب", en: "An important date is near" },
  deadlineSoonHint: { ar: "من التقويم الأكاديمي للكلية.", en: "From the faculty's academic calendar." },
  deadlineGotIt: { ar: "تمام، شفته", en: "Got it" },
  academicCalendar: { ar: "التقويم الأكاديمي", en: "Academic calendar" },
  openFullSize: { ar: "افتح الصورة بالحجم الكامل", en: "Open full size" },
  mapOpen: { ar: "خريطة الكلية", en: "Campus map" },
  mapFrom: { ar: "إنت فين دلوقتي؟", en: "Where are you now?" },
  mapFromPh: { ar: "مثلاً المدخل الرئيسي أو B2012", en: "e.g. the main entrance or B2012" },
  mapTo: { ar: "رايح فين؟", en: "Where are you going?" },
  mapHow: {
    ar: "اكتب رقم القاعة أو اسمها، وهتظهرلك اقتراحات وإنت بتكتب اختار منها. أو دوس على «اختار من الخريطة» وبعدين دوس على المكان نفسه في الخريطة.",
    en: "Type a room number or name and choose from the suggestions that appear as you type. Or tap «pick on the map», then tap the place itself on the map.",
  },
  mapToPh: { ar: "مثلاً 308 أو 2012 أو معمل الطرق", en: "e.g. 308, 2012 or a lab name" },
  mapGo: { ar: "ورّيني الطريق", en: "Show me the way" },
  mapSwap: { ar: "بدّل البداية والوجهة", en: "Swap start and destination" },
  mapErrFrom: { ar: "مش لاقي المكان ده. اكتب رقم القاعة أو اسمها واختار من الاقتراحات، أو اختاره من الخريطة.", en: "Can't find that place. Type a room number or name and choose a suggestion, or pick it on the map." },
  mapErrTo: { ar: "مش لاقي القاعة دي. اكتب رقمها زي 308 أو B2012 واختار من الاقتراحات، أو اختارها من الخريطة.", en: "Can't find that room. Type its number, like 308 or B2012, and choose a suggestion, or pick it on the map." },
  mapErrSame: { ar: "البداية والوجهة نفس المكان.", en: "The start and the destination are the same place." },
  mapErrNone: { ar: "مفيش طريق متوصل بين المكانين دول على الخريطة.", en: "These two places aren't connected on the map." },
  mapSteps: { ar: "خطوات", en: "steps" },
  mapWays: { ar: "الطرق اللي بين المبنيين", en: "Ways between the buildings" },
  mapWayShortest: { ar: "الأقصر", en: "Shortest" },
  mapWayLonger: { ar: "أطول بحوالي", en: "Longer by about" },
  mapWaySame: { ar: "تقريبًا نفس الطول", en: "About the same" },
  mapWaysNote: { ar: "لو لقيت باب أو ممر مقفول، دوس على طريق تاني وهيترسم على الخريطة.", en: "If a door or path is closed, tap another way and the map redraws it." },
  mapNoStairs: { ar: "من غير سلالم", en: "No stairs" },
  mapFlights: { ar: "أدوار سلم", en: "floors of stairs" },
  mapInferred: { ar: "رقم مستنتج", en: "Inferred number" },
  mapPickOnMap: { ar: "اختار من الخريطة", en: "pick on the map" },
  mapPickingFrom: { ar: "دوس على المكان اللي إنت فيه في الخريطة.", en: "Tap the place where you are on the map." },
  mapPickingTo: { ar: "دوس على المكان اللي رايحله في الخريطة.", en: "Tap the place you're going to on the map." },
  mapPickCancel: { ar: "إلغاء", en: "Cancel" },
  mapZoomIn: { ar: "كبّر الخريطة", en: "Zoom in" },
  mapZoomOut: { ar: "صغّر الخريطة", en: "Zoom out" },
  mapKeyHall: { ar: "مدرج أو قاعة", en: "Lecture hall or room" },
  mapKeyLab: { ar: "معمل", en: "Lab" },
  mapKeyAdmin: { ar: "مكان إداري", en: "Office" },
  mapKeyService: { ar: "خدمات", en: "Services" },
  mapKeyStairs: { ar: "سلم", en: "Stairs" },
  mapKeyLift: { ar: "أسانسير", en: "Lift" },
  mapKeyGuess: { ar: "متقطع: مستنتج", en: "Dashed: not confirmed" },
  mapDraft: {
    ar: "خريطة مبدئية مش بالمقاس. أي حاجة عليها خط متقطع أو \"رقم مستنتج\" لسه محتاجة تتأكد على الطبيعة.",
    en: "A first draft, not to scale. Anything dashed or marked \"inferred number\" still needs checking on site.",
  },
  mapPickHint: { ar: "دوس على أي أوضة في الخريطة عشان تعرف اسمها ورقمها.", en: "Tap any room on the map to see its name and number." },
  chatOpenOnMap: { ar: "افتح على الخريطة", en: "Open on the map" },
  ttMapHint: {
    ar: "عايز تعرف مكان أي قاعة أو معمل؟ بص على خريطة الكلية اللي فوق.",
    en: "Looking for a room or lab? Check the campus map at the top.",
  },
  toggleTheme: { ar: "تبديل الوضع الليلي", en: "Toggle dark mode" },
  colorTheme: { ar: "اختيار ألوان الموقع", en: "Choose colour theme" },
  communityTitle: { ar: "انضم لمجتمع البرنامج على واتساب", en: "Join the program's WhatsApp community" },
  openMenu: { ar: "فتح القائمة", en: "Open menu" },

  aiExplanation: { ar: "شرح بالذكاء الاصطناعي", en: "AI explanation" },
  aiExplanationHint: {
    ar: "صياغة نموذج اللغة لشرح النتيجة. القرار نفسه مأخوذ من القواعد والبيانات.",
    en: "Wording generated by the language model. The decision itself comes from rules and data.",
  },
  creditHours: { ar: "ساعة معتمدة", en: "credit hours" },
  creditsShort: { ar: "س.م", en: "cr" },

  // Dashboard
  greeting: { ar: "أهلاً", en: "Welcome back" },
  dashSubtitle: {
    ar: "دي نظرة سريعة على موقفك الأكاديمي والخطوة الجاية.",
    en: "Here is a quick view of your academic standing and what comes next.",
  },
  gpa: { ar: "المعدل التراكمي", en: "Cumulative GPA" },
  earned: { ar: "الساعات المكتسبة", en: "Credits earned" },
  remaining: { ar: "الساعات المتبقية", en: "Credits remaining" },
  level: { ar: "المستوى", en: "Level" },
  maxLoad: { ar: "الحد الأقصى للتسجيل", en: "Max registration load" },
  gradProgress: { ar: "التقدم نحو التخرج", en: "Graduation progress" },
  gradProgressDesc: {
    ar: "محسوب من سجلك مقابل متطلبات اللائحة",
    en: "Computed from your record against the bylaw requirements",
  },
  alerts: { ar: "تنبيهات أكاديمية", en: "Academic alerts" },
  noAlerts: { ar: "مفيش تنبيهات دلوقتي.", en: "No alerts right now." },
  nextSemester: { ar: "مقررات الترم الحالي", en: "This semester's courses" },
  priorityHow: {
    ar: "الأولوية بتعلى لو عدم النجاح في المادة هيأخر تخرجك أو هيخليك تاخدها في الصيفي، ولو بتفتح مواد كتير بعدها.",
    en: "Priority is higher when not passing the course would delay your graduation or push it to a summer course, and when it opens many later courses.",
  },
  priorityHigh: { ar: "أولوية عالية", en: "High priority" },
  priorityMedium: { ar: "أولوية متوسطة", en: "Medium priority" },
  priorityNormal: { ar: "أولوية عادية", en: "Normal priority" },
  askMasari: { ar: "اسأل مساري", en: "Ask Masari" },
  estGraduation: { ar: "التخرج المتوقع", en: "Estimated graduation" },
  of: { ar: "من", en: "of" },

  // Chat
  chatTitle: { ar: "محادثة مع مساري", en: "Chat with Masari" },
  chatPlaceholder: {
    ar: "اسأل عن مقرر، لائحة، أو خطتك الدراسية…",
    en: "Ask about a course, a regulation, or your study plan…",
  },
  send: { ar: "إرسال", en: "Send" },
  voiceInput: { ar: "إدخال صوتي", en: "Voice input" },
  listening: { ar: "بيسمعك… (عربي / English)", en: "Listening… (Arabic / English)" },
  stopListening: { ar: "إيقاف التسجيل", en: "Stop recording" },
  transcribing: { ar: "بحوّل صوتك لكلام…", en: "Turning your voice into text…" },
  micPermission: {
    ar: "مساري محتاج إذن الميكروفون. اسمح بيه من علامة القفل جنب عنوان الموقع وجرب تاني.",
    en: "Masari needs microphone access. Allow it from the lock icon next to the address and try again.",
  },
  micUnsupported: { ar: "المتصفح ده مش بيدعم التسجيل. جرب Chrome أو Edge.", en: "This browser can't record audio. Try Chrome or Edge." },
  micError: { ar: "مقدرتش أفهم التسجيل. جرب تاني أو اكتب سؤالك.", en: "Couldn't transcribe that. Try again or type your question." },
  suggestions: { ar: "اقتراحات", en: "Suggestions" },
  contextPanel: { ar: "اللي مساري عارفه عنك", en: "What Masari knows" },
  sourcesUsed: { ar: "المصادر المستخدمة", en: "Sources used" },
  chatWelcome: {
    ar: "أنا مساري، مرشدك الأكاديمي. اسألني عن اللائحة، ساعاتك، أو خطة تخرجك.",
    en: "I'm Masari, your academic advisor. Ask me about the regulations, your credit hours, or your graduation plan.",
  },
  newChat: { ar: "محادثة جديدة", en: "New chat" },
  recentChats: { ar: "المحادثات الأخيرة", en: "Recent chats" },
  noRecentChats: { ar: "لسه مفيش محادثات. أي محادثة تبدأها هتتحفظ هنا.", en: "No chats yet. Every chat you start is saved here." },
  deleteChat: { ar: "امسح المحادثة", en: "Delete chat" },
  advisorEmailGmail: { ar: "افتح في Gmail", en: "Open in Gmail" },
  advisorEmailCopy: { ar: "انسخ الإيميل", en: "Copy the email" },
  advisorEmailCopied: { ar: "اتنسخ", en: "Copied" },
  advisorEmailHint: {
    ar: "هيفتح Gmail والرسالة جاهزة. راجعها وارفق المطلوب وبعدين ابعتها، أو انسخها وابعتها من أي مكان.",
    en: "Opens Gmail with the message ready. Review it, attach what is needed, then send, or copy it and send it anywhere.",
  },
  chatTooMany: { ar: "أسئلة كتير ورا بعض، استنى دقيقة وجرّب تاني.", en: "Too many questions in a row. Wait a minute and try again." },
  chatBusy: {
    ar: "سيرفرات Gemini عليها ضغط دلوقتي ومساري مقدرش يرد في الوقت. جرّب تاني كمان شوية.",
    en: "Gemini's servers are busy right now, so Masari couldn't answer in time. Try again shortly.",
  },
  chatError: {
    ar: "مساري مش قادر يرد دلوقتي. اتأكد إن خدمة الـ AI شغالة وجرب تاني كمان شوية.",
    en: "Masari can't answer right now. Make sure the AI service is running and try again shortly.",
  },

  // Recommendations
  recTitle: { ar: "التوصيات", en: "Recommendations" },
  recSubtitle: {
    ar: "محاضر كل مقرر من مقررات هذا الفصل وسجل درجات الطلاب معه، مقارنةً بالمحاضرين السابقين للمقرر خلال آخر 10 سنوات، مع أولوية المقرر في خطة تخرجك.",
    en: "Each of this term's courses with its instructor and students' grades with them, compared with the course's previous instructors over 10 years, and the course's priority in your plan.",
  },
  coursesWord: { ar: "مقررات", en: "courses" },
  prereqsMet: { ar: "المتطلبات السابقة مستوفاة", en: "Prerequisites met" },
  whyRecommended: { ar: "ليه بنرشحه؟", en: "Why recommended?" },
  missingPrereq: { ar: "متطلب ناقص", en: "Missing prerequisite" },
  forCourse: { ar: "المقرر", en: "Course" },
  instructorCoursesHint: {
    ar: "مقرراتك المسجلة في هذا الفصل، مرتبة حسب أهميتها في خطة تخرجك.",
    en: "Your registered courses this term, the most important for your graduation plan first.",
  },
  loadingInstructors: { ar: "جارٍ تحميل سجل درجات المحاضرين...", en: "Loading the instructors' grade records..." },
  instructorsUnavailable: {
    ar: "خدمة مساري مش متاحة دلوقتي، جرّب تاني كمان شوية.",
    en: "The Masari service is unreachable right now. Try again shortly.",
  },
  noRecommendations: { ar: "لا يوجد توصيات لك", en: "No recommendations for you" },
  noRecommendationsHint: {
    ar: "لا يتوفر سجل درجات لمحاضري المقررات المسجلة لك في هذا الفصل.",
    en: "There is no grade record for the instructors of your courses this term.",
  },
  coursePriorityHigh: {
    ar: "أولويته عالية في خطة تخرجك، لأن تأجيله يؤخر موعد التخرج، ويُنصح بتسجيله هذا الفصل.",
    en: "High priority in your graduation plan: postponing it delays graduation, so register it this term.",
  },
  coursePriorityMedium: {
    ar: "أولويته متوسطة: قد يتطلب تأجيله فصلًا صيفيًا أو طلبًا للكلية حتى لا يتأخر التخرج.",
    en: "Medium priority: postponing it may require a summer course or a college request to graduate on time.",
  },
  coursePriorityNormal: {
    ar: "أولويته عادية في خطتك، واختيار المحاضر متروك لك.",
    en: "Normal priority in your plan; the choice of instructor is yours.",
  },
  gradesChartTitle: {
    ar: "متوسط درجات الطلاب في المقرر خلال آخر 10 سنوات",
    en: "The course's average total over the last 10 years",
  },
  gradesChartDesc: {
    ar: "كل عمود يمثل متوسط الطلاب مع المحاضر في تلك السنة، من 100.",
    en: "Each column is the students' average with that year's instructor, out of 100.",
  },
  chartLegend: {
    ar: "المحاضرون",
    en: "Instructors",
  },
  chartAria: {
    ar: "رسم بياني بالأعمدة لمتوسط درجات الطلاب في المقرر مع كل محاضر خلال آخر 10 سنوات",
    en: "Column chart of the course's average total with each instructor over the last 10 years",
  },
  passMark: { ar: "النجاح 60", en: "Pass 60" },
  chartTable: { ar: "عرض الأرقام كجدول", en: "Show as a table" },
  instructorWord: {
    ar: "المحاضر",
    en: "Instructor",
  },
  yearWord: { ar: "السنة", en: "Year" },
  studentsWord: { ar: "طالب", en: "students" },
  passRate: { ar: "نسبة النجاح", en: "Pass rate" },
  statMean: {
    ar: "متوسط الدرجات",
    en: "Average total",
  },
  statARate: {
    ar: "نسبة تقدير A",
    en: "A grades",
  },
  statCoursework: { ar: "متوسط أعمال السنة", en: "Average coursework" },
  outOf: { ar: "من", en: "of" },
  previousInstructors: { ar: "محاضرون سابقون", en: "Previous instructors" },
  instructorThisTerm: { ar: "محاضر المقرر في هذا الفصل", en: "This term's instructor" },
  firstTimeTeaching: { ar: "يدرّس المقرر لأول مرة هذا الفصل", en: "Teaching this course for the first time" },
  taughtFor: { ar: "درّس المقرر", en: "Taught it for" },
  yearsWord: { ar: "سنوات", en: "years" },
  adviceOneHighLow: {
    ar: "هذا المقرر ذو أولوية عالية في خطة تخرجك، ويُنصح بتسجيله هذا الفصل رغم انخفاض متوسط الدرجات فيه، لأن تأجيله يؤخر موعد التخرج.",
    en: "This course is high priority in your graduation plan; register it this term despite the lower average, as postponing it delays graduation.",
  },
  adviceOneHigh: {
    ar: "هذا المقرر ذو أولوية عالية في خطة تخرجك، ويُنصح بتسجيله هذا الفصل.",
    en: "This course is high priority in your graduation plan; register it this term.",
  },
  adviceOneLow: {
    ar: "متوسط الدرجات في هذا المقرر مع هذا المحاضر أقل من المعتاد، ويُنصح بتخصيص وقت كافٍ للمذاكرة.",
    en: "The average in this course with this instructor is lower than usual; plan enough study time for it.",
  },
  studentsIn3Years: {
    ar: "طالبًا خلال 3 سنوات",
    en: "students in 3 years",
  },
  expectedForYou: {
    ar: "المتوسط المتوقع لمستواك",
    en: "Expected for your level",
  },
  gradesDemoNote: {
    ar: "المعلومات وفق درجات الطلاب خلال آخر 10 سنوات (بيانات تجريبية إلى حين توفر بيانات الكلية الفعلية).",
    en: "Based on students' totals over the last 10 years (simulated until the faculty's records are available).",
  },
  section: { ar: "سكشن", en: "Section" },

  // Plan
  planTitle: { ar: "خطة التخرج", en: "Graduation plan" },
  planSubtitle: {
    ar: "خطة مقترحة للفصول الجاية، متحققة من المتطلبات السابقة وحدود الساعات.",
    en: "A proposed multi-semester plan, checked against prerequisites and credit limits.",
  },
  whatIf: { ar: "ماذا لو؟", en: "What if?" },
  whatIfDesc: {
    ar: "جرّب سيناريو وشوف تأثيره على خطتك وموعد تخرجك.",
    en: "Try a scenario and see its impact on your plan and graduation date.",
  },
  baseline: { ar: "الخطة الحالية", en: "Current plan" },
  scenario: { ar: "السيناريو", en: "Scenario" },
  impact: { ar: "التأثير", en: "Impact" },
  affected: { ar: "مقررات متأثرة", en: "Affected courses" },
  electives: { ar: "متابعة الاختياري", en: "Elective tracking" },
  semesterLoad: { ar: "حمل الفصل", en: "Semester load" },
  requires: { ar: "يتطلب", en: "Requires" },
  delayed: { ar: "اتأخر", en: "Delayed" },
  movedEarlier: { ar: "اتقدّم", en: "Moved earlier" },
  noChange: { ar: "بدون تغيير", en: "No change" },
  reset: { ar: "رجوع للخطة الحالية", en: "Reset to current plan" },
  underMinLoad: {
    ar: "أقل من الحد الأدنى (12 ساعة) لأن مفيش مواد متاحة كفاية، فمحتاج موافقة المجلس.",
    en: "Below the 12-credit minimum because not enough courses are available, so it needs council approval.",
  },
  noCoursesThisTerm: { ar: "مفيش مقررات متاحة الترم ده حسب الخطة.", en: "No courses available this semester under the plan." },
  gradTarget: { ar: "عايز تتخرج في قد إيه؟", en: "When do you want to graduate?" },
  gradTargetDesc: {
    ar: "اختار هدفك، والخطة بتتبني من وضعك الحالي على قواعد اللائحة.",
    en: "Pick a target; the plan is built from where you are now, under the regulations.",
  },
  years4: { ar: "٤ سنين", en: "4 years" },
  years45: { ar: "٤ سنين ونص", en: "4.5 years" },
  years5: { ar: "٥ سنين", en: "5 years" },
  regulationPlan: { ar: "خطة اللائحة", en: "Regulation plan" },
  allowSummer: { ar: "أقدر أحضر ترم صيفي", en: "I can attend summer semesters" },
  allowSummerHint: {
    ar: "الصيفي بيتفتح فيه المواد حسب طلب الطلاب، فمواده في الخطة مش مضمونة.",
    en: "Summer courses open on student demand, so summer courses in the plan are not guaranteed.",
  },
  possible: { ar: "ممكن", en: "Possible" },
  possibleIf: { ar: "ممكن بشرط", en: "Possible if…" },
  routeLabel: { ar: "طريق", en: "Route" },
  routeOnly: { ar: "الطريق", en: "The route" },
  routeShownBelow: { ar: "الخطة اللي تحت ماشية عليه", en: "the plan below follows it" },
  gpaLadder: { ar: "حد الساعات حسب معدلك التراكمي", en: "Hour limit by cumulative GPA" },
  gpaGoal: { ar: "محتاج توصل هنا", en: "Get here" },
  ladderOnWarning: { ar: "تحت الإنذار", en: "On warning" },
  ladderMargin: { ar: "على بُعد {n}", en: "{n} away" },
  whyShort: { ar: "ليه؟", en: "Why?" },
  notPossible: { ar: "مش ممكن", en: "Not possible" },
  earliestShort: { ar: "أقرب تخرج", en: "Earliest" },
  ifIFail: { ar: "لو سقطت في", en: "If I fail" },
  ifIFailHint: { ar: "مواد الترم الحالي. تقدر تختار أكتر من مادة.", en: "This semester's courses. You can pick more than one." },
  pickCourses: { ar: "اختار المواد", en: "Pick courses" },
  termGpaLabel: { ar: "معدلي الترم ده", en: "My GPA this semester" },
  termGpaHint: { ar: "من 0 لـ 4. بيحدد حد الساعات في الترمات الجاية.", en: "0 to 4. It sets your credit limit for the coming semesters." },
  termGpaPlaceholder: { ar: "مثلًا 2.8", en: "e.g. 2.8" },
  afterThisTerm: { ar: "بعد الترم ده", en: "After this semester" },
  ladderNowHere: { ar: "معدلك دلوقتي", en: "Your GPA now" },
  termGoal: {
    ar: "عشان معدلك التراكمي يوصل {target} آخر الترم ده، محتاج معدل الترم ده {gpa} فيما فوق.",
    en: "For your cumulative GPA to reach {target} by the end of this semester, you need a semester GPA of {gpa} or more.",
  },
  tryHere: { ar: "جرّب هنا بإيدك عشان تغيّر الخطة", en: "Try it here to change your plan" },
  suggestionOnly: { ar: "اقتراح بس", en: "Just a suggestion" },
  tryHereWarning: { ar: "جرّب هنا بإيدك عشان تحسّن الخطة وتشيل الإنذار", en: "Try it here to improve your plan and lift the warning" },
  termGoalTwo: {
    ar: "مش هتلحق توصل {target} في ترم واحد: محتاج معدل الترم ده {gpa}، والترم الجاي {next} فيما فوق.",
    en: "You can't reach {target} in one semester: you need a semester GPA of {gpa} this term, and {next} or more next term.",
  },
  termGoalDismissal: {
    ar: "لو جبت أقل من كده هتوصل لحد الفصل (6 إنذارات ورا بعض).",
    en: "Below that you reach the dismissal limit (6 academic warnings in a row).",
  },
  termGoalWarning: { ar: "لو جبت أقل من كده هتاخد إنذار أكاديمي.", en: "Below that you get an academic warning." },
  termGoalUnreachable: {
    ar: "حتى بـ 4.00 الترم ده معدلك التراكمي مش هيوصل {target}، فمحتاج خطة على أكتر من ترم مع مرشدك.",
    en: "Even 4.00 this semester won't bring your cumulative GPA to {target}, so plan it over more semesters with your advisor.",
  },
  termGoalChat: {
    ar: "لمعرفة تفاصيل أكتر عن التقدير اللي محتاج تجيبه في كل مادة، اسأل مساري في الشات",
    en: "For the grade you need in each course, ask Masari in the chat",
  },
  termGoalQuestion: {
    ar: "المفروض تقديراتي تكون إيه في كل مادة الترم ده عشان معدلي التراكمي يوصل {target}؟",
    en: "What grades do I need in each course this term for my cumulative GPA to reach {target}?",
  },
  frozenHintCourses: { ar: "زي:", en: "For example:" },
  electiveSlot: { ar: "مقرر اختياري ({n})", en: "Elective ({n})" },
  electivePick: { ar: "تختاره من اختياريات المستوى {level}", en: "your pick from the level {level} electives" },
  ladderEstimate: {
    ar: "لو كمّلت الترم ده بنفس مستواك (معدل ترم {term}) ونجحت في كل المواد، معدلك التراكمي هيبقى {gpa}.",
    en: "If you keep your current level this term (a term GPA of {term}) and pass every course, your cumulative GPA becomes {gpa}.",
  },
  ladderEstimateGpa: {
    ar: "لو جبت معدل ترم {term} ونجحت في كل المواد، معدلك التراكمي هيبقى {gpa}.",
    en: "With a term GPA of {term} and every course passed, your cumulative GPA becomes {gpa}.",
  },
  ladderEstimateWhatIf: {
    ar: "مع المواد اللي اخترت إنك تسقط فيها ومعدل ترم {term}، معدلك التراكمي هيبقى {gpa}.",
    en: "With the courses you chose to fail and a term GPA of {term}, your cumulative GPA becomes {gpa}.",
  },
  ladderEstimateRetakes: {
    ar: "بيعلى مع إن معدل الترم مش أعلى، لأن الـ F في المواد اللي بتعيدها بتتشال من المعدل وتاخد مكانها الدرجة الجديدة.",
    en: "It rises even though the term GPA is not higher, because the Fs of the courses you are retaking leave the GPA and the new grades take their place.",
  },
  ladderEstimateRetake: {
    ar: "بيعلى مع إن معدل الترم مش أعلى، لأن الـ F في المادة اللي بتعيدها بتتشال من المعدل وتاخد مكانها الدرجة الجديدة.",
    en: "It rises even though the term GPA is not higher, because the F of the course you are retaking leaves the GPA and the new grade takes its place.",
  },
  cumulativeGpa: { ar: "المعدل التراكمي", en: "Cumulative GPA" },
  creditCap: { ar: "حد الساعات", en: "Credit limit" },
  probationCap: { ar: "تحت الإنذار", en: "Academic warning" },
  comparedToPlan: { ar: "مقارنة بخطتك من غير السيناريو", en: "Compared with your plan without the scenario" },
  sameGraduation: { ar: "نفس ميعاد التخرج", en: "Same graduation semester" },
  graduationMoves: { ar: "التخرج اتأخر", en: "Graduation moves" },
  summerTerm: { ar: "ترم صيفي", en: "Summer semester" },
  flagSummer: { ar: "لو اتفتحت في الصيفي", en: "If opened in summer" },
  flagTrainingSummer: { ar: "تدريب صيفي", en: "Summer training" },
  flagCollegeRequest: { ar: "بموافقة الكلية", en: "College approval" },
  flagLateRequest: { ar: "بطلب من الكلية", en: "College request" },
  frozenTerm: { ar: "موقف قيدك الترم ده (مش متحسب من سنين الهدف)", en: "Enrollment frozen this semester (not counted in the target)" },
  flagImprovement: { ar: "تحسين", en: "Improvement" },
  flagAllowance: { ar: "سماحية تخرج · ورقي", en: "Graduation allowance · paper" },
  flagAllowanceHint: {
    ar: "بدل ما يفضلك صيفي في الآخر عشان مادة واحدة، المادة بتتضاف لآخر ترم فوق حد الساعات بسماحية تخرج، وبتتسجل ورقي بموافقة المرشد وإدارة البرنامج.",
    en: "Instead of a final summer for one course, it is added to your last semester over the hour limit as a graduation allowance, registered on paper with your advisor's and the program administration's approval.",
  },
  allowanceTermNote: { ar: "فوق الحد بسماحية تخرج · ورقي", en: "Over the limit by graduation allowance · paper" },
  flagImprovementWas: { ar: "تقديرك دلوقتي", en: "now" },
  flagImprovementHint: {
    ar: "خلّصت كل المواد بس معدلك أقل من 2.00، فبتعيد مواد ناجح فيها عشان المعدل يوصل 2.00 (مادة 30). التقدير الأخير هو اللي بيتحسب.",
    en: "Every course is done but your GPA is under 2.00, so you retake passed courses to reach 2.00 (article 30). The last grade counts.",
  },
  flagSummerHint: {
    ar: "الكلية بتفتح مواد الصيفي لو عدد كفاية من الطلاب طلبها (بحد أقصى 6 ساعات للطالب).",
    en: "The college opens summer courses when enough students request them (up to 6 credit hours per student).",
  },
  flagCollegeRequestHint: {
    ar: "التدريب مكانه الصيفي، والكلية ممكن تسمح بتسجيله في ترم أساسي.",
    en: "Training belongs in summer; the college can allow it in a main semester.",
  },
  flagLateRequestHint: {
    ar: "مادة مش في ترمها: الكلية ممكن تفتحهالك بطلب لو إنت متأخر فيها، أو محتاجها عشان تتخرج في معادك، أو مفيش غيرها متاح ليك الترم ده. وبتتسجل ورقي.",
    en: "A course outside its semester: the college can open it for you on request if you are behind on it, need it to graduate on time, or nothing else runs for you that semester. It is registered on paper.",
  },
  paperRegistration: { ar: "تسجيل ورقي", en: "Paper registration" },
  graduationProject: { ar: "مشروع تخرج", en: "Graduation project" },
  paperLoadNote: { ar: "15 ساعة (5 مواد × 3)", en: "15 hours (5 × 3-credit courses)" },
  paperOpenedNote: { ar: "مش على السيستم", en: "not on the system" },
  paperCaseOpened: {
    ar: "مادة في غير ترمها الكلية بتفتحهالك بطلب: مش هتلاقيها على السيستم، فبتسجلها ورقي.",
    en: "A course the college opens for you outside its semester on request: it is not on the system, so you register it on paper.",
  },
  belowMinimumNote: { ar: "ترم تخرج أقل من 12", en: "graduation semester under 12" },
  paperRegistrationHint: {
    ar: "في حالات معينة الكلية بتطلب إن المادة أو المشروع يتسجّل ورقي مش على السيستم: بتروح لإدارة البرنامج وتملا استمارة التسجيل الورقي قبل آخر ميعاد للتسجيل. الحالات دي:",
    en: "In some cases the faculty requires a course or project to be registered on paper instead of the system: go to the program administration and fill in the paper registration form before the registration deadline. The cases:",
  },
  paperCaseProject: {
    ar: "مشروع ساعاتك فيه أقل من المطلوب بس جوه السماحية (4 ساعات لمشروع 1 و2، و6 لمشروع 3).",
    en: "A project you are a few hours short for, within the tolerance (4 hours for projects 1 and 2, 6 for project 3).",
  },
  paperCaseLoad15: {
    ar: "ترم فيه 15 ساعة ومعدلك التراكمي أقل من 2.00 (السيستم بيقف عند 14)، بشرط 5 مواد كل مادة 3 ساعات.",
    en: "A semester of 15 hours with a cumulative GPA under 2.00 (the system stops at 14), as five 3-credit courses.",
  },
  paperCaseGradUnder12: {
    ar: "ترم التخرج لو أقل من 12 ساعة (الحد الأدنى لأي ترم تاني 12).",
    en: "The graduation semester if it is under 12 hours (every other semester needs at least 12).",
  },
  planLegend: { ar: "معاني العلامات", en: "What the tags mean" },
  planLoading: { ar: "بنحسب خطتك…", en: "Building your plan…" },
  planServiceDown: {
    ar: "خدمة الخطة مش متاحة دلوقتي. جرّب تاني بعد شوية.",
    en: "The plan service is unavailable right now. Try again shortly.",
  },
  retry: { ar: "حاول تاني", en: "Try again" },
  planAssumptionsTitle: { ar: "الخطة مبنية على", en: "The plan assumes" },
  summerCoursesCount: { ar: "مواد صيفي", en: "Summer courses" },
  collegeRequestsCount: { ar: "طلبات للكلية", en: "College requests" },
  graduateThisTerm: { ar: "لو نجحت في مواد الترم ده هتتخرج في آخره.", en: "Pass this semester's courses and you graduate at its end." },

  // Course catalog
  navCatalog: { ar: "دليل المقررات", en: "Course catalog" },
  navCatalogShort: { ar: "الدليل", en: "Catalog" },
  navChatShort: { ar: "اسأل", en: "Ask" },
  navScheduleShort: { ar: "جدولي", en: "Timetable" },
  navCoursesShort: { ar: "التوصيات", en: "For you" },
  navPlanShort: { ar: "الخطة", en: "Plan" },
  mainNav: { ar: "التنقل الرئيسي", en: "Main navigation" },
  pathTitle: { ar: "مسارك للتخرج", en: "Your path to graduation" },
  pathAria: {
    ar: "مسارك: الفصول المكتملة، ثم الأترام المخططة لحد التخرج.",
    en: "Your path: completed semesters, then planned semesters up to graduation.",
  },
  graduation: { ar: "التخرج", en: "Graduation" },
  pathEmpty: { ar: "ترم فاضي", en: "Empty semester" },
  pathFrozen: { ar: "موقف قيدك", en: "Enrollment frozen" },
  pathFrozenPast: { ar: "وقف قيد", en: "Frozen" },
  youAreHere: { ar: "إنت هنا", en: "You are here" },
  semShort: { ar: "الفصل", en: "Sem" },
  pathSwipe: { ar: "اسحب يمين وشمال عشان تشوف كل الفصول", en: "Swipe sideways to see every semester" },
  pathHasFail: { ar: "فصل فيه رسوب", en: "Semester with a failed course" },
  pathLegendDone: { ar: "فصل مكتمل", en: "Completed semester" },
  pathLegendSummer: { ar: "ترم صيفي (لو الكلية فتحت المواد)", en: "Summer semester (if the college opens the courses)" },
  summerShort: { ar: "صيفي", en: "Summer" },
  pathTarget: { ar: "الهدف", en: "Target" },
  pathTargetNotPossible: { ar: "مش ممكن، وده أقرب تخرج", en: "not possible; showing the earliest graduation" },
  pathChangeTarget: { ar: "غيّر الهدف", en: "Change target" },
  pathLegendPlanned: { ar: "ترم مخطط", en: "Planned semester" },
  standing: { ar: "موقفك الأكاديمي", en: "Academic standing" },
  studentProfile: { ar: "ملف الطالب", en: "Student profile" },
  signOut: { ar: "تسجيل الخروج", en: "Sign out" },
  splashHello: { ar: "أهلاً يا {name}", en: "Hi, {name}" },
  splashBye: { ar: "مع السلامة يا {name}", en: "Bye, {name}" },
  notFoundTitle: { ar: "الصفحة دي مش موجودة", en: "This page doesn't exist" },
  notFoundSub: { ar: "يمكن اللينك اتغيّر أو فيه حرف غلط.", en: "The link may have changed, or there's a typo." },
  notFoundBack: { ar: "ارجع للرئيسية", en: "Back to the dashboard" },
  botDeadline: { ar: "مساري بيشاور على الميعاد", en: "Masari pointing at the date" },
  botChat: { ar: "مساري، مرشدك الأكاديمي", en: "Masari, your academic advisor" },
  botOnPath: { ar: "مساري واقف عند الترم الحالي", en: "Masari standing on your current term" },

  // Sign in and first sign-in (/login and /activate share one screen: design "Masari Sign-in")
  signTabLogin: { ar: "تسجيل الدخول", en: "Sign in" },
  signTabActivate: { ar: "أول مرة؟ فعّل حسابك", en: "First time? Activate" },
  signStageLine: {
    ar: "كل خطوة بتقربك من مسارك. مساري يعرف لائحتك ومقرراتك ويرسملك الطريق للتخرج.",
    en: "Every step brings you closer. Masari knows your regulations and courses, and maps your way to graduation.",
  },
  stageId: { ar: "كود الطالب", en: "Your ID" },
  stageIdSub: { ar: "9 أرقام", en: "9 digits" },
  stagePassword: { ar: "الباسورد", en: "Password" },
  stagePasswordSub: { ar: "محمي", en: "Protected" },
  stageIdentity: { ar: "هويتك", en: "Identity" },
  stageIdentitySub: { ar: "كود الطالب + الرقم القومي", en: "Student + national ID" },
  stageNewPassword: { ar: "الباسورد", en: "Password" },
  stageNewPasswordSub: { ar: "جديد", en: "New" },
  stageGoal: { ar: "مسارك", en: "Your path" },
  stageGoalSub: { ar: "للتخرج", en: "to graduation" },
  loginTitle: { ar: "أهلاً بيك تاني", en: "Welcome back" },
  loginSub: { ar: "ادخل بكود الطالب والباسورد.", en: "Sign in with your student ID and password." },
  loginLabel: { ar: "كود الطالب", en: "Student ID" },
  loginPassword: { ar: "الباسورد", en: "Password" },
  loginErrNoPassword: { ar: "اكتب الباسورد.", en: "Enter your password." },
  // {n} = number of tries, {m} = how long to wait (filled in by the sign-in page)
  loginErrTooMany: { ar: "انت عدّيت {n} محاولات. استنى {m} وجرّب تاني.", en: "You've used all {n} attempts. Wait {m} and try again." },
  loginErrUnavailable: {
    ar: "مقدرناش نوصل لسيرفر الدخول دلوقتي. جرّب تاني بعد شوية.",
    en: "We can't reach the sign-in server right now. Try again shortly.",
  },
  loginCta: { ar: "دخول", en: "Sign in" },
  loginChecking: { ar: "بنتحقق…", en: "Checking…" },
  loginErrEmpty: { ar: "اكتب كود الطالب الأول.", en: "Enter your student ID first." },
  loginErrShort: { ar: "كود الطالب 9 أرقام.", en: "The student ID has 9 digits." },
  loginErrWrong: { ar: "كود الطالب أو الباسورد غلط.", en: "Wrong student ID or password." },
  loginWelcome: { ar: "أهلاً يا", en: "Hi," },
  showPassword: { ar: "إظهار الباسورد", en: "Show password" },
  hidePassword: { ar: "إخفاء الباسورد", en: "Hide password" },
  capsLockOn: { ar: "زرار Caps Lock شغال", en: "Caps Lock is on" },

  // First sign-in: the student proves who they are with the national ID, then picks a password
  actTitle: { ar: "فعّل حسابك", en: "Activate your account" },
  actSub: { ar: "هنتأكد إنه انت بكود الطالب والرقم القومي.", en: "We'll verify you with your student ID and national ID." },
  actFromLogin: {
    ar: "دي أول مرة تدخل، فلسه معندكش باسورد. اكتب رقمك القومي عشان تعمل واحد.",
    en: "This is your first sign-in, so you don't have a password yet. Enter your national ID to set one.",
  },
  actNationalId: { ar: "الرقم القومي", en: "National ID" },
  actCheckCta: { ar: "تحقق", en: "Verify" },
  actErrNoNid: { ar: "اكتب الرقم القومي.", en: "Enter your national ID." },
  actErrNidShort: { ar: "الرقم القومي 14 رقم.", en: "The national ID has 14 digits." },
  actErrNidBad: { ar: "الرقم القومي مش صحيح.", en: "That national ID isn't valid." },
  actNidBirth: { ar: "تاريخ الميلاد:", en: "Date of birth:" },
  actErrNoMatch: {
    ar: "البيانات مش مطابقة، أو الحساب متفعّل قبل كده.",
    en: "These details don't match, or the account is already active.",
  },
  actPassSub: { ar: "اختار باسورد هتدخل بيه بعد كده.", en: "Choose the password you'll sign in with from now on." },
  actNewPassword: { ar: "الباسورد الجديد", en: "New password" },
  actConfirmPassword: { ar: "اكتبه تاني", en: "Confirm password" },
  actRuleLength: { ar: "8 حروف أو أكتر", en: "8+ characters" },
  actRuleLetter: { ar: "حرف", en: "a letter" },
  actRuleDigit: { ar: "رقم", en: "a number" },
  actErrRules: { ar: "الباسورد لازم يستوفي الشروط.", en: "The password doesn't meet the rules." },
  actErrMismatch: { ar: "الباسوردين مش زي بعض.", en: "The two passwords don't match." },
  actErrExpired: { ar: "الوقت خلص. ابدأ من الأول.", en: "This took too long. Start again." },
  actErrAlready: { ar: "الحساب ده متفعّل خلاص. ادخل بالباسورد.", en: "This account is already active. Sign in with your password." },
  actErrShortPass: { ar: "الباسورد لازم يكون 8 حروف على الأقل.", en: "The password needs at least 8 characters." },
  actSaveCta: { ar: "احفظ وابدأ", en: "Save & continue" },
  actSaving: { ar: "بنحفظ…", en: "Saving…" },
  loginFooter: { ar: "مساري · المرشد الأكاديمي لبرنامج هندسة الذكاء الاصطناعي", en: "Masari · academic advisor for the AI Engineering program" },
  skipToContent: { ar: "تخطي للمحتوى", en: "Skip to content" },
  switchLangLabel: { ar: "التبديل للإنجليزية", en: "Switch to Arabic" },
  catalogTitle: { ar: "دليل مقررات هندسة الذكاء الاصطناعي", en: "AI Engineering course catalog" },
  catalogSubtitle: {
    ar: "كل مقررات البرنامج ومتطلباتها السابقة، ومعاها حالتك في كل مقرر.",
    en: "Every course in the program with its prerequisites, plus your status in each.",
  },
  tabCatalogCourses: { ar: "المقررات والمتطلبات", en: "Courses & prerequisites" },
  tabRegulations: { ar: "اللائحة", en: "Regulations" },
  statTotalCredits: { ar: "إجمالي الساعات", en: "Total credits" },
  statCourses: { ar: "مقرر في الخطة", en: "Courses in the plan" },
  statElectiveSlots: { ar: "خانات اختياري", en: "Elective slots" },
  statSemesters: { ar: "فصول دراسية", en: "Semesters" },
  universityReq: { ar: "متطلبات جامعة", en: "University req." },
  collegeReq: { ar: "متطلبات كلية", en: "College req." },
  specializationReq: { ar: "متطلبات تخصص", en: "Specialization" },
  perBylaws: { ar: "حسب اللائحة", en: "Per the bylaws" },
  search: { ar: "بحث", en: "Search" },
  searchPlaceholder: { ar: "كود أو اسم المقرر…", en: "Code or course name…" },
  levelLabel: { ar: "المستوى", en: "Level" },
  semesterLabel: { ar: "الفصل", en: "Semester" },
  departmentLabel: { ar: "القسم", en: "Department" },
  typeLabel: { ar: "النوع", en: "Type" },
  termLabel: { ar: "الترم", en: "Semester" },
  statusLabel: { ar: "حالتي", en: "My status" },
  all: { ar: "الكل", en: "All" },
  fall: { ar: "خريف", en: "Fall" },
  spring: { ar: "ربيع", en: "Spring" },
  stPassed: { ar: "ناجح", en: "Passed" },
  stFailed: { ar: "راسب", en: "Failed" },
  stEligible: { ar: "مؤهل", en: "Eligible" },
  stLocked: { ar: "مقفول", en: "Locked" },
  stRegistered: { ar: "مسجل الترم ده", en: "Registered now" },
  stOverdue: { ar: "متأخرة", en: "Overdue" },
  overdueLegend: { ar: "من سنة فاتت ولسه ماخدتهاش", en: "From an earlier year, not taken yet" },
  mapWhyOverdue: {
    ar: "متأخرة: مكانها في خطة سنة فاتت ولسه ماخدتهاش. سجّلها أول ما تتفتح عشان ماتنساهاش قبل التخرج.",
    en: "Overdue: it belongs to an earlier year of the plan and you have not taken it. Register it as soon as it opens so it is not forgotten before graduation.",
  },
  catViewMap: { ar: "خريطة المقررات", en: "Course map" },
  catViewList: { ar: "القائمة", en: "List" },
  mapUnlocks: { ar: "مقرر بيعتمد عليه", en: "courses depend on it" },
  mapChain: { ar: "طول السلسلة بعده", en: "chain length after it" },
  mapOpens: { ar: "بيفتح", en: "Opens" },
  mapPoolOptions: { ar: "خيارات المجموعة", en: "Pool options" },
  mapWhyPassed: { ar: "ناجح فيه.", en: "Passed." },
  mapWhyRegistered: { ar: "مسجل الترم ده.", en: "Registered this term." },
  mapWhyEligible: { ar: "متطلباته مستوفاة: تقدر تسجله في ترمه.", en: "Prerequisites met: you can register it in its term." },
  mapWhyFailed: { ar: "راسب: تقدر تعيده وأعلى تقدير B+.", en: "Failed: you can retake it, max grade B+." },
  mapWhyLockedBy: { ar: "مقفول لحد ما تنجح في:", en: "Locked until you pass:" },
  mapWhyCredits: { ar: "محتاج ساعات مكتسبة كمان:", en: "More earned hours needed:" },
  mapWhyPool: { ar: "مفيش مقرر متاح في المجموعة دلوقتي.", en: "No pool course is open yet." },
  mapClear: { ar: "إلغاء الاختيار", en: "Clear selection" },
  resetFilters: { ar: "مسح الفلاتر", en: "Reset filters" },
  showing: { ar: "عرض", en: "Showing" },
  noResults: { ar: "مفيش مقررات مطابقة للفلاتر دي.", en: "No courses match these filters." },
  prerequisites: { ar: "المتطلبات السابقة", en: "Prerequisites" },
  none: { ar: "لا يوجد", en: "None" },
  requiredBy: { ar: "متطلب سابق لـ", en: "Prerequisite for" },
  slotOptions: { ar: "المقررات المتاحة للخانة دي", en: "Courses for this slot" },
  yourPick: { ar: "اختيارك", en: "Your pick" },
  minEarned: { ar: "ساعة مكتسبة على الأقل", en: "earned credits minimum" },
  short: { ar: "ناقص", en: "Short by" },
  details: { ar: "التفاصيل", en: "Details" },
  colCode: { ar: "الكود", en: "Code" },
  colName: { ar: "المقرر", en: "Course" },
  yourLimit: { ar: "حدّك", en: "Your limit" },
  gradeScaleTitle: { ar: "نظام التقديرات", en: "Grading scale" },
  gradeCol: { ar: "التقدير", en: "Grade" },
  pointsCol: { ar: "النقاط", en: "Points" },
  assessmentTitle: { ar: "توزيع الدرجات", en: "Grade distribution" },

  // Past terms (/record): opened from a finished semester on the dashboard's path, not from the top navigation
  recordTitle: { ar: "ترماتي اللي فاتت", en: "My past semesters" },
  recordSubtitle: { ar: "كل ترم بمواده ودرجاته. دوس على أي ترم عشان تفتحه أو تقفله.", en: "Each semester with its courses and marks. Tap a semester to open or close it." },
  recordBack: { ar: "الرئيسية", en: "Dashboard" },
  recordEmpty: { ar: "لسه مفيش ترمات خلصت ونتيجتها ظهرت.", en: "No semester has finished with published results yet." },
  recordSummer: { ar: "ترم صيفي", en: "Summer term" },
  recordFrozen: { ar: "موقوف قيد", en: "Frozen" },
  recordFrozenNote: { ar: "الترم ده كان موقوف قيدك فيه، فمفيش مواد ولا نتيجة.", en: "Your enrolment was frozen this semester, so there are no courses or results." },
  recordTermGpa: { ar: "معدل الترم", en: "Semester GPA" },
  recordCumGpa: { ar: "التراكمي", en: "Cumulative" },
  recordHours: { ar: "ساعة", en: "credit hours" },
  recordPassedHours: { ar: "نجحت في", en: "passed" },
  recordWarning: { ar: "إنذار", en: "Warning" },
  recordRetake: { ar: "إعادة", en: "Retake" },
  recordTotal: { ar: "المجموع", en: "Total" },
  recordNoMarks: { ar: "المادة دي بتتقيّم نجاح ورسوب بس، من غير درجات.", en: "This course is graded pass or fail, with no marks." },
  recordWithdrawn: { ar: "انسحبت من المادة.", en: "You withdrew from this course." },
  recordDeprived: { ar: "اتحرمت من دخول الامتحان بسبب الغياب.", en: "Barred from the exam for absence." },
  markMidterm: { ar: "منتصف الترم", en: "Midterm" },
  markCoursework: { ar: "أعمال السنة", en: "Semester work" },
  markPractical: { ar: "العملي", en: "Lab" },
  markFinal: { ar: "النهائي", en: "Final" },
  markFollowup: { ar: "المتابعة الدورية", en: "Follow-up" },
  markDiscussion: { ar: "المناقشة", en: "Discussion" },
} satisfies Record<string, L>

export type DictKey = keyof typeof dict

type I18nContextValue = {
  lang: Lang
  dir: "rtl" | "ltr"
  setLang: (l: Lang) => void
  t: (key: DictKey) => string
  tr: (value: L) => string
  num: (n: number, opts?: Intl.NumberFormatOptions) => string
}

const I18nContext = React.createContext<I18nContextValue | null>(null)
const useStoredLang = createStoredValue<Lang>("masari.lang", "ar", (v): v is Lang => v === "ar" || v === "en")

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useStoredLang()

  React.useEffect(() => {
    const el = document.documentElement
    el.lang = lang
    el.dir = lang === "ar" ? "rtl" : "ltr"
    // The pre-paint script in layout.tsx hides the Arabic prerender while English loads.
    if (lang === "en") el.removeAttribute("data-lang-pending")
  }, [lang])

  const value = React.useMemo<I18nContextValue>(() => {
    // Western digits in both languages, matching common usage in Egyptian university records.
    const locale = lang === "ar" ? "ar-EG-u-nu-latn" : "en-US"
    return {
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
      t: (key) => dict[key][lang],
      tr: (v) => v[lang],
      num: (n, opts) => new Intl.NumberFormat(locale, opts).format(n),
    }
  }, [lang, setLang])

  return (
    <I18nContext.Provider value={value}>
      {/* Tells Base UI components (slider, menus, tabs) which way to read. */}
      <DirectionProvider direction={value.dir}>{children}</DirectionProvider>
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = React.useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>")
  return ctx
}

import { Link } from "react-router-dom";
import StudentLayout from "../../components/StudentLayout";
import { useApp, translations } from "../../context/AppContext";

const coreValues = [
  { icon: "fa-graduation-cap", title: "Bilimga intilish", desc: "Har bir o'quvchida yuqori akademik standartlar va chuqur bilimga ishtiyoq uyg'otamiz.", color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400" },
  { icon: "fa-handshake", title: "Halollik", desc: "Shaffoflik va adolat — har bir qaror va munosabatimiz negizida turadi.", color: "bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400" },
  { icon: "fa-lightbulb", title: "Innovatsiya", desc: "Zamonaviy texnologiya va ijodiy yondashuvlar orqali ta'lim sifatini oshiramiz.", color: "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400" },
  { icon: "fa-people-group", title: "Hamjamiyat tuyg'usi", desc: "O'quvchi, ota-ona va o'qituvchilarni bir maqsad atrofida birlashtiramiz.", color: "bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400" },
  { icon: "fa-heart", title: "G'amxorlik", desc: "Har bir bolaning individual ehtiyojlariga e'tibor va hurmat bilan yondashamiz.", color: "bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400" },
];

export default function AboutPage() {
  const { lang } = useApp();
  const t = translations[lang];

  return (
    <StudentLayout>
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden mb-5 h-44 bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <i className="fa-solid fa-building-columns text-[120px] text-white"></i>
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
          <h1 className="text-white text-lg font-extrabold leading-snug mb-1">
            Ertangi yetakchilarni bugun tarbiyalaymiz
          </h1>
          <p className="text-white/80 text-xs leading-relaxed">
            Smart School — zamonaviy ta'lim muhitida bilim, qadriyat va texnologiyani uyg'unlashtirgan akademik makon.
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
            <i className="fa-solid fa-bullseye"></i>
          </div>
          <h2 className="font-extrabold text-sm text-slate-900 dark:text-white">Bizning maqsadimiz</h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Har bir o'quvchini tanqidiy fikrlash, mas'uliyat va innovatsiyaga asoslangan zamonaviy ta'lim orqali
          kelajakka tayyorlash — bizning asosiy vazifamizdir.
        </p>
      </div>

      {/* Vision */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-950 flex items-center justify-center text-violet-600 dark:text-violet-400 shrink-0">
            <i className="fa-solid fa-eye"></i>
          </div>
          <h2 className="font-extrabold text-sm text-slate-900 dark:text-white">Bizning kelajak qarashimiz</h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Mintaqadagi eng ilg'or, raqamlashtirilgan va inklyuziv ta'lim muassasasiga aylanish — bu yo'lda har kuni
          izchil harakat qilamiz.
        </p>
      </div>

      {/* Principal Message */}
      <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 tracking-wide mb-1">RAHBARIYATDAN</p>
      <h2 className="font-extrabold text-lg text-slate-900 dark:text-white mb-2">Direktor murojaati</h2>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
        Maktabimizga xush kelibsiz! Biz har bir o'quvchining o'ziga xos qobiliyatlarini ochib berishga, ularni
        zamonaviy bilim va insoniy qadriyatlar bilan qurollantirishga intilamiz. Birgalikda biz nafaqat yaxshi
        natijalarga, balki mustahkam shaxsiyatlarga ham erishamiz.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 dark:bg-blue-950 rounded-xl p-3 text-center">
          <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">25+</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Yillik tajriba</p>
        </div>
        <div className="bg-violet-50 dark:bg-violet-950 rounded-xl p-3 text-center">
          <p className="text-xl font-extrabold text-violet-600 dark:text-violet-400">1500+</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Bitiruvchilar</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-6 flex items-center gap-3">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-xl shrink-0">
          <i className="fa-solid fa-user-tie"></i>
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Sardor Rahimov</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Maktab direktori</p>
        </div>
        <button className="text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-1.5 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors">
          {t.contact}
        </button>
      </div>

      {/* Core Values */}
      <div className="text-center mb-4">
        <h2 className="font-extrabold text-lg text-slate-900 dark:text-white mb-1">Bizning qadriyatlarimiz</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Har kungi faoliyatimizni belgilaydigan asosiy tamoyillar
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {coreValues.map((v, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-lg ${v.color} flex items-center justify-center mb-2`}>
              <i className={`fa-solid ${v.icon}`}></i>
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{v.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Back to home */}
      <Link
        to="/student"
        className="mt-6 w-full py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2 hover:border-blue-500 hover:text-blue-600 transition-colors"
      >
        <i className="fa-solid fa-arrow-left"></i>
        {t.home}
      </Link>
    </StudentLayout>
  );
}

export const INITIAL_STUDENTS = [
  { id: "STU-8821", name: "Marcus Holloway", email: "m.holloway@smartschool.uz", grade: "10-A", phone: "+998 90 111 2233", initials: "MH", color: "bg-blue-500" },
  { id: "STU-8822", name: "Elena Rodriguez", email: "e.rodriguez@smartschool.uz", grade: "10-A", phone: "+998 90 222 3344", initials: "ER", color: "bg-rose-500" },
  { id: "STU-8823", name: "Julian Thorne", email: "j.thorne@smartschool.uz", grade: "9-B", phone: "+998 90 333 4455", initials: "JT", color: "bg-emerald-500" },
  { id: "STU-8824", name: "Aria Chen", email: "a.chen@smartschool.uz", grade: "12-C", phone: "+998 90 444 5566", initials: "AC", color: "bg-violet-500" },
  { id: "STU-8825", name: "Davron Karimov", email: "d.karimov@smartschool.uz", grade: "11-B", phone: "+998 90 555 6677", initials: "DK", color: "bg-amber-500" },
  { id: "STU-8826", name: "Nilufar Rashidova", email: "n.rashidova@smartschool.uz", grade: "9-A", phone: "+998 90 666 7788", initials: "NR", color: "bg-cyan-500" },
];

export const INITIAL_PARENTS = [
  { id: "PAR-001", name: "Jane Doe", role: "Ona", phone: "+998 90 012 3456", email: "jane.doe@example.com", lastLogin: "Bugun, 09:14", initials: "JD", color: "bg-rose-500", linkedStudents: ["STU-8821"] },
  { id: "PAR-002", name: "Marcus Reed", role: "Ota", phone: "+998 90 098 7654", email: "m.reed@provider.net", lastLogin: "Kecha, 18:40", initials: "MR", color: "bg-blue-500", linkedStudents: ["STU-8822"] },
  { id: "PAR-003", name: "Sarah Wong", role: "Ona", phone: "+998 90 777 8888", email: "sarah.w@wong.org", lastLogin: "2 kun oldin", initials: "SW", color: "bg-violet-500", linkedStudents: ["STU-8823"] },
  { id: "PAR-004", name: "Ahmad Karimov", role: "Ota", phone: "+998 90 123 4567", email: "a.karimov@mail.uz", lastLogin: "Bugun, 11:30", initials: "AK", color: "bg-emerald-500", linkedStudents: ["STU-8825"] },
];

export const INITIAL_TEACHERS = [
  { id: "TCH-001", name: "Dr. Aziza Karimova", subject: "Matematika", type: "MATEMATIKA YO'NALISHI RAHBARI", initials: "AK", color: "bg-blue-500", teaching: true, classInfo: "9-A sinf • 305-xona", lastLogin: "Bugun, 08:15", email: "a.karimova@smartschool.uz", phone: "+998 90 111 0001" },
  { id: "TCH-002", name: "Marcus Thompson", subject: "Informatika", type: "INFORMATIKA O'QITUVCHISI", initials: "MT", color: "bg-violet-500", teaching: false, officeInfo: "Ish vaqti: 14:00", lastLogin: "Bugun, 20:32", email: "m.thompson@smartschool.uz", phone: "+998 90 111 0002" },
  { id: "TCH-003", name: "Elena Rodriguez", subject: "Adabiyot", type: "ADABIYOT O'QITUVCHISI", initials: "ER", color: "bg-emerald-500", teaching: true, classInfo: "10-C sinf • 201-xona", lastLogin: "Kecha, 16:20", email: "e.rodriguez@smartschool.uz", phone: "+998 90 111 0003" },
  { id: "TCH-004", name: "Prof. Davron Chen", subject: "Fizika", type: "FIZIKA YO'NALISHI", initials: "DC", color: "bg-cyan-500", teaching: false, officeInfo: "Lab tayyorgarligi • 305-xona", lastLogin: "Bugun, 19:09", email: "d.chen@smartschool.uz", phone: "+998 90 111 0004" },
  { id: "TCH-005", name: "Gulnora Nazarova", subject: "Ingliz tili", type: "INGLIZ TILI O'QITUVCHISI", initials: "GN", color: "bg-rose-500", teaching: true, classInfo: "11-B sinf • 204-xona", lastLogin: "Bugun, 09:40", email: "g.nazarova@smartschool.uz", phone: "+998 90 111 0005" },
];

export const INITIAL_CLASSES = [
  { id: "CLS-001", name: "10-A", subject: "Fizika-matematika", teacherName: "Dr. Aziza Karimova", teacherSubject: "Matematika", students: 30, capacity: 35, color: "bg-blue-500" },
  { id: "CLS-002", name: "12-C", subject: "Iqtisodiyot", teacherName: "Marvariq Vali", teacherSubject: "Matematika", students: 28, capacity: 30, color: "bg-violet-500" },
  { id: "CLS-003", name: "9-B", subject: "Umumiy", teacherName: "Elena Rodriguez", teacherSubject: "Adabiyot", students: 34, capacity: 35, color: "bg-emerald-500" },
  { id: "CLS-004", name: "11-B", subject: "Til va adabiyot", teacherName: "Gulnora Nazarova", teacherSubject: "Ingliz tili", students: 25, capacity: 30, color: "bg-rose-500" },
];

const COLORS = ["bg-blue-500", "bg-rose-500", "bg-emerald-500", "bg-violet-500", "bg-amber-500", "bg-cyan-500", "bg-orange-500", "bg-pink-500"];

export function randomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

export function getInitials(name) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

export function generateId(prefix) {
  return `${prefix}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
}

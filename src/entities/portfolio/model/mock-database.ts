import type {
  AchievementRecord,
  EducationEntry,
  OguInfoRow,
  StudentFiltersCatalog,
  StudentListItem,
  StudentProfile,
} from "./types";

type StudentRecord = StudentListItem & {
  oguInfoRows: OguInfoRow[];
  educationEntries: EducationEntry[];
  achievementRecords: AchievementRecord[];
};

const surnames = [
  "Иванов",
  "Петров",
  "Сидоров",
  "Кузнецов",
  "Смирнов",
  "Попов",
  "Соколов",
  "Лебедев",
  "Козлов",
  "Новиков",
  "Морозов",
  "Волков",
  "Алексеев",
  "Ершов",
  "Зайцев",
  "Беляев",
  "Фролов",
  "Романов",
  "Титов",
  "Громов",
];

const names = [
  "Александр",
  "Дмитрий",
  "Максим",
  "Андрей",
  "Никита",
  "Илья",
  "Владислав",
  "Кирилл",
  "Роман",
  "Даниил",
  "Егор",
  "Иван",
  "Сергей",
  "Константин",
  "Артур",
  "Тимур",
  "Олег",
  "Матвей",
  "Павел",
  "Фёдор",
];

const patronymics = [
  "Александрович",
  "Дмитриевич",
  "Сергеевич",
  "Ильич",
  "Максимович",
  "Андреевич",
  "Олегович",
  "Павлович",
  "Романович",
  "Юрьевич",
  "Артёмович",
  "Владимирович",
  "Геннадьевич",
  "Константинович",
  "Егорович",
];

const branches = [
  "ОГУ (г. Оренбург)",
  "Орский филиал ОГУ",
  "Бузулукский филиал ОГУ",
  "Новотроицкий филиал ОГУ",
];

const faculties = [
  "Институт математики и информационных технологий",
  "Институт энергетики, электроники и связи",
  "Институт менеджмента и экономики",
  "Юридический факультет",
  "Институт биотехнологий и природопользования",
];

const graduationYears = ["2026", "2027", "2028", "2029", "2030"];

const directionGroups = [
  "Информатика и вычислительная техника",
  "Информационная безопасность",
  "Экономика и управление",
  "Юриспруденция",
  "Электро- и теплоэнергетика",
];

const specialties = [
  "09.03.01 Информатика и вычислительная техника",
  "10.05.01 Компьютерная безопасность",
  "38.03.02 Менеджмент",
  "40.03.01 Юриспруденция",
  "13.03.02 Электроэнергетика и электротехника",
];

const studyForms = ["очная", "очно-заочная", "заочная"];
const studyStatuses = ["обучается", "академический отпуск", "выпускник"];

const activityTypes = ["Учебная", "Научная", "Спортивная", "Творческая", "Волонтёрская"];
const achievementTypes = ["Конкурс", "Олимпиада", "Хакатон", "Конференция", "Грант"];
const outputModes = ["по релевантности", "по дате добавления", "по количеству достижений"];

const eventTemplates = [
  {
    icon: "trophy" as const,
    level: "Региональный",
    participation: "участие",
    eventName: "ORENHACK",
    organizer: "Минцифры Оренбургской области",
    placeAndTime: "Оренбург, ДК Газовик, 25.11.2023 - 26.11.2023",
  },
  {
    icon: "medal" as const,
    level: "Окружной",
    participation: "призёр",
    eventName: "Кубок ПФО",
    organizer: "Федерация спортивного программирования",
    placeAndTime: "Оренбург, спортивный комплекс ОГУ, 14.10.2023",
  },
  {
    icon: "code" as const,
    level: "Всероссийский",
    participation: "участие",
    eventName: "Цифровой прорыв",
    organizer: "АНО 'Россия - страна возможностей'",
    placeAndTime: "Казань, ИТ-парк, 11.03.2024 - 13.03.2024",
  },
];

const catalog: StudentFiltersCatalog = {
  branches,
  faculties,
  graduationYears,
  directionGroups,
  specialties,
  studyForms,
  studyStatuses,
  activityTypes,
  achievementTypes,
  outputModes,
};

function makeEducationEntries(index: number): EducationEntry[] {
  const schoolA = `МОАУ Гимназия № ${7 + (index % 4)} г. Оренбург`;
  const schoolB = `Средняя школа № ${20 + (index % 10)} г. Оренбурга`;

  return [
    {
      accent: "pink",
      icon: "cap",
      level: "Основное общее",
      institution: schoolA,
      graduationYear: `${2018 + (index % 4)}`,
    },
    {
      accent: "green",
      icon: "cap",
      level: "Среднее общее",
      institution: schoolB,
      graduationYear: `${2020 + (index % 4)}`,
    },
  ];
}

function makeAchievementRecords(
  count: number,
  index: number,
  specialty: string,
): AchievementRecord[] {
  return Array.from({ length: count }).map((_, recordIndex) => {
    const template = eventTemplates[(index + recordIndex) % eventTemplates.length];

    return {
      icon: template.icon,
      title: "УЧАСТИЕ (КОНКУРСЫ, СОРЕВНОВАНИЯ, ДР.)",
      level: template.level,
      participation: template.participation,
      projectName: `Командный проект по направлению '${specialty}'`,
      eventName: template.eventName,
      organizer: template.organizer,
      placeAndTime: template.placeAndTime,
      documentName: `Диплом_участника_${recordIndex + 1}.jpg`,
      documentSize: `${200 + recordIndex * 56} КБ`,
    };
  });
}

function makeOguRows(
  faculty: string,
  specialty: string,
  studyForm: string,
  studyStatus: string,
  index: number,
): OguInfoRow[] {
  const level = index % 2 === 0 ? "специалитет" : "бакалавриат";
  const course = `${(index % 5) + 1}`;

  return [
    { icon: "academy", label: "Институт", value: faculty },
    {
      icon: "checkbook",
      label: "Направление подготовки / специальность",
      value: specialty,
    },
    { icon: "cap", label: "Уровень подготовки", value: level },
    { icon: "book", label: "Курс", value: course },
    { icon: "person", label: "Форма обучения", value: studyForm },
    { icon: "status", label: "Статус", value: studyStatus },
  ];
}

function makeStudent(index: number): StudentRecord {
  const serial = index + 1;
  const surnameIndex = index % surnames.length;
  const nameIndex = Math.floor(index / surnames.length) % names.length;
  const patronymicIndex =
    Math.floor(index / (surnames.length * names.length)) % patronymics.length;

  const surname = surnames[surnameIndex];
  const name = names[nameIndex];
  const patronymic = patronymics[patronymicIndex];
  const fullName = `${surname} ${name} ${patronymic}`;

  const branch = branches[index % branches.length];
  const faculty = faculties[index % faculties.length];
  const graduationYear = graduationYears[index % graduationYears.length];
  const directionGroup = directionGroups[index % directionGroups.length];
  const specialty = specialties[index % specialties.length];
  const studyForm = studyForms[index % studyForms.length];
  const studyStatus = studyStatuses[index % studyStatuses.length];
  const activityType = activityTypes[index % activityTypes.length];
  const achievementType = achievementTypes[index % achievementTypes.length];
  const outputMode = outputModes[index % outputModes.length];
  const hasAchievements = index % 5 !== 0;
  const achievementCount = hasAchievements ? ((index % 4) + 1) : 0;

  return {
    id: `student-${serial.toString().padStart(4, "0")}`,
    fullName,
    letter: surname[0] ?? "А",
    branch,
    faculty,
    graduationYear,
    directionGroup,
    specialty,
    studyForm,
    studyStatus,
    hasAchievements,
    achievementCount,
    activityType,
    achievementType,
    outputMode,
    oguInfoRows: makeOguRows(faculty, specialty, studyForm, studyStatus, index),
    educationEntries: makeEducationEntries(index),
    achievementRecords: makeAchievementRecords(Math.min(achievementCount, 3), index, specialty),
  };
}

const studentsDb = Array.from({ length: 500 }).map((_, index) => makeStudent(index));

export function getMockStudentsDb(): StudentRecord[] {
  return studentsDb;
}

export function getStudentFiltersCatalog(): StudentFiltersCatalog {
  return catalog;
}

export function toStudentProfile(student: StudentRecord): StudentProfile {
  return {
    id: student.id,
    fullName: student.fullName,
    oguInfoRows: student.oguInfoRows,
    educationEntries: student.educationEntries,
    achievementRecords: student.achievementRecords,
  };
}

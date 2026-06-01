import Link from "next/link";
import type { StudentFiltersCatalog, StudentListQuery } from "@/src/entities/portfolio/model/types";
import { ChevronDownIcon, GlyphIcon } from "@/src/shared/ui/icons";
import { buildHref } from "@/src/shared/lib/routing/query";

type Props = {
  query: StudentListQuery;
  catalog: StudentFiltersCatalog;
  selectedStudentId: string;
};

type SelectFieldProps = {
  name: keyof StudentListQuery;
  label: string;
  placeholder: string;
  value: string;
  options: string[];
};

function SelectField({ name, label, placeholder, value, options }: SelectFieldProps) {
  return (
    <label className="filter-field" htmlFor={String(name)}>
      <span>{label}</span>
      <div className="select-field-wrap">
        <select id={String(name)} name={String(name)} className="select-mock" defaultValue={value}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="select-icon" />
      </div>
    </label>
  );
}

export function StudentFiltersForm({ query, catalog, selectedStudentId }: Props) {
  return (
    <form className="card filter-card" method="get" action="/">
      <input type="hidden" name="page" value="1" />
      {query.letter ? <input type="hidden" name="letter" value={query.letter} /> : null}
      {selectedStudentId ? <input type="hidden" name="studentId" value={selectedStudentId} /> : null}

      <section className="filter-section">
        <h2>
          <GlyphIcon name="cap" className="section-title-icon" />
          Обучение
        </h2>

        <SelectField
          name="branch"
          label="Головной вуз/филиал"
          placeholder="Выберите филиал вуза"
          value={query.branch}
          options={catalog.branches}
        />
        <SelectField
          name="faculty"
          label="Факультет"
          placeholder="Выберите факультет"
          value={query.faculty}
          options={catalog.faculties}
        />
        <SelectField
          name="graduationYear"
          label="Год окончания обучения"
          placeholder="Выберите год окончания обучения"
          value={query.graduationYear}
          options={catalog.graduationYears}
        />
        <SelectField
          name="directionGroup"
          label="Группа направлений подготовки/специальностей"
          placeholder="Выберите группу"
          value={query.directionGroup}
          options={catalog.directionGroups}
        />
        <SelectField
          name="specialty"
          label="Направление подготовки/специальность"
          placeholder="Выберите специальность"
          value={query.specialty}
          options={catalog.specialties}
        />
        <SelectField
          name="studyForm"
          label="Форма обучения"
          placeholder="Выберите форму обучения"
          value={query.studyForm}
          options={catalog.studyForms}
        />
        <SelectField
          name="studyStatus"
          label="Статус обучения"
          placeholder="Выберите статус обучения"
          value={query.studyStatus}
          options={catalog.studyStatuses}
        />
      </section>

      <section className="filter-section">
        <h2>
          <GlyphIcon name="folder" className="section-title-icon" />
          Портфолио
        </h2>

        <label className="checkbox-row" htmlFor="hasAchievementsOnly">
          <input
            id="hasAchievementsOnly"
            type="checkbox"
            name="hasAchievementsOnly"
            defaultChecked={query.hasAchievementsOnly}
            value="1"
          />
          <span>Наличие достижений</span>
        </label>

        <SelectField
          name="activityType"
          label="Вид деятельности"
          placeholder="Выберите вид деятельности"
          value={query.activityType}
          options={catalog.activityTypes}
        />
        <SelectField
          name="achievementType"
          label="Вид достижения"
          placeholder="Выберите вид достижения"
          value={query.achievementType}
          options={catalog.achievementTypes}
        />
        <SelectField
          name="outputMode"
          label="Выводить результаты поиска"
          placeholder="Выберите вариант сортировки"
          value={query.outputMode}
          options={catalog.outputModes}
        />
      </section>

      <div className="filter-actions">
        <Link
          href={buildHref("/", selectedStudentId ? { studentId: selectedStudentId } : {})}
          className="button button-ghost"
        >
          Сброс
        </Link>
        <button type="submit" className="button button-primary">
          Найти
        </button>
      </div>
    </form>
  );
}

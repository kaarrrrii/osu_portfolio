import type {
  AchievementRecord,
  EducationEntry,
  OguInfoRow,
  PortfolioTab,
  StudentProfile,
} from "@/src/entities/portfolio/model/types";
import { ProfileTabs } from "@/src/features/portfolio/ui/profile-tabs";
import { cn } from "@/src/shared/lib/cn";
import { FileBadgeIcon, GlyphIcon } from "@/src/shared/ui/icons";
import { PageShell } from "@/src/widgets/page-shell/page-shell";

type Props = {
  tab: PortfolioTab;
  student: StudentProfile;
};

function OguInfoCard({ rows }: { rows: OguInfoRow[] }) {
  return (
    <section className="card ogu-card">
      {rows.map((row) => (
        <article key={row.label} className="ogu-row">
          <div className="icon-cell">
            <span className="icon-box icon-blue">
              <GlyphIcon name={row.icon} />
            </span>
          </div>
          <p className="ogu-label">{row.label}</p>
          <div className="ogu-divider" />
          <p className="ogu-value">{row.value}</p>
        </article>
      ))}
    </section>
  );
}

function EducationCards({ rows }: { rows: EducationEntry[] }) {
  return (
    <section className="education-stack">
      {rows.map((row) => (
        <article className="card education-card" key={`${row.institution}-${row.graduationYear}`}>
          <div className="education-icon-column">
            <span className={cn("education-icon", `accent-${row.accent}`)}>
              <GlyphIcon name={row.icon} />
            </span>
          </div>
          <div className="education-details">
            <div>
              <h3>Уровень:</h3>
              <p>{row.level}</p>
            </div>
            <div>
              <h3>Учебное заведение:</h3>
              <p>{row.institution}</p>
            </div>
            <div>
              <h3>Год окончания:</h3>
              <p>{row.graduationYear}</p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function AchievementCards({ rows }: { rows: AchievementRecord[] }) {
  return (
    <section className="achievement-stack">
      <header className="activity-head">
        <span className="activity-mark">
          <GlyphIcon name="cap" />
        </span>
        <h2>Учебная деятельность ({rows.length})</h2>
      </header>

      {rows.length === 0 ? (
        <article className="card achievement-empty">
          <p>У выбранного обучающегося пока нет достижений в портфолио.</p>
        </article>
      ) : null}

      {rows.map((row, index) => (
        <article className="card achievement-card" key={`${row.eventName}-${index}`}>
          <div className="achievement-icon-column">
            <span className="achievement-icon">
              <GlyphIcon name={row.icon} />
            </span>
          </div>

          <div className="achievement-details">
            <h3>{row.title}</h3>

            <div className="achievement-grid">
              <div>
                <p className="field-label">УРОВЕНЬ МЕРОПРИЯТИЯ</p>
                <p>{row.level}</p>
                <p className="field-label">СТЕПЕНЬ УЧАСТИЯ</p>
                <p>{row.participation}</p>
                <p className="field-label">НАЗВАНИЕ ПРОЕКТА</p>
                <p>{row.projectName}</p>
                <p className="field-label">НАИМЕНОВАНИЕ МЕРОПРИЯТИЯ</p>
                <p>{row.eventName}</p>
              </div>

              <div>
                <p className="field-label">ОРГАНИЗАТОР</p>
                <p>{row.organizer}</p>
                <p className="field-label">МЕСТО И ВРЕМЯ ПРОВЕДЕНИЯ</p>
                <p>{row.placeAndTime}</p>
                <p className="field-label">ДОКУМЕНТЫ</p>
                <div className="file-row">
                  <FileBadgeIcon />
                  <div>
                    <p>{row.documentName}</p>
                    <p className="file-size">{row.documentSize}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function PortfolioProfilePage({ tab, student }: Props) {
  return (
    <PageShell activeSection="portfolio" selectedStudentId={student.id}>
      <section className="profile-screen">
        <h1>{student.fullName}</h1>
        <ProfileTabs activeTab={tab} studentId={student.id} />

        {tab === "ogu" ? <OguInfoCard rows={student.oguInfoRows} /> : null}
        {tab === "education" ? <EducationCards rows={student.educationEntries} /> : null}
        {tab === "achievements" ? <AchievementCards rows={student.achievementRecords} /> : null}
      </section>
    </PageShell>
  );
}

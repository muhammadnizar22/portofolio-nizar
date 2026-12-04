const technicalSkills = [
  { name: "HTML", icon: "/icon/html.png" },
  { name: "CSS", icon: "/icon/css.png" },
  { name: "JavaScript", icon: "/icon/javascript.png" },
  { name: "React", icon: "/icon/react.png" },
  { name: "PHP", icon: "/icon/php.png" },
  { name: "Laravel", icon: "/icon/laravel.png" },
  { name: "Python", icon: "/icon/python.png" },
  { name: "Express", icon: "/icon/express.png" },
  { name: "PostgreSQL", icon: "/icon/postgresql.png" },
  { name: "MongoDB", icon: "/icon/mongodb.png" },
  { name: "Oracle", icon: "/icon/oracle.png" },
  { name: "Flutter", icon: "/icon/flutter.png" },
  { name: "Git", icon: "/icon/git.png" },
  { name: "sql", icon: "/icon/git.png" },
  { name: "excel", icon: "/icon/git.png" },
];

const softSkills = [
  "Problem Solving",
  "Kolaborasi Tim",
  "Komunikasi",
  "Manajemen Waktu",
  "Adaptabilitas",
  "Critical Thinking",
  "Kreativitas",
  "Tanggung Jawab",
  "Detail Oriented",
  "Public Speaking",
  "Kepemimpinan",
  "Empati",
];

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>
);

const Skills = () => (
  <div className="content-width">
    <SectionHeading
      eyebrow="01 / KOMPETENSI"
      title="Keahlian"
      description="Teknologi dan kemampuan yang saya pelajari dan gunakan dalam proses pengembangan."
    />

    <div className="skills-layout">
      <div className="skills-main">
        <div className="subsection-heading">
          <h3>Technical skills</h3>
          <span>{technicalSkills.length} teknologi</span>
        </div>
        <ul className="technical-grid">
          {technicalSkills.map((skill) => (
            <li className="skill-item" key={skill.name}>
              <img src={skill.icon} alt="" loading="lazy" />
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <aside className="soft-skills-panel">
        <div className="subsection-heading">
          <h3>Soft skills</h3>
          <span>Personal</span>
        </div>
        <ul className="soft-skills-list">
          {softSkills.map((skill, index) => (
            <li key={skill}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {skill}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  </div>
);

export default Skills;

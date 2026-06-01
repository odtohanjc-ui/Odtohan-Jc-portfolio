const skills = [
  { name: "HTML", percent: 70, logo: "/skills/html5.svg" },
  { name: "Java", percent: 50, logo: "/skills/java.svg" },
  { name: "Python", percent: 30, logo: "/skills/python.svg" },
  { name: "SQL", percent: 30, logo: "/skills/sql.svg" },
  { name: "SAP S/4HANA", percent: 40, logo: "/skills/sap.svg" },
];

const hobbies = ["Watching Anime", "Playing Games", "Bedrotting"];

export default function SkillsAndHobbies() {
  return (
    <div id="skills" className="SkillsAndHobbies">
      <div className="box box-skills">
        <h3>Skills</h3>
        <div className="skill-list">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-item">
              <div className="skill-header">
                <div className="skill-label">
                  <img
                    src={skill.logo}
                    alt=""
                    className="skill-logo"
                    width={24}
                    height={24}
                  />
                  <span className="skill-name">{skill.name}</span>
                </div>
                <span className="skill-percent">{skill.percent}%</span>
              </div>
              <div
                className="skill-bar"
                role="progressbar"
                aria-valuenow={skill.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div
                  className="skill-fill"
                  style={{ width: `${skill.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="box">
        <h3>Hobbies</h3>
        <ul>
          {hobbies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

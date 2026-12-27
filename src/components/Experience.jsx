import { education, experience, skills, teaching } from "../data/content";

export default function Experience() {
  return (
    <>
      <section className="section" id="experience">
        <div className="section-inner">
          <p className="kicker">Experience</p>
          <h2>Roles that shipped systems</h2>
          <div className="timeline">
            {experience.map((role) => (
              <article className="role" key={role.title + role.org}>
                <div>
                  <p className="kicker">{role.period}</p>
                  <p className="lede" style={{ marginTop: 10 }}>
                    {role.place}
                  </p>
                </div>
                <div>
                  <h3>{role.title}</h3>
                  <p className="org">{role.org}</p>
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="teaching">
        <div className="section-inner">
          <p className="kicker">Teaching</p>
          <h2>Columbia University TA roles</h2>
          <div className="timeline">
            {teaching.map((role) => (
              <article className="role" key={role.title}>
                <div>
                  <p className="kicker">{role.period}</p>
                </div>
                <div>
                  <h3>{role.title}</h3>
                  <p className="org">{role.org}</p>
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-inner">
          <p className="kicker">Education</p>
          <h2>Columbia University, then the work</h2>
          <div className="edu-grid">
            {education.map((item) => (
              <article className="edu-card" key={item.degree}>
                <p className="kicker">{item.period}</p>
                <h3>{item.degree}</h3>
                <p className="lede">
                  {item.school} · {item.place}
                </p>
                <p className="lede">{item.notes}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-inner">
          <p className="kicker">Skills</p>
          <h2>The stack behind the routing</h2>
          <div className="skill-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

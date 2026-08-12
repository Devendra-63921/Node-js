import { useEffect, useState } from "react";

const Skill = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchSkills = async () => {
      const response = await fetch("http://localhost:3000/skills");
      const data = await response.json();
      setSkills(data);
    };

    fetchSkills();
  }, []);

  return (
    <section className="section">
      <h2 className="section-title">Skills</h2>

      <div className="skill-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skill;
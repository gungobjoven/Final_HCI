import "./Skills.css";

function Skills() {
  const skills = [
    { 
      name: "React JS", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      link: "https://react.dev/"
    },
    { 
      name: "Flutter / Dart", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      link: "https://flutter.dev/"
    },
    { 
      name: "Python", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      link: "https://www.python.org/"
    },
    { 
      name: "Firebase Firestore", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      link: "https://firebase.google.com/"
    },
    { 
      name: "PHP & MySQL", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      link: "https://www.php.net/"
    },
    { 
      name: "HTML / CSS / JavaScript", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      link: "https://developer.mozilla.org/"
    },
  ];

  // Repeat skills array for seamless scroll
  const repeatedSkills = [...skills, ...skills];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skill-carousel">
        <div className="skill-grid">
          {repeatedSkills.map((skill, index) => (
            <a
              className="skill-card"
              key={index}
              href={skill.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={skill.icon} alt={skill.name} />
              <p>{skill.name}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

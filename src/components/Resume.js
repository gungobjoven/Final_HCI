import "./Resume.css";

function Resume() {
  return (
    <section id="resume" className="resume">
      <h2>Resume</h2>

      <div className="resume-box">
        <p>You can download my resume below:</p>

        <a 
          href="/resume.pdf" 
          className="resume-btn" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Resume;

import "./Qualifications.css";

function Qualifications() {
  const qualifications = [
    "Mobile App Development – Flutter, Firebase and Framework System",
    "Full-stack Web Development – PHP / MySQL / React",
    "Machine Learning – YOLOv8, TensorFlow, LSTM/RNN",
    "Database & Cloud – Firestore, Supabase",
    "AI Model Deployment – TFLite, Mobile ML",
    "UI/UX Wireframing & Prototyping",
  ];

  return (
    <section id="qualifications" className="qualifications">
      <h2>Qualifications</h2>

      <div className="qual-grid">
        {qualifications.map((item) => (
          <div className="qual-card" key={item}>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Qualifications;

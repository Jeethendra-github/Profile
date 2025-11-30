cat > src / App.jsx << 'EOF'
import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function App() {
  const projects = [
    { title: "Portfolio Website", description: "Developed a responsive personal website using HTML, CSS, and JavaScript to showcase my skills and projects." },
    { title: "Student Management System", description: "Built a CRUD-based Hotel booking website using Node.js and MongoDB to manage student data efficiently." }
  ];

  const skills = ["C", "Java", "JavaScript", "Node.js", "Express.js", "MongoDB", "React", "Git"];

  return (
    <div style={{ minHeight: "100vh", padding: "3rem", background: "linear-gradient(135deg,#0f172a,#111827)", color: "white", fontFamily: "Inter, sans-serif" }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", margin: 0 }}>Jeethendra</h1>
        <p style={{ color: "#9CA3AF", marginTop: "0.5rem" }}>BCA Student | Aspiring Cloud & Solution Architect</p>
      </motion.div>

      <section style={{ maxWidth: 900, margin: "0 auto 2rem" }}>
        <h2 style={{ textAlign: "center" }}>Skills</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "12px", marginTop: "12px" }}>
          {skills.map(s => (
            <div key={s} style={{ background: "#0b1220", padding: "8px 12px", borderRadius: 8, textAlign: "center", border: "1px solid #374151" }}>{s}</div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto 2rem" }}>
        <h2 style={{ textAlign: "center" }}>Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "16px", marginTop: "12px" }}>
          {projects.map(p => (
            <motion.div key={p.title} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 200 }} style={{ background: "#0b1220", padding: 16, borderRadius: 8, border: "1px solid #374151" }}>
              <h3 style={{ margin: "0 0 8px" }}>{p.title}</h3>
              <p style={{ color: "#9CA3AF", margin: 0, fontSize: "0.95rem" }}>{p.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 700, margin: "0 auto 2rem", textAlign: "center" }}>
        <h2>Achievements</h2>
        <ul style={{ color: "#9CA3AF", listStyle: "none", padding: 0, marginTop: "12px" }}>
          <li>🏆 Participated in College Hackathons 2024</li>
          <li>🎓 Completed Web Development course on Apna college</li>
          <li>🤝 Volunteered in College Tech Fest</li>
        </ul>
      </section>

      <footer style={{ textAlign: "center", marginTop: 24 }}>
        <a href="mailto:jeethendrat01@gmail.com" style={{ marginRight: 12, display: "inline-block", color: "white", textDecoration: "none" }}><Mail style={{ verticalAlign: "middle" }} /> Email</a>
        <a href="https://github.com/Jeethendra-github" target="_blank" rel="noreferrer" style={{ marginRight: 12, display: "inline-block", color: "white", textDecoration: "none" }}><Github style={{ verticalAlign: "middle" }} /> GitHub</a>
        <a href="https://www.linkedin.com/in/jeethendra-t-003512308" target="_blank" rel="noreferrer" style={{ display: "inline-block", color: "white", textDecoration: "none" }}><Linkedin style={{ verticalAlign: "middle" }} /> LinkedIn</a>
      </footer>
    </div>
  );
}
EOF

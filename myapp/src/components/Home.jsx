import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>📚 StudySphere</h1>
        <div style={styles.nav}>
          <Link to="/login" style={styles.link}>Login</Link>
          <Link to="/register" style={styles.link}>Register</Link>
        </div>
      </header>

      <main style={styles.main}>
        <h2 style={styles.title}>Welcome to StudySphere</h2>
        <p style={styles.subtitle}>
          Your all-in-one student learning hub to organize, learn, and grow smarter every day.
        </p>

        <div style={styles.cardContainer}>
          <div style={styles.card}>
            <h3>📖 Study Notes</h3>
            <p>Store and access your study materials anytime.</p>
          </div>

          <div style={styles.card}>
            <h3>🧠 Practice</h3>
            <p>Improve skills with quizzes and exercises.</p>
          </div>

          <div style={styles.card}>
            <h3>📊 Track Progress</h3>
            <p>Monitor your learning journey easily.</p>
          </div>
        </div>

        <Link to="/register" style={styles.button}>
          Get Started
        </Link>
      </main>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    background: "#f4f6f9",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#1e293b",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  nav: {
    display: "flex",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },
  main: {
    textAlign: "center",
    padding: "60px 20px",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "40px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "220px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  button: {
    background: "#1e293b",
    color: "white",
    padding: "12px 25px",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "16px",
  },
};
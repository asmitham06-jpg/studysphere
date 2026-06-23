import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="hero">
      <h1 data-aos="fade-down">StudySphere 🚀</h1>

      <p data-aos="fade-up">Organize • Focus • Achieve</p>

      <p data-aos="fade-up">
        Turn your study goals into daily victories
      </p>

      <div data-aos="zoom-in">
        <button className="btn-primary" onClick={() => nav("/register")}>
          Get Started
        </button>

        <button className="btn-secondary" onClick={() => nav("/login")}>
          Login
        </button>
      </div>
    </div>
  );
}
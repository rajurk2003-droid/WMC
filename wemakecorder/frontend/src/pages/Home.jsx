import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="home">
      {/* HERO */}
      <div className="card hero">
        <div className="hero-text">
          <h1 className="hero-title">
            Practice Interviews. <br />
            Get Guidance. <br />
            Build Confidence.
          </h1>

          <p className="hero-subtitle">
            We Make Corder helps students and professionals grow with
            one-on-one counseling, interview practice, and curated learning
            resources designed for real-world success.
          </p>

          <div className="hero-actions">
            <Link to="/counseling" className="btn-primary">
              Book Counseling
            </Link>
            <Link to="/interview-practice" className="btn-outline">
              Interview Practice
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero-interview.png"
            alt="Interview preparation"
          />
        </div>
      </div>

      {/* INFO */}
      <div className="card info">
        <div className="info-text">
          <h3>Why We Make Corder?</h3>
          <p className="muted">
            We focus on real-world preparation. Our mentors help you identify
            skill gaps, practice interviews, and build confidence before
            applying for jobs.
          </p>
        </div>

        <div className="info-image">
          <img
            src="/images/career-growth.png"
            alt="Career growth"
          />
        </div>
      </div>
    </section>
  );
}

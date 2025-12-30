import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import demoCourses from "../data/demoCourses";

export default function Learning() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      setCourses(demoCourses);
      setLoading(false);
    }, 800);
  }, []);

  function handleViewDetails(courseId) {
    // Later: navigate(`/courses/${courseId}`)
    alert(`View details for course: ${courseId}`);
  }

  function handleEnroll(course) {
    if (course.price === "Free") {
      alert(`You are enrolled in "${course.title}"`);
    } else {
      alert(`Redirecting to payment for "${course.title}"`);
    }
  }

  return (
    <section className="learning">
      {/* HEADER */}
      <div className="card learning-hero">
        <div>
          <h2>Explore Our Courses</h2>
          <p className="muted">
            Learn from industry-focused courses designed to help you
            crack interviews, build projects, and grow professionally.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
          alt="Online learning"
        />
      </div>

      {/* CONTENT */}
      <div className="card">
        {loading ? (
          <p className="muted">Loading courses…</p>
        ) : (
          <div className="courses-grid">
            {courses.map((course) => (
              <article key={course.id} className="course-card">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="course-image"
                />

                <div className="course-content">
                  <span className="course-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="muted">
                    {course.shortDescription}
                  </p>

                  <div className="course-meta">
                    <span>⏱ {course.duration}</span>
                    <span>📊 {course.level}</span>
                  </div>

                  <div className="course-footer">
                    <span className="rating">
                      ⭐ {course.rating}
                      <small> ({course.studentsCount}+)</small>
                    </span>

                    <span className="price">
                      {course.price}
                    </span>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="course-actions">
                    <button
                      className="btn-outline"
                      onClick={() => handleViewDetails(course.id)}
                    >
                      View Details
                    </button>

                    <button
                      className="btn-primary"
                      onClick={() => handleEnroll(course)}
                    >
                      {course.price === "Free" ? "Start Learning" : "Enroll Now"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

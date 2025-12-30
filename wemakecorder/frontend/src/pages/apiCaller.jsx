import { useEffect, useState } from "react";
import axios from "axios";

export default function ApiCaller() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/")
      .then((res) => {
        setData(res.data);
        setError(null);
      })
      .catch((err) => {
        setError(
          err?.response?.data ||
          err.message ||
          "Something went wrong"
        );
        setData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section style={{ padding: "2rem" }}>
      <h2>API Response Test</h2>

      {loading && <p>Loading...</p>}

      {data && (
        <>
          <h4>Response</h4>
          <pre
            style={{
              background: "#f5f7fa",
              padding: "1rem",
              borderRadius: "8px",
            }}
          >
            {JSON.stringify(data, null, 2)}
          </pre>
        </>
      )}

      {error && (
        <>
          <h4 style={{ color: "red" }}>Error</h4>
          <pre
            style={{
              background: "#fff5f5",
              color: "#b00020",
              padding: "1rem",
              borderRadius: "8px",
            }}
          >
            {typeof error === "string"
              ? error
              : JSON.stringify(error, null, 2)}
          </pre>
        </>
      )}
    </section>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../api/request";

export default function AssessmentHistory() {
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    request("/api/assessment-results", { signal: controller.signal })
      .then((entries) => {
        setResults([...entries].sort((first, second) =>
          second.completedOn.localeCompare(first.completedOn) || second.id - first.id,
        ));
      })
      .catch((failure) => {
        if (failure.name !== "AbortError") {
          setError("Could not load assessment history.");
        }
      });

    return () => controller.abort();
  }, []);

  const [latest, previous] = results ?? [];
  const difference = previous ? latest.score - previous.score : 0;

  return (
    <main aria-labelledby="assessment-history-title">
      <h1 id="assessment-history-title">Assessment History</h1>
      {error && <p className="flow-error" role="alert">{error}</p>}
      {results === null && !error && <p role="status">Loading results…</p>}
      {results?.length === 0 && (
        <>
          <p>No assessment results saved yet.</p>
          <Link className="flow-action" to="/assessment">Take an assessment</Link>
        </>
      )}
      {latest && (
        <>
          <p>Latest score: {latest.score} out of 30.</p>
          {previous && (
            <p>
              Previous score: {previous.score} out of 30.{" "}
              {difference === 0
                ? "Your score stayed the same."
                : `Your score was ${Math.abs(difference)} ${Math.abs(difference) === 1 ? "point" : "points"} ${difference > 0 ? "higher" : "lower"}.`}
            </p>
          )}
          <ul>
            {results.map((result) => (
              <li key={result.id}>
                <time dateTime={result.completedOn}>
                  {result.completedOn.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$2-$3-$1")}
                </time>
                {": score "}{result.score}
              </li>
            ))}
          </ul>
          <Link className="flow-action" to="/assessment">Take the assessment again</Link>
        </>
      )}
    </main>
  );
}

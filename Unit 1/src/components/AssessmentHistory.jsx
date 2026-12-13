import { useEffect, useState } from "react";
import { request } from "../api/request";

export default function AssessmentHistory() {
    const [results, setResults] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        request("/api/assessment-results", { signal: controller.signal })
            .then(setResults)
            .catch((failure) => {
                if (failure.name !== "AbortError") {
                    setError("Could not load assessment history.");
                }
            });

        return () => controller.abort();
    }, []);

    return (
    <section aria-labelledby="assessment-history-title">
      <h1 id="assessment-history-title">Assessment History</h1>
        {error && <p role="alert">{error}</p>}
        {results === null && !error && <p role="status">Loading results…</p>}
        {results?.length === 0 && <p>No assessment results saved yet.</p>}
        {results?.length > 0 && (
            <ul>
                {results.map((result) => (
                    <li key={result.id}>{result.completedOn}: score {result.score}</li>
                ))}
            </ul>
        )}
    </section>
  );
}
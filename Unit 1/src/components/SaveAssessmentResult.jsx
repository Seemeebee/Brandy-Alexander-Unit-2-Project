import { useState } from "react";
import { Link } from "react-router-dom";
import { jsonRequest, request } from "../api/request";

export default function SaveAssessmentResult({ score }) {
  const [status, setStatus] = useState("idle");
  const validScore = Number.isInteger(score) && score >= 0 && score <= 30;

  async function saveResult() {
    setStatus("saving");
    try {
      await request("/api/assessment-results", jsonRequest("POST", { score }));
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  if (status === "saved") {
    return (
      <div className="flow-actions">
        <p role="status">Result saved.</p>
        <Link className="flow-action" to="/assessment-history">View Assessment History</Link>
      </div>
    );
  }

  return (
    <>
      <div className="flow-actions">
        <button
          type="button"
          className="flow-primary"
          onClick={saveResult}
          disabled={!validScore || status === "saving"}
        >
          {status === "saving" ? "Saving…" : "Save result"}
        </button>
      </div>
      {status === "error" && <p className="flow-error" role="alert">Could not save the result. Try again.</p>}
    </>
  );
}

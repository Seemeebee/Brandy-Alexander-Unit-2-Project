import { useState } from "react";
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

    return (
        <>
            <button
                type="button"
                onClick={saveResult}
                disabled={!validScore || status === "saving" || status === "saved"}
            >
                {status === "saving" ? "Saving…" : "Save result"}
            </button>
            {status === "saved" && <p role="status">Assessment saved.</p>}
            {status === "error" && <p role="alert">Could not save the result. Try again.</p>}
        </>
    );
}
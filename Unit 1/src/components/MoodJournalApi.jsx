import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJournalCsrf, journalAccountPath, journalMutation, watchJournalSessionChange } from "../api/journalAccount";
import { jsonRequest, request } from "../api/request";
import Button from "./Button";

const endpoint = "/api/mood-entries";
const emptyForm = { mood: "", notes: "" };

export default function MoodJournalApi() {
    const [entries, setEntries] = useState(null);
    const [account, setAccount] = useState(undefined);
    const [csrf, setCsrf] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        const controller = new AbortController();

        async function loadJournal() {
            try {
                const options = { signal: controller.signal };
                const profile = await request(journalAccountPath, options);
                if (controller.signal.aborted) return;
                if (!profile) {
                    setAccount(null);
                    return;
                }
                const token = await getJournalCsrf(options);
                const savedEntries = await request(endpoint, options);
                if (controller.signal.aborted) return;
                setCsrf(token);
                setEntries(savedEntries);
                setAccount(profile);
            } catch (failure) {
                if (failure.name !== "AbortError") {
                    setError("Could not open the journal. Check that Spring Boot is running and sign in again.");
                }
            }
        }
        loadJournal();

        const stopWatching = watchJournalSessionChange(() => window.location.reload());
        return () => {
            controller.abort();
            stopWatching();
        };
    }, []);

    function resetForm() {
        setForm(emptyForm);
        setFieldErrors({});
        setEditingId(null);
    }

    async function saveEntry(event) {
        event.preventDefault();
        setError("");

        const notes = form.notes.trim();
        const errors = {};
        if (!form.mood) {
            errors.mood = "Choose a mood.";
        }
        if (!notes) {
            errors.notes = "Write a note about your day.";
        } else if (notes.length > 2000) {
            errors.notes = "Keep your note to 2,000 characters or fewer.";
        }
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) {
            document.getElementById(errors.mood ? "journal-mood" : "journal-notes")?.focus();
            return;
        }

        setBusy(true);
        try {
            if (editingId === null) {
                const saved = await journalMutation(endpoint, jsonRequest("POST", { mood: form.mood, notes }), csrf);
                setEntries((previous) => [saved, ...previous]);
            } else {
                const saved = await journalMutation(
                    `${endpoint}/${editingId}`,
                    jsonRequest("PUT", { mood: form.mood, notes }),
                    csrf,
                );
                setEntries((previous) => previous.map((entry) => entry.id === saved.id ? saved : entry));
            }
            resetForm();
        } catch (failure) {
            setError(`Could not save the entry. ${failure.message}`);
        } finally {
            setBusy(false);
        }
    }

    async function deleteEntry(id) {
        setError("");
        setBusy(true);
        try {
            await journalMutation(`${endpoint}/${id}`, { method: "DELETE" }, csrf);
            setEntries((previous) => previous.filter((entry) => entry.id !== id));
            if (editingId === id) {
                resetForm();
            }
        } catch (failure) {
            setError(`Could not delete the entry. ${failure.message}`);
        } finally {
            setBusy(false);
        }
    }

    function startEdit(entry) {
        setError("");
        setFieldErrors({});
        setEditingId(entry.id);
        setForm({ mood: entry.mood, notes: entry.notes });
    }

    if (!account) {
        return (
            <main>
                <h1>Mood Journal</h1>
                {error && <p role="alert">{error}</p>}
                {account === undefined && !error && <p role="status">Checking sign-in…</p>}
                {(account === null || error) && (
                    <p><Link to="/profile">Sign in to your journal profile</Link> to see your entries.</p>
                )}
            </main>
        );
    }

    return (
        <section aria-labelledby="journal-title">
            <h1 id="journal-title">Mood Journal</h1>
            <form onSubmit={saveEntry} noValidate>
                <fieldset disabled={busy || entries === null}>
                    <legend>{editingId === null ? "New entry" : "Edit entry"}</legend>
                    <label htmlFor="journal-mood">Mood</label>
                    <select
                        id="journal-mood"
                        aria-invalid={Boolean(fieldErrors.mood)}
                        aria-describedby={fieldErrors.mood ? "journal-mood-error" : undefined}
                        value={form.mood}
                        onChange={(event) => setForm({ ...form, mood: event.target.value })}
                        required
                    >
                        <option value="">Choose a mood</option>
                        <option value="HAPPY">Happy</option>
                        <option value="CALM">Calm</option>
                        <option value="SAD">Sad</option>
                        <option value="ANXIOUS">Anxious</option>
                    </select>
                    {fieldErrors.mood && (
                        <p id="journal-mood-error" className="field-error" role="alert">{fieldErrors.mood}</p>
                    )}
                    <label htmlFor="journal-notes">Notes</label>
                    <textarea
                        id="journal-notes"
                        aria-invalid={Boolean(fieldErrors.notes)}
                        aria-describedby={fieldErrors.notes ? "journal-notes-error" : undefined}
                        value={form.notes}
                        onChange={(event) => setForm({ ...form, notes: event.target.value })}
                        maxLength={2000}
                        required
                    />
                    {fieldErrors.notes && (
                        <p id="journal-notes-error" className="field-error" role="alert">{fieldErrors.notes}</p>
                    )}
                    <div className="button-row">
                        <Button type="submit">Save entry</Button>
                        {editingId !== null && <Button onClick={resetForm}>Cancel edit</Button>}
                    </div>
                </fieldset>
            </form>

            {error && <p role="alert">{error}</p>}
            {entries === null && !error && <p role="status">Loading entries…</p>}
            {entries?.length === 0 && <p>No entries yet.</p>}
            {entries?.map((entry) => (
                <article key={entry.id}>
                    <h2>{entry.mood} · {entry.entryDate?.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$2-$3-$1")}</h2>
                    <p>{entry.notes}</p>
                    <div className="button-row">
                        <Button disabled={busy} onClick={() => startEdit(entry)}>Edit</Button>
                        <Button disabled={busy} onClick={() => deleteEntry(entry.id)}>Delete</Button>
                    </div>
                </article>
            ))}
        </section>
    );
}
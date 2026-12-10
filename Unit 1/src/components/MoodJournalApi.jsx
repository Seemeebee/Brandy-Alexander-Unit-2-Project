import { useEffect, useState } from "react";
import { jsonRequest, request } from "../api/request";

const endpoint = "/api/mood-entries";
const emptyForm = { mood: "", notes: "" };

export default function MoodJournalApi() {
    const [entries, setEntries] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        request(endpoint, { signal: controller.signal })
            .then(setEntries)
            .catch((failure) => {
                if (failure.name !== "AbortError") {
                    setError("Could not load the journal. Check that Spring Boot is running, then refresh.");
                }
            });

        return () => controller.abort();
    }, []);

    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
    }

    async function saveEntry(event) {
        event.preventDefault();
        setError("");

        const notes = form.notes.trim();
        if (!form.mood || !notes) {
            setError("Choose a mood and enter a note.");
            return;
        }

        setBusy(true);
        try {
            if (editingId === null) {
                const saved = await request(endpoint, jsonRequest("POST", { mood: form.mood, notes }));
                setEntries((previous) => [saved, ...previous]);
            } else {
                const saved = await request(
                    `${endpoint}/${editingId}`,
                    jsonRequest("PUT", { mood: form.mood, notes }),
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
            await request(`${endpoint}/${id}`, { method: "DELETE" });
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
        setEditingId(entry.id);
        setForm({ mood: entry.mood, notes: entry.notes });
    }

    return (
        <section aria-labelledby="journal-title">
            <h1 id="journal-title">Mood Journal</h1>
            <form onSubmit={saveEntry}>
                <fieldset disabled={busy || entries === null}>
                    <legend>{editingId === null ? "New entry" : "Edit entry"}</legend>
                    <label htmlFor="journal-mood">Mood</label>
                    <select
                        id="journal-mood"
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
                    <label htmlFor="journal-notes">Notes</label>
                    <textarea
                        id="journal-notes"
                        value={form.notes}
                        onChange={(event) => setForm({ ...form, notes: event.target.value })}
                        maxLength={2000}
                        required
                    />
                    <button type="submit">Save entry</button>
                    {editingId !== null && (
                        <button type="button" onClick={resetForm}>Cancel edit</button>
                    )}
                </fieldset>
            </form>

            {error && <p role="alert">{error}</p>}
            {entries === null && !error && <p role="status">Loading entries…</p>}
            {entries?.length === 0 && <p>No entries yet.</p>}
            {entries?.map((entry) => (
                <article key={entry.id}>
                    <h2>{entry.mood} · {entry.entryDate}</h2>
                    <p>{entry.notes}</p>
                    <button type="button" disabled={busy} onClick={() => startEdit(entry)}>Edit</button>
                    <button type="button" disabled={busy} onClick={() => deleteEntry(entry.id)}>Delete</button>
                </article>
            ))}
        </section>
    );
}
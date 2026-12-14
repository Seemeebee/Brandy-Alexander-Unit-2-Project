import { useEffect, useState } from "react";
import { jsonRequest, request } from "../api/request";
import Button from "./Button";

function readLocalName() {
    try {
        return window.localStorage.getItem("path-to-peace:local-profile") ?? "";
    } catch {
        return "";
    }
}

export default function LocalProfile() {
    const [savedName, setSavedName] = useState("");
    const [name, setName] = useState(readLocalName);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        request("/api/profile", { signal: controller.signal })
            .then((profile) => {
                if (profile) {
                    setSavedName(profile.displayName);
                    setName(profile.displayName);
                }
            })
            .catch((failure) => {
                if (failure.name !== "AbortError") {
                    setError("Could not load the profile. Check that Spring Boot is running.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    async function saveProfile(event) {
        event.preventDefault();
        setNotice("");
        setError("");
        const displayName = name.trim();

        if (!displayName || displayName.length > 40) {
            setError("Enter a display name between 1 and 40 characters.");
            return;
        }

        setSaving(true);
        try {
            const profile = await request("/api/profile", jsonRequest("PUT", { displayName }));
            setSavedName(profile.displayName);
            setName(profile.displayName);
            setNotice("Profile saved.");
        } catch {
            setError("Could not save the profile. Try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <section aria-labelledby="profile-title">
            <h1 id="profile-title">{savedName ? "Your profile" : "Create a profile"}</h1>
            {loading && <p role="status">Loading profile…</p>}
            {savedName && <p>Welcome, {savedName}!</p>}
            <form onSubmit={saveProfile}>
                <fieldset disabled={loading || saving}>
                    <label htmlFor="display-name">Display name</label>
                    <input
                        id="display-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={40}
                        autoComplete="nickname"
                        required
                    />
                    <Button type="submit">
                        {saving ? "Saving…" : savedName ? "Update profile" : "Create profile"}
                    </Button>
                </fieldset>
            </form>
            {notice && <p role="status">{notice}</p>}
            {error && <p role="alert">{error}</p>}
        </section>
    );
}

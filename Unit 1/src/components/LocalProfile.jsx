import { useState } from "react";

const storageKey = "path-to-peace:local-profile";

function readProfileName() {
    try {
        return window.localStorage.getItem(storageKey) ?? "";
    } catch {
        return "";
    }
}

export default function LocalProfile() {
    const [savedName, setSavedName] = useState(readProfileName);
    const [name, setName] = useState(savedName);
    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");

    function saveProfile(event) {
        event.preventDefault();
        setNotice("");
        setError("");
        const displayName = name.trim();

        if (!displayName || displayName.length > 40) {
            setError("Enter a display name between 1 and 40 characters.");
            return;
        }

        try {
            window.localStorage.setItem(storageKey, displayName);
            setSavedName(displayName);
            setName(displayName);
            setNotice("Profile saved on this browser.");
        } catch {
            setError("This browser could not save the profile.");
        }
    }

    return (
        <section aria-labelledby="profile-title">
            <h1 id="profile-title">{savedName ? "Your local profile" : "Create a local profile"}</h1>
            <p>This profile saves your display name in this browser.</p>
            {savedName && <p>Welcome, {savedName}!</p>}
            <form onSubmit={saveProfile}>
                <label htmlFor="display-name">Display name</label>
                <input
                    id="display-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={40}
                    autoComplete="nickname"
                    required
                />
                <button type="submit">{savedName ? "Update profile" : "Create profile"}</button>
            </form>
            {notice && <p role="status">{notice}</p>}
            {error && <p role="alert">{error}</p>}
        </section>
    );
}
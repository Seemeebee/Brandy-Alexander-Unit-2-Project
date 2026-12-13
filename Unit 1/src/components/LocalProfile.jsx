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
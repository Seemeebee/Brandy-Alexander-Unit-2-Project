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
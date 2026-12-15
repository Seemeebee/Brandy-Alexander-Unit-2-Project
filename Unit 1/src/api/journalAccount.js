import { request } from "./request";

export const journalAccountPath = "/api/journal-account";
const sessionChangedKey = "path-to-peace:journal-session-changed";

export function getJournalCsrf(options) {
    return request(`${journalAccountPath}/csrf`, options);
}

export function journalMutation(path, options, csrf) {
    const headers = new Headers(options.headers);
    headers.set(csrf.headerName, csrf.token);
    return request(path, { ...options, headers });
}

export function announceJournalSessionChange() {
    try {
        window.localStorage.setItem(sessionChangedKey, window.crypto.randomUUID());
    } catch {
        // Storage may be unavailable in this browser.
    }
}

export function watchJournalSessionChange(onSessionChange) {
    function handleStorage(event) {
        if (event.key === sessionChangedKey) {
            onSessionChange();
        }
    }
    function handlePageShow(event) {
        if (event.persisted) {
            onSessionChange();
        }
    }
    window.addEventListener("storage", handleStorage);
    window.addEventListener("pageshow", handlePageShow);
    return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener("pageshow", handlePageShow);
    };
}

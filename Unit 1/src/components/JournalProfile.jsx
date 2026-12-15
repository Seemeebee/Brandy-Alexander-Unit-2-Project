import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../api/request";
import {
    announceJournalSessionChange, getJournalCsrf, journalAccountPath, journalMutation,
} from "../api/journalAccount";

export default function JournalProfile() {
    const [account, setAccount] = useState(null);
    const [loginName, setLoginName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        request(journalAccountPath, { signal: controller.signal })
            .then(setAccount)
            .catch((failure) => {
                if (failure.name !== "AbortError") {
                    setError("Could not load your journal profile.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    async function submit(event) {
        event.preventDefault();
        setError("");
        setBusy(true);

        try {
            const csrf = await getJournalCsrf();
            const username = loginName.trim();
            await journalMutation(`${journalAccountPath}/login`, {
                method: "POST",
                body: new URLSearchParams({ username, password }),
            }, csrf);
            announceJournalSessionChange();
            setAccount(await request(journalAccountPath));
            setPassword("");
        } catch {
            setError("Could not sign in. Check your journal username and password.");
        } finally {
            setBusy(false);
        }
    }

    async function signOut() {
        setError("");
        setBusy(true);
        try {
            const csrf = await getJournalCsrf();
            await journalMutation(`${journalAccountPath}/logout`, { method: "POST" }, csrf);
            setAccount(null);
            setPassword("");
            announceJournalSessionChange();
        } catch {
            setError("Could not sign out. Try again.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <section aria-labelledby="journal-profile-title">
            <h2 id="journal-profile-title">Private journal profile</h2>
            {loading && <p role="status">Checking sign-in…</p>}
            {!loading && (account ? (
                <>
                    <p>Signed in as {account.loginName}.</p>
                    <div className="button-row">
                        <Link to="/journal">Open my journal</Link>
                        <button type="button" onClick={signOut} disabled={busy}>Sign out</button>
                    </div>
                </>
            ) : (
                <form onSubmit={submit}>
                    <fieldset disabled={busy}>
                        <legend>Sign in to your journal</legend>
                        <label htmlFor="journal-username">Username</label>
                        <input id="journal-username" autoComplete="username"
                            value={loginName} onChange={(event) => setLoginName(event.target.value)}
                            pattern="[A-Za-z0-9_\-]{3,40}" title="Use 3–40 letters, numbers, underscores, or hyphens."
                            maxLength={40} required />
                        <label htmlFor="journal-password">Password</label>
                        <input id="journal-password" type="password"
                            autoComplete="current-password"
                            value={password} onChange={(event) => setPassword(event.target.value)}
                            maxLength={128} required />
                        <div className="button-row">
                            <button type="submit">{busy ? "Signing in…" : "Sign in"}</button>
                        </div>
                    </fieldset>
                </form>
            ))}
            {error && <p role="alert">{error}</p>}
        </section>
    );
}

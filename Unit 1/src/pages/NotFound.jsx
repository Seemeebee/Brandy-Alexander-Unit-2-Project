import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function NotFound() {
  const navigate = useNavigate();

  function goBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/home", { replace: true });
    }
  }

  return (
    <main>
      <h1>404 — Page not found</h1>
      <p>That page is unavailable.</p>
      <div className="button-row">
        <Button onClick={goBack}>Go back</Button>
        <Button onClick={() => navigate("/home")}>Go home</Button>
      </div>
    </main>
  );
}

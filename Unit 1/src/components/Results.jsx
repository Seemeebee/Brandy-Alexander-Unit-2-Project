// Gets the score from the assessment and lets us move between pages
import { useLocation, useNavigate } from "react-router-dom";
import SaveAssessmentResult from "./SaveAssessmentResult";

function Results() {
  // Gets information sent from the Assessment page
  const location = useLocation();

  // Lets the buttons move to different pages
  const navigate = useNavigate();

  // Gets the user's score
  const score = location.state.score;

  // Stores the recommended resource
  let resource = "";

  // Checks the score and gives a recommendation
  if (score <= 9) {
  resource = "Try a 5-minute breathing exercise.";
} else if (score <= 19) {
  resource =
    "Consider talking with someone you trust or a mental health professional.";
} else {
  resource =
    "Consider reaching out to a mental health professional for additional support. SAMHSA National Helpline: 1-800-662-HELP (4357).";
}

  return (
    // Main content of the Results page
    <main>
      <h1>Your Results</h1>

      <p>Your total score is:</p>

      {/* Displays the user's score and save */}
      <h2>{score}</h2>
        <SaveAssessmentResult score={score} />

      <h2>Recommended Resource</h2>

      {/* Displays the recommendation based on the score */}
      <p>{resource}</p>

      {/* Takes the user back to the Home page */}
      <div className="results-actions">
        <button onClick={() => navigate("/home")}>
          Back to Home
        </button>
  
        {/* Starts the assessment again */}
        <button onClick={() => navigate("/assessment")}>
          Restart Assessment
        </button>
  
        {/* Takes the user to the Mood Journal */}
        <button onClick={() => navigate("/journal")}>
          Mood Journal
        </button>
      </div>
    </main>
  );
}

export default Results;
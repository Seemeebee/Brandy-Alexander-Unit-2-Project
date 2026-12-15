// Lets us create links between pages
import { Link } from "react-router-dom";

// Imports the home image
import purple from "../images/purple.png";

function Home() {
  return (
    <main>
      {/* Website title */}
      <h1>Path to Peace</h1>

      {/* Welcome message */}
      <h2>Your journey starts here.</h2>

      {/* Displays the home image */}
      <img
        className="home-wellness-image"
        src={purple}
        alt="Peaceful image representing calm and wellness"
      />

      {/* Explains the assessment */}
      <p>
        Take a short assessment to better understand your anxiety
        and discover helpful coping strategies.
      </p>

      <nav className="button-row home-actions" aria-label="Homepage shortcuts">
        <Link to="/assessment">Start Assessment</Link>
        <Link to="/journal">Open Mood Journal</Link>
        <Link to="/assessment-history">Assessment History</Link>
        <Link to="/about">About Path to Peace</Link>
      </nav>

      {/* About section */}
      <section>
        <h2>About Path to Peace</h2>

        <p>
          Path to Peace is designed to help users understand their
          anxiety and find helpful resources for managing stress.
        </p>

      </section>

      {/* Resources section */}
      <section>
        <h2>Resources</h2>

        <p>
          Explore mental health resources and information for
          additional support.
        </p>
      </section>
    </main>
  );
}

export default Home;

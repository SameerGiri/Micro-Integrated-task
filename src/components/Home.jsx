import { useState } from "react";

import JobApplicationForm from "./JobApplicationForm";
import EventRegistrationForm from "./EventRegistrationForm";
import CustomerFeedbackForm from "./CustomerFeedbackForm";
import ResponseData from "./ResponseData";

function Home() {
  const [activeForm, setActiveForm] = useState("");

  return (
    <div className="container">
      <h1>Multi Forms App</h1>

      {/* Navigation Buttons */}
      <div className="button-group">
        <button onClick={() => setActiveForm("job")}>
          Job Application
        </button>

        <button onClick={() => setActiveForm("event")}>
          Event Registration
        </button>

        <button onClick={() => setActiveForm("feedback")}>
          Customer Feedback
        </button>

        <button onClick={() => setActiveForm("responses")}>
          Responses
        </button>
      </div>

      {/* Render Selected Form */}
      {activeForm === "job" && <JobApplicationForm />}

      {activeForm === "event" && (
        <EventRegistrationForm />
      )}

      {activeForm === "feedback" && (
        <CustomerFeedbackForm />
      )}

      {activeForm === "responses" && <ResponseData />}
    </div>
  );
}

export default Home;
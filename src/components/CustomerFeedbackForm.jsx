import { useState } from "react";

function CustomerFeedbackForm() {
  const [formData, setFormData] = useState({
    customerName: "",
    rating: "",
    serviceUsed: "",
    feedback: "",
    wouldRecommend: "",
  });

  return (
    <div className="form-box">
      <h2>Customer Feedback Form</h2>

      <input
        type="text"
        placeholder="Customer Name"
        onChange={(e) =>
          setFormData({
            ...formData,
            customerName: e.target.value,
          })
        }
      />

      <input
        type="number"
        min="1"
        max="5"
        placeholder="Rating"
        onChange={(e) =>
          setFormData({
            ...formData,
            rating: e.target.value,
          })
        }
      />

      <select
        onChange={(e) =>
          setFormData({
            ...formData,
            serviceUsed: e.target.value,
          })
        }
      >
        <option value="">Select Service</option>
        <option>Website Development</option>
        <option>App Development</option>
        <option>Support</option>
      </select>

      <textarea
        placeholder="Feedback"
        onChange={(e) =>
          setFormData({
            ...formData,
            feedback: e.target.value,
          })
        }
      />

      <select
        onChange={(e) =>
          setFormData({
            ...formData,
            wouldRecommend: e.target.value,
          })
        }
      >
        <option value="">Would Recommend?</option>
        <option>Yes</option>
        <option>No</option>
      </select>

      <button>Submit Feedback</button>
    </div>
  );
}

export default CustomerFeedbackForm;
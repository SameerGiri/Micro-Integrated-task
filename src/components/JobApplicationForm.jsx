import { useState } from "react";

function JobApplicationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    experience: "",
    skills: [],
    preferredRole: "",
  });

  const handleSkills = (e) => {
    const values = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setFormData({
      ...formData,
      skills: values,
    });
  };

  return (
    <div className="form-box">
      <h2>Job Application Form</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Experience"
        onChange={(e) =>
          setFormData({
            ...formData,
            experience: e.target.value,
          })
        }
      />

      <select multiple onChange={handleSkills}>
        <option>React</option>
        <option>Node</option>
        <option>MongoDB</option>
        <option>Express</option>
      </select>

      <select
        onChange={(e) =>
          setFormData({
            ...formData,
            preferredRole: e.target.value,
          })
        }
      >
        <option value="">Select Role</option>
        <option>Frontend Developer</option>
        <option>Backend Developer</option>
        <option>Full Stack Developer</option>
      </select>

      <button>Submit</button>
    </div>
  );
}

export default JobApplicationForm;
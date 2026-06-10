import { useState } from "react";

function EventRegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    contactNumber: "",
    ticketType: "",
    numberOfTickets: "",
    attendingDays: [],
  });

  const handleDays = (e) => {
    const values = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setFormData({
      ...formData,
      attendingDays: values,
    });
  };

  return (
    <div className="form-box">
      <h2>Event Registration Form</h2>

      <input
        type="text"
        placeholder="Full Name"
        onChange={(e) =>
          setFormData({
            ...formData,
            fullName: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Contact Number"
        onChange={(e) =>
          setFormData({
            ...formData,
            contactNumber: e.target.value,
          })
        }
      />

      <select
        onChange={(e) =>
          setFormData({
            ...formData,
            ticketType: e.target.value,
          })
        }
      >
        <option value="">Select Ticket Type</option>
        <option>Standard</option>
        <option>VIP</option>
        <option>Student</option>
      </select>

      <input
        type="number"
        placeholder="Number of Tickets"
        onChange={(e) =>
          setFormData({
            ...formData,
            numberOfTickets: e.target.value,
          })
        }
      />

      <select multiple onChange={handleDays}>
        <option>Day 1</option>
        <option>Day 2</option>
        <option>Day 3</option>
      </select>

      <button>Register</button>
    </div>
  );
}

export default EventRegistrationForm;
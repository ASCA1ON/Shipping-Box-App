import { useState } from "react";
import "./BoxForm.css";

const BoxForm = ({ addBox }) => {
  const initialFormState = {
    receiverName: "",
    weight: 0,
    color: "#000000",
    destination: "",
  };
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "weight") {
      const numericValue = Number(value);
      if (numericValue < 0) {
        setErrors((prev) => ({
          ...prev,
          weight: "Negative values are not permitted.",
        }));

        setFormData((prev) => ({
          ...prev,
          weight: 0,
        }));
        return;
      } else {
        setErrors((prev) => ({ ...prev, weight: "" }));
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.receiverName.trim()) {
      newErrors.receiverName = "Receiver name is required.";
    }

    if (formData.weight === "" || formData.weight === null) {
      newErrors.weight = "Weight is required.";
    }

    if (!formData.color) {
      newErrors.color = "Box color is required.";
    }

    if (!formData.destination) {
      newErrors.destination = "Destination country is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    addBox(formData);

    setFormData(initialFormState);
    setErrors({});
  };

  return (
    <div className="box-container">
      <form className="box-form" onSubmit={handleSubmit}>
        <h2>Add Shipping Box</h2>
        <div className="form-group">
          <label>Receiver Name</label>
          <input
            type="text"
            name="receiverName"
            value={formData.receiverName}
            onChange={handleChange}
          />
          <div className="error-container">
            {errors.receiverName && (
              <span className="error">{errors.receiverName}</span>
            )}
          </div>
        </div>
        <div className="form-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
          />
          <div className="error-container">
            {errors.weight && <span className="error">{errors.weight}</span>}
          </div>
        </div>
        <div className="form-group">
          <label>Box Color</label>
          <input
            type="color"
            name="color"
            className="color-picker"
            value={formData.color}
            onChange={handleChange}
          />
          <div className="error-container">
            {errors.color && <span className="error">{errors.color}</span>}
          </div>
        </div>
        <div className="form-group">
          <label>Destination Country</label>
          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
          >
            <option value="">Select country</option>
            <option value="Sweden">Sweden</option>
            <option value="China">China</option>
            <option value="Brazil">Brazil</option>
            <option value="Australia">Australia</option>
          </select>
          <div className="error-container">
            {errors.destination && (
              <span className="error">{errors.destination}</span>
            )}
          </div>
        </div>

        <button type="submit" className="save-btn">
          Save
        </button>
      </form>
    </div>
  );
};

export default BoxForm;

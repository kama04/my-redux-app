import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/userSlice";

function UserForm() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && age.trim()) {
      dispatch(addUser({ name: name.trim(), age: parseInt(age) }));
      setName("");
      setAge("");
      setShowForm(false);
    }
  };

  return (
    <div className="user-form-wrapper">
      {!showForm ? (
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          ➕ Add User
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="user-form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="form-input"
            required
            min="1"
            max="120"
          />
          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              Save
            </button>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default UserForm;

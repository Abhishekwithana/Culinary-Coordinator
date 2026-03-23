import { useState } from "react";
import { register } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await register(data);
    navigate("/login");
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name"
        onChange={(e) => setData({...data, name: e.target.value})} />
      <input placeholder="Email"
        onChange={(e) => setData({...data, email: e.target.value})} />
      <input placeholder="Password" type="password"
        onChange={(e) => setData({...data, password: e.target.value})} />
      <button onClick={handleSubmit}>Register</button>
    </div>
  );
};

export default Register;
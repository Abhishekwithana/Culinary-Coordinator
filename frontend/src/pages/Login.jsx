import { useState } from "react";
import { login } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const res = await login(data);
    localStorage.setItem("token", res.data.token);
    navigate("/");
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email"
        onChange={(e) => setData({...data, email: e.target.value})} />
      <input placeholder="Password" type="password"
        onChange={(e) => setData({...data, password: e.target.value})} />
      <button onClick={handleSubmit}>Login</button>
    </div>
  );
};

export default Login;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setUserName }) => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  let Realemail = "ashu@123gmail.com";
  let Realpass = "1234";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === Realemail && pass === Realpass) {
      setUserName(name);
      navigate("/profile");

    } else {
      alert("User not found");
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <input type="text" placeholder="Enter your Name.." onChange={(e) => setName(e.target.value)} required
      />

      <br /><br />

      <input type="email" placeholder="Enter your Email.." onChange={(e) => setEmail(e.target.value)} required
      />

      <br /><br />

      <input type="password" placeholder="Enter your password.." onChange={(e) => setPass(e.target.value)} required
      />

      <br /><br />

      <button type="submit">Submit</button>

    </form>
  );
};

export default Login;
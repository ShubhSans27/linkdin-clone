import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../useAuth";

export function Login() {
  const [login, setLogin] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();
  const {logins} = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLogin({ ...login, [name]: value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = login;

    if (!email.trim() || !password.trim()) {
      setError('Please fill all credentials');
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email.trim(), password: password.trim() })
      });

      const result = await response.json();

      if (result.success) {
        logins("token123")
        navigate('/dashboard');
      } else {
        setError(result.msg || 'Login failed');
      }

    } catch (err) {
      setError('Something went wrong. Try again.');
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <input
            type="text"
            name="email"
            placeholder="Enter email"
            value={login.email}
            onChange={handleChange}
          />
          <br />
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={login.password}
            onChange={handleChange}
          />
          <br /><br />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

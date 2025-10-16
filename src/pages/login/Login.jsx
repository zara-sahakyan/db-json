import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

function Login () {
  const [email, setEmail] = useState ('');
  const [password, setPassword] = useState ('');
  const [error, setError] = useState ('');
  const navigate = useNavigate ();

  const handleSubmit = e => {
    e.preventDefault ();

    fetch ('http://localhost:3005/users_data')
      .then (res => res.json ())
      .then (users => {
        const user = users.find (
          u => u.email === email && u.password === password
        );

        if (!user) {
          setError ('Invalid email or password');
          return;
        }

        fetch ('http://localhost:3005/login_data', {
          method: 'POST',
          body: JSON.stringify (user),
        }).then (() => {
          navigate ('/profile', {state: user});
        });
      });
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={e => setEmail (e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword (e.target.value)}
            required
          />
        </div>
        {error && <p style={{color: 'red'}}>{error}</p>}
        <button type="submit" className="submit-btn">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;

import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';

function Registration () {
  const navigate = useNavigate ();
  const [error, setError] = useState ('');

  const handleSubmit = e => {
    e.preventDefault ();
    setError ('');

    const [
      firstName,
      lastName,
      age,
      phoneNumber,
      email,
      userName,
      password,
    ] = e.target;

    const newUser = {
      id: new Date ().getTime ().toString (),
      firstName: firstName.value,
      lastName: lastName.value,
      age: age.value,
      phoneNumber: phoneNumber.value,
      email: email.value,
      userName: userName.value,
      password: password.value,
    };

    fetch ('http://localhost:3005/users_data')
      .then (res => res.json ())
      .then (users => {
        const isDuplicate = users.some (
          user =>
            user.email === newUser.email ||
            user.userName === newUser.userName ||
            user.phoneNumber === newUser.phoneNumber
        );

        if (isDuplicate) {
          setError (
            'A user with this email, username, or phone number already exists!'
          );
          return;
        }
        fetch ('http://localhost:3005/users_data', {
          method: 'POST',
          body: JSON.stringify (newUser),
        }).then (() => {
          navigate ('/login');
        });
      });
  };

  return (
    <div className="form-container">
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name:</label>
          <input type="text" name="firstName" required />
        </div>

        <div className="form-group">
          <label>Last Name:</label>
          <input type="text" name="lastName" required />
        </div>

        <div className="form-group">
          <label>Age:</label>
          <input type="number" name="age" required />
        </div>

        <div className="form-group">
          <label>Phone Number:</label>
          <input type="number" name="phoneNumber" required />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" required />
        </div>

        <div className="form-group">
          <label>Username:</label>
          <input type="text" name="userName" required />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input type="password" name="password" required />
        </div>

        <button type="submit" className="submit-btn">
          Register
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default Registration;

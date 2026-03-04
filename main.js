const style = document.createElement("style");

style.textContent = `
.login-container {
  width: 350px;
  margin: 100px auto;
  padding: 30px;
  box-shadow: 0 0 15px rgba(0,0,0,0.1);
  border-radius: 10px;
  background: #fff;
  text-align: center;
  font-family: Arial, sans-serif;
}

.input-group {
  margin-bottom: 15px;
  text-align: left;
}

.input-group input {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  width: 100%;
  padding: 10px;
  background: red;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s ease;
}

button:hover {
  background: black;
}

#message {
  margin-top: 15px;
}
`;

document.head.appendChild(style);

const main = document.createElement("main");
main.id = "main";

main.innerHTML = `
  <div class="login-container">
    <h2>Login</h2>
    
    <form id="loginForm">
      <div class="input-group">
        <label>Email</label>
        <input type="email" id="email" placeholder="Enter your email" required>
      </div>

      <div class="input-group">
        <label>Password</label>
        <input type="password" id="password" placeholder="Enter your password" required>
      </div>

      <button type="submit">Login</button>
      <p id="message"></p>
    </form>
  </div>
`;

document.body.appendChild(main);
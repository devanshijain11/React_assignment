require("dotenv").config();
const express = require("express");
const { auth, requiresAuth } = require("express-openid-connect");

const app = express();

const config = {
  authRequired: false,
  auth0Logout: true,
  secret: process.env.SECRET,
  baseURL: process.env.BASE_URL,
  clientID: process.env.CLIENT_ID,
  issuerBaseURL: process.env.ISSUER_BASE_URL,
};

app.use(auth(config));

app.get("/", (req, res) => {
  res.send(`
    <h1>Hospitality Assignment</h1>
    <p>Welcome ${req.oidc.isAuthenticated() ? req.oidc.user.name : "Guest"}</p>
    <a href="/login">Login</a> |
    <a href="/profile">Profile</a> |
    <a href="/logout">Logout</a>
  `);
});

app.get("/profile", requiresAuth(), (req, res) => {
  res.json(req.oidc.user);
});

app.listen(3000, () => {
  console.log("Auth server running on http://localhost:3000");
});

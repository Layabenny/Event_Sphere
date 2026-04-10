const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");
const QRCode = require("qrcode");

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* LOGIN */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (result.length > 0)
        res.send({ success: true, role: result[0].role });
      else
        res.send({ success: false });
    }
  );
});

/* CREATE EVENT */
app.post("/events", (req, res) => {
  const { name, date, location, description, category, price, capacity } = req.body;

  db.query(
    "INSERT INTO events (name, date, location, description, category, price, capacity) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [name, date, location, description, category, price, capacity],
    (err, result) => {
      if (err) return res.send(err);
      res.send({ id: result.insertId });
    }
  );
});

/* GET EVENTS */
app.get("/events", (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    res.send(result);
  });
});

/* REGISTER WITH QR */
app.post("/register", async (req, res) => {
  const { event_id, name, email, tickets } = req.body;

  db.query(
    "INSERT INTO registrations (event_id, name, email, tickets) VALUES (?, ?, ?, ?)",
    [event_id, name, email, tickets || 1],
    async (err, result) => {

      const qrData = JSON.stringify({
        registrationId: result.insertId,
        event_id,
        name,
        email,
        tickets
      });

      const qr = await QRCode.toDataURL(qrData);
      res.send({ qr });
    }
  );
});

/* VERIFY QR */
app.post("/verify", (req, res) => {
  const { registrationId } = req.body;

  db.query(
    "SELECT * FROM registrations WHERE id=?",
    [registrationId],
    (err, result) => {

      if (result.length === 0)
        return res.send({ valid: false, message: "Invalid Ticket ❌" });

      if (result[0].checked_in)
        return res.send({ valid: false, message: "Already Checked-In ❌" });

      db.query(
        "UPDATE registrations SET checked_in=TRUE WHERE id=?",
        [registrationId]
      );

      res.send({
        valid: true,
        user: result[0],
        message: "Checked-In Successfully ✅"
      });
    }
  );
});

/* FILTER EVENTS */
app.get("/events/filter", (req, res) => {
  const { category } = req.query;

  db.query(
    "SELECT * FROM events WHERE category LIKE ?",
    [`%${category}%`],
    (err, result) => {
      res.send(result);
    }
  );
});

/* ORGANIZER DASHBOARD */
app.get("/dashboard", (req, res) => {
  db.query(
    `SELECT 
      COUNT(*) AS total_registrations,
      SUM(tickets) AS total_tickets
     FROM registrations`,
    (err, result) => {
      res.send(result[0]);
    }
  );
});

/* USER REGISTER */
app.post("/users/register", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, password],
    (err, result) => {
      if (err) return res.send(err);
      res.send({ success: true });
    }
  );
});

app.listen(5000, () => console.log("Server running 🚀"));
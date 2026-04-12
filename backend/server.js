const http = require("http");
const url = require("url");
const db = require("./db");
const crypto = require("crypto");
const QRCode = require("qrcode");

// hash function
function hashPassword(password) {
  return crypto.createHash("sha256").update(String(password)).digest("hex");
}

const server = http.createServer((req, res) => {

  // CORS FIX (VERY IMPORTANT)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    return res.end();
  }

  // ================= REGISTER =================
  if (req.url === "/register" && req.method === "POST") {
  let body = "";

  req.on("data", chunk => {
    body += chunk;
  });

  req.on("end", () => {
    console.log("REGISTER BODY:", body); // 🔥 debug

    try {
      const data = JSON.parse(body);

      const { name, email, password, role } = data;

      // ✅ validation
      if (!name || !email || !password) {
        return res.end(JSON.stringify({ error: "All fields required" }));
      }

      const hashed = hashPassword(password);

      db.query(
        "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
        [name, email, hashed, role || "user"],
        (err) => {
          if (err) {
            console.error(err);
            return res.end(JSON.stringify({ error: "DB Error" }));
          }

          res.end(JSON.stringify({ message: "Registered Successfully" }));
        }
      );

    } catch (err) {
      console.error(err);
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  });
}

  // ================= LOGIN =================
  else if (req.url === "/login" && req.method === "POST") {
  let body = "";

  req.on("data", chunk => {
    body += chunk;
  });

  req.on("end", () => {
    console.log("LOGIN BODY:", body); // 🔥 debug

    try {
      const data = JSON.parse(body);

      const { email, password } = data;

      // ✅ validation
      if (!email || !password) {
        return res.end(JSON.stringify({ error: "Missing fields" }));
      }

      const hashed = hashPassword(password);

      db.query(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email, hashed],
        (err, result) => {
          if (err) {
            console.error(err);
            return res.end(JSON.stringify({ error: "DB Error" }));
          }

          if (result && result.length > 0) {
            res.end(JSON.stringify(result[0]));
          } else {
            res.end(JSON.stringify({ message: "Invalid login" }));
          }
        }
      );

    } catch (err) {
      console.error(err);
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  });
}

  // ================= CREATE EVENT =================
  else if (req.url === "/create-event" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      const { name, date, venue, price } = JSON.parse(body);

      db.query(
        "INSERT INTO events (name,date,venue,price) VALUES (?,?,?,?)",
        [name, date, venue, price],
        (err) => {
          if (err) {
            res.end(JSON.stringify({ error: "Error creating event" }));
          } else {
            res.end(JSON.stringify({ message: "Event created" }));
          }
        }
      );
    });
  }

  // ================= GET EVENTS =================
  else if (req.url === "/events" && req.method === "GET") {
    db.query("SELECT * FROM events", (err, result) => {
      res.end(JSON.stringify(result));
    });
  }

  // ================= BOOK TICKET =================
  else if (req.url === "/book" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", async () => {
      const { userId, eventId } = JSON.parse(body);

      const qr = await QRCode.toDataURL(`user:${userId}-event:${eventId}`);

      db.query(
        "INSERT INTO tickets (user_id,event_id,qr) VALUES (?,?,?)",
        [userId, eventId, qr],
        () => {
          res.end(JSON.stringify({ message: "Booked", qr }));
        }
      );
    });
  }

  else if (req.url === "/admin-stats" && req.method === "GET") {
  db.query("SELECT COUNT(*) AS users FROM users", (err, u) => {
    db.query("SELECT COUNT(*) AS events FROM events", (err, e) => {
      db.query("SELECT COUNT(*) AS tickets FROM tickets", (err, t) => {

        res.end(JSON.stringify({
          users: u[0].users,
          events: e[0].events,
          tickets: t[0].tickets
        }));

      });
    });
  });
}

  // ================= DEFAULT =================
  else {
    res.end("API Running 🚀");
  }
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
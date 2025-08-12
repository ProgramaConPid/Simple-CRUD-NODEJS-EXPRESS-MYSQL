import express from "express";
import { connection } from "./db.js";
import path from "path";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "src", "views")));

app.post("/usuarios", (req, res) => {
  const { nombre, email } = req.body;
  connection.query(
    "INSERT INTO usuarios (nombre, email) VALUES (?, ?)",
    [nombre, email],
    (err) => {
      if (err) throw err;
      res.redirect("/");
    }
  );
});

app.get("/usuarios", (req, res) => {
  connection.query("SELECT * FROM usuarios", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.put("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, email } = req.body;
  connection.query( 
    "UPDATE usuarios SET nombre=?, email=? WHERE id=?",
    [nombre, email, id],
    (err) => {
      if (err) throw err;
      res.sendStatus(200);
    }
  );
});

app.get("/usuarios/delete/:id", (req, res) => {
  const { id } = req.params;
  connection.query("DELETE FROM usuarios WHERE id=?", [id], (err) => {
    if (err) throw err;
    res.redirect("/");
  });
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

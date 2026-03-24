const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    const filePath = path.join(__dirname, "views", "home.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const data = {
        title: "Servidor con Handlebars 🚀",
        welcomeMessage: "Bienvenido al laboratorio de Node.js",
        day: new Date().toLocaleDateString("es-PE"),
        students: ["Ana", "Luis", "Pedro", "María"],
      };

      const html = template(data);

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });
  } else if (req.url === "/about") {
    const filePath = path.join(__dirname, "views", "about.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const data = {
        course: "Desarrollo de Aplicaciones Web Avanzado",
        teacher: "Ing. Juan Pérez",
        date: new Date().toLocaleDateString("es-PE"),
      };

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(template(data));
    });
  } else if (req.url === "/students") {
    const filePath = path.join(__dirname, "views", "students.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const students = [
        { nombre: "Ana", nota: 18 },
        { nombre: "Luis", nota: 14 },
        { nombre: "Pedro", nota: 16 },
        { nombre: "María", nota: 12 },
      ];

      const data = {
        students: students.map((s) => ({
          ...s,
          aprobado: s.nota > 15,
        })),
      };

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(template(data));
    });
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
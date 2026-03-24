const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

function isValidStudent(data) {
  return (
    data.name &&
    data.name.trim() !== "" &&
    data.email &&
    data.email.trim() !== "" &&
    data.course &&
    data.course.trim() !== "" &&
    data.phone &&
    data.phone.trim() !== ""
  );
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // GET /students
  if (url === "/students" && method === "GET") {
    return sendJson(res, 200, repo.getAll());
  }

  // GET /students/:id
  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const student = repo.getById(id);

    if (student) {
      return sendJson(res, 200, student);
    }

    return sendJson(res, 404, { error: "Estudiante no encontrado" });
  }

  // POST /students
  else if (url === "/students" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const newStudent = JSON.parse(body);

        if (!isValidStudent(newStudent)) {
          return sendJson(res, 400, {
            error: "Los campos name, email, course y phone son obligatorios"
          });
        }

        const created = repo.create(newStudent);
        return sendJson(res, 201, created);
      } catch {
        return sendJson(res, 400, { error: "JSON inválido" });
      }
    });
  }

  // PUT /students/:id
  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const updateData = JSON.parse(body);

        if (
          updateData.name !== undefined && updateData.name.trim() === "" ||
          updateData.email !== undefined && updateData.email.trim() === "" ||
          updateData.course !== undefined && updateData.course.trim() === "" ||
          updateData.phone !== undefined && updateData.phone.trim() === ""
        ) {
          return sendJson(res, 400, {
            error: "name, email, course y phone no pueden estar vacíos"
          });
        }

        const updated = repo.update(id, updateData);

        if (updated) {
          return sendJson(res, 200, updated);
        }

        return sendJson(res, 404, { error: "Estudiante no encontrado" });
      } catch {
        return sendJson(res, 400, { error: "JSON inválido" });
      }
    });
  }

  // DELETE /students/:id
  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const deleted = repo.remove(id);

    if (deleted) {
      return sendJson(res, 200, deleted);
    }

    return sendJson(res, 404, { error: "Estudiante no encontrado" });
  }

  // POST /ListByStatus
  else if (url === "/ListByStatus" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        if (!data.status || data.status.trim() === "") {
          return sendJson(res, 400, {
            error: "El campo status es obligatorio"
          });
        }

        const result = repo.listByStatus(data.status);
        return sendJson(res, 200, result);
      } catch {
        return sendJson(res, 400, { error: "JSON inválido" });
      }
    });
  }

  // POST /ListByGrade
  else if (url === "/ListByGrade" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        if (data.grade === undefined || isNaN(data.grade)) {
          return sendJson(res, 400, {
            error: "El campo grade es obligatorio y debe ser numérico"
          });
        }

        const result = repo.listByGrade(Number(data.grade));
        return sendJson(res, 200, result);
      } catch {
        return sendJson(res, 400, { error: "JSON inválido" });
      }
    });
  }

  // Ruta no encontrada
  else {
    return sendJson(res, 404, { error: "Ruta no encontrada" });
  }
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
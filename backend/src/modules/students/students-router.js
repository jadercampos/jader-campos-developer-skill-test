const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");

// Middleware de debug para todas as rotas
router.use((req, res, next) => {
  console.log('🔍 DEBUG: Rota students acessada:', req.method, req.path);
  next();
});

router.get("", studentController.handleGetAllStudents);
router.post("", studentController.handleAddStudent);
router.get("/:id", studentController.handleGetStudentDetail);
router.post("/:id/status", studentController.handleStudentStatus);
router.put("/:id", studentController.handleUpdateStudent);
router.delete("/:id", studentController.handleDeleteStudent);

// Rotas adicionais
router.get("/stats/overview", studentController.handleGetStudentStats);
router.post("/search/advanced", studentController.handleSearchStudentsAdvanced);

// Rota de teste temporária (sem autenticação)
router.put("/test/:id", studentController.handleUpdateStudent);

module.exports = { studentsRoutes: router };

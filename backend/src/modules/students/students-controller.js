const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent, deleteStudent, getStudentStats, searchStudentsAdvanced } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const { name, className, section, roll } = req.query;
    const payload = { name, className, section, roll };
    
    const students = await getAllStudents(payload);
    res.status(200).json({
        success: true,
        data: { students },
        message: "Students retrieved successfully"
    });
});

const handleAddStudent = asyncHandler(async (req, res) => {
    // Mapeamento de campos para garantir compatibilidade com a função SQL
    const mappedPayload = {
        name: req.body.name,
        email: req.body.email,
        gender: req.body.gender,
        phone: req.body.phone,
        dob: req.body.dob,
        currentAddress: req.body.currentAddress || req.body.address,
        permanentAddress: req.body.permanentAddress,
        fatherName: req.body.fatherName,
        fatherPhone: req.body.fatherPhone,
        motherName: req.body.motherName,
        motherPhone: req.body.motherPhone,
        guardianName: req.body.guardianName,
        guardianPhone: req.body.guardianPhone,
        relationOfGuardian: req.body.relationOfGuardian,
        systemAccess: req.body.systemAccess !== undefined ? req.body.systemAccess : true,
        class: req.body.class || req.body.className,
        section: req.body.section || req.body.sectionName,
        admissionDate: req.body.admissionDate,
        roll: req.body.roll
    };
    
    const result = await addNewStudent(mappedPayload);
    res.status(201).json({
        success: true,
        message: result.message
    });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    console.log('🚀 CONTROLLER: handleUpdateStudent chamado!');
    
    const { id } = req.params;
    
    // Mapeamento de campos para garantir compatibilidade com a função SQL
    const mappedPayload = {
        userId: id,
        name: req.body.name,
        email: req.body.email,
        gender: req.body.gender,
        phone: req.body.phone,
        dob: req.body.dob,
        currentAddress: req.body.currentAddress || req.body.address,
        permanentAddress: req.body.permanentAddress,
        fatherName: req.body.fatherName,
        fatherPhone: req.body.fatherPhone,
        motherName: req.body.motherName,
        motherPhone: req.body.motherPhone,
        guardianName: req.body.guardianName,
        guardianPhone: req.body.guardianPhone,
        relationOfGuardian: req.body.relationOfGuardian,
        systemAccess: req.body.systemAccess !== undefined ? req.body.systemAccess : true,
        class: req.body.class || req.body.className,
        section: req.body.section || req.body.sectionName,
        admissionDate: req.body.admissionDate,
        roll: req.body.roll
    };
    
    // Debug: Log do payload
    console.log('🔍 Debug - Update Student Payload Original:', req.body);
    console.log('🔍 Debug - Update Student Payload Mapeado:', mappedPayload);
    console.log('🔍 Debug - Student ID:', id);
    
    try {
        console.log('🔍 Debug - Chamando updateStudent...');
        const result = await updateStudent(mappedPayload);
        console.log('🔍 Debug - Resultado:', result);
        
        res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (error) {
        console.error('❌ Erro no controller:', error);
        throw error;
    }
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const student = await getStudentDetail(id);
    res.status(200).json({
        success: true,
        data: student,
        message: "Student details retrieved successfully"
    });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status, reviewerId } = req.body;
    
    const result = await setStudentStatus({ 
        userId: id, 
        reviewerId, 
        status 
    });
    
    res.status(200).json({
        success: true,
        message: result.message
    });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    console.log('🗑️ CONTROLLER: handleDeleteStudent chamado para ID:', id);
    console.log('🔍 CONTROLLER: Parâmetros recebidos:', req.params);
    console.log('🔍 CONTROLLER: Headers recebidos:', req.headers);
    
    try {
        console.log('🔍 CONTROLLER: Chamando deleteStudent...');
        const result = await deleteStudent(id);
        console.log('🔍 CONTROLLER: Resultado de deleteStudent:', result);
        
        res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (error) {
        console.error('❌ Erro no controller deleteStudent:', error);
        console.error('❌ Stack trace:', error.stack);
        throw error;
    }
});

const handleGetStudentStats = asyncHandler(async (req, res) => {
    console.log('📊 CONTROLLER: handleGetStudentStats chamado');
    
    try {
        const stats = await getStudentStats();
        res.status(200).json({
            success: true,
            data: stats,
            message: "Student statistics retrieved successfully"
        });
    } catch (error) {
        console.error('❌ Erro no controller getStudentStats:', error);
        throw error;
    }
});

const handleSearchStudentsAdvanced = asyncHandler(async (req, res) => {
    const { query, filters } = req.body;
    
    console.log('🔍 CONTROLLER: handleSearchStudentsAdvanced chamado');
    console.log('🔍 Query:', query);
    console.log('🔍 Filters:', filters);
    
    try {
        const results = await searchStudentsAdvanced({ query, filters });
        res.status(200).json({
            success: true,
            data: results,
            message: "Advanced search completed successfully"
        });
    } catch (error) {
        console.error('❌ Erro no controller searchStudentsAdvanced:', error);
        throw error;
    }
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
    handleDeleteStudent,
    handleGetStudentStats,
    handleSearchStudentsAdvanced,
};

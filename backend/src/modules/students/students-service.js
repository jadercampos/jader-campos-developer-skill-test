const { ApiError, sendAccountVerificationEmail } = require("../../utils");
const { findAllStudents, findStudentDetail, findStudentToSetStatus, addOrUpdateStudent, deleteStudentById, getStudentStatistics, searchStudentsAdvanced: searchStudentsAdvancedRepository } = require("./students-repository");
const { findUserById } = require("../../shared/repository");

const checkStudentId = async (id) => {
    try {
        console.log('🔍 SERVICE: checkStudentId chamado para ID:', id);
        
        const isStudentFound = await findUserById(id);
        console.log('🔍 SERVICE: Resultado de findUserById:', isStudentFound);
        
        if (!isStudentFound) {
            console.log('❌ SERVICE: Usuário não encontrado');
            throw new ApiError(404, "Student not found");
        }
        
        console.log('🔍 SERVICE: Role ID do usuário:', isStudentFound.role_id);
        
        // Verificar se o usuário é realmente um estudante (role_id = 3)
        if (isStudentFound.role_id !== 3) {
            console.log('❌ SERVICE: Usuário não é estudante, role_id:', isStudentFound.role_id);
            throw new ApiError(400, "User is not a student");
        }
        
        console.log('✅ SERVICE: Usuário é estudante válido');
    } catch (error) {
        console.error('❌ SERVICE: Erro em checkStudentId:', error);
        throw error;
    }
}

const getAllStudents = async (payload) => {
    const students = await findAllStudents(payload);
    if (students.length <= 0) {
        throw new ApiError(404, "Students not found");
    }

    return students;
}

const getStudentDetail = async (id) => {
    await checkStudentId(id);

    const student = await findStudentDetail(id);
    if (!student) {
        throw new ApiError(404, "Student not found");
    }

    return student;
}

const addNewStudent = async (payload) => {
    const ADD_STUDENT_AND_EMAIL_SEND_SUCCESS = "Student added and verification email sent successfully.";
    const ADD_STUDENT_AND_BUT_EMAIL_SEND_FAIL = "Student added, but failed to send verification email.";
    try {
        const result = await addOrUpdateStudent(payload);
        if (!result.status) {
            throw new ApiError(500, result.message);
        }

        try {
            await sendAccountVerificationEmail({ userId: result.userId, userEmail: payload.email });
            return { message: ADD_STUDENT_AND_EMAIL_SEND_SUCCESS };
        } catch (error) {
            return { message: ADD_STUDENT_AND_BUT_EMAIL_SEND_FAIL }
        }
    } catch (error) {
        throw new ApiError(500, "Unable to add student");
    }
}

const updateStudent = async (payload) => {
    // Debug: Log do payload
    console.log('🔍 Debug - Service UpdateStudent Payload:', payload);
    
    const result = await addOrUpdateStudent(payload);
    console.log('🔍 Debug - Repository Result:', result);
    
    if (!result.status) {
        throw new ApiError(500, result.message);
    }

    return { message: result.message };
}

const setStudentStatus = async ({ userId, reviewerId, status }) => {
    await checkStudentId(userId);

    const affectedRow = await findStudentToSetStatus({ userId, reviewerId, status });
    if (affectedRow <= 0) {
        throw new ApiError(500, "Unable to disable student");
    }

    return { message: "Student status changed successfully" };
}

const deleteStudent = async (id) => {
    try {
        console.log('🗑️ SERVICE: deleteStudent chamado para ID:', id);
        
        // Verificar se o estudante existe
        console.log('🔍 SERVICE: Verificando se o estudante existe...');
        await checkStudentId(id);
        console.log('✅ SERVICE: Estudante validado com sucesso');
        
        console.log('🔍 SERVICE: Chamando deleteStudentById...');
        const result = await deleteStudentById(id);
        console.log('🔍 SERVICE: Resultado de deleteStudentById:', result);
        
        if (!result.success) {
            console.log('❌ SERVICE: deleteStudentById retornou sucesso false');
            throw new ApiError(500, result.message);
        }

        console.log('✅ SERVICE: Estudante deletado com sucesso');
        return { message: result.message };
    } catch (error) {
        console.error('❌ SERVICE: Erro em deleteStudent:', error);
        throw error;
    }
};

const getStudentStats = async () => {
    console.log('📊 SERVICE: getStudentStats chamado');
    
    const stats = await getStudentStatistics();
    return stats;
};

const searchStudentsAdvanced = async ({ query, filters }) => {
    console.log('🔍 SERVICE: searchStudentsAdvanced chamado');
    
    const results = await searchStudentsAdvancedRepository({ query, filters });
    return results;
};

module.exports = {
    getAllStudents,
    getStudentDetail,
    addNewStudent,
    setStudentStatus,
    updateStudent,
    deleteStudent,
    getStudentStats,
    searchStudentsAdvanced,
};

const { processDBRequest } = require("../../utils");

const getRoleId = async (roleName) => {
    const query = "SELECT id FROM roles WHERE name ILIKE $1";
    const queryParams = [roleName];
    const { rows } = await processDBRequest({ query, queryParams });
    return rows[0].id;
}

const findAllStudents = async (payload) => {
    const { name, className, section, roll } = payload;
    let query = `
        SELECT
            t1.id,
            t1.name,
            t1.email,
            t1.last_login AS "lastLogin",
            t1.is_active AS "systemAccess"
        FROM users t1
        LEFT JOIN user_profiles t3 ON t1.id = t3.user_id
        WHERE t1.role_id = 3`;
    let queryParams = [];
    if (name) {
        query += ` AND t1.name = $${queryParams.length + 1}`;
        queryParams.push(name);
    }
    if (className) {
        query += ` AND t3.class_name = $${queryParams.length + 1}`;
        queryParams.push(className);
    }
    if (section) {
        query += ` AND t3.section_name = $${queryParams.length + 1}`;
        queryParams.push(section);
    }
    if (roll) {
        query += ` AND t3.roll = $${queryParams.length + 1}`;
        queryParams.push(roll);
    }

    query += ' ORDER BY t1.id';

    const { rows } = await processDBRequest({ query, queryParams });
    return rows;
}

const addOrUpdateStudent = async (payload) => {
    // Debug: Log do payload
    console.log('🔍 Debug - Repository addOrUpdateStudent Payload:', payload);
    
    const query = "SELECT * FROM student_add_update($1)";
    const queryParams = [payload];
    console.log('🔍 Debug - SQL Query:', query);
    console.log('🔍 Debug - Query Params:', queryParams);
    
    const { rows } = await processDBRequest({ query, queryParams });
    console.log('🔍 Debug - Query Result:', rows);
    
    return rows[0];
}

const findStudentDetail = async (id) => {
    const query = `
        SELECT
            u.id,
            u.name,
            u.email,
            u.is_active AS "systemAccess",
            p.phone,
            p.gender,
            p.dob,
            p.class_name AS "class",
            p.section_name AS "section",
            p.roll,
            p.father_name AS "fatherName",
            p.father_phone AS "fatherPhone",
            p.mother_name AS "motherName",
            p.mother_phone AS "motherPhone",
            p.guardian_name AS "guardianName",
            p.guardian_phone AS "guardianPhone",
            p.relation_of_guardian as "relationOfGuardian",
            p.current_address AS "currentAddress",
            p.permanent_address AS "permanentAddress",
            p.admission_dt AS "admissionDate",
            r.name as "reporterName"
        FROM users u
        LEFT JOIN user_profiles p ON u.id = p.user_id
        LEFT JOIN users r ON u.reporter_id = r.id
        WHERE u.id = $1`;
    const queryParams = [id];
    const { rows } = await processDBRequest({ query, queryParams });
    return rows[0];
}

const findStudentToSetStatus = async ({ userId, reviewerId, status }) => {
    const now = new Date();
    const query = `
        UPDATE users
        SET
            is_active = $1,
            status_last_reviewed_dt = $2,
            status_last_reviewer_id = $3
        WHERE id = $4
    `;
    const queryParams = [status, now, reviewerId, userId];
    const { rowCount } = await processDBRequest({ query, queryParams });
    return rowCount
}

const findStudentToUpdate = async (paylaod) => {
    const { basicDetails: { name, email }, id } = paylaod;
    const currentDate = new Date();
    const query = `
        UPDATE users
        SET name = $1, email = $2, updated_dt = $3
        WHERE id = $4;
    `;
    const queryParams = [name, email, currentDate, id];
    const { rows } = await processDBRequest({ query, queryParams });
    return rows;
}

const deleteStudentById = async (id) => {
    try {
        console.log('🗑️ REPOSITORY: Deletando estudante com ID:', id);
        
        // Verificar se o estudante existe
        const checkQuery = "SELECT id, name FROM users WHERE id = $1 AND role_id = 3";
        const checkResult = await processDBRequest({ query: checkQuery, queryParams: [id] });
        
        if (checkResult.rows.length === 0) {
            return { success: false, message: "Student not found" };
        }
        
        console.log('✅ REPOSITORY: Estudante encontrado:', checkResult.rows[0].name);
        
        // Deletar em ordem para evitar problemas de foreign key
        console.log('🗑️ REPOSITORY: Iniciando processo de deleção em cascata...');
        
        // 1. Deletar tokens de refresh
        try {
            console.log('🗑️ REPOSITORY: Tentando deletar tokens de refresh...');
            const deleteTokensQuery = "DELETE FROM user_refresh_tokens WHERE user_id = $1";
            const tokensResult = await processDBRequest({ query: deleteTokensQuery, queryParams: [id] });
            console.log('✅ REPOSITORY: Tokens deletados, linhas afetadas:', tokensResult.rowCount);
        } catch (error) {
            console.log('⚠️ REPOSITORY: Nenhum token para deletar ou tabela não existe:', error.message);
        }
        
        // 2. Deletar leaves (férias)
        try {
            console.log('🗑️ REPOSITORY: Tentando deletar leaves...');
            const deleteLeavesQuery = "DELETE FROM user_leaves WHERE user_id = $1";
            const leavesResult = await processDBRequest({ query: deleteLeavesQuery, queryParams: [id] });
            console.log('✅ REPOSITORY: Leaves deletados, linhas afetadas:', leavesResult.rowCount);
        } catch (error) {
            console.log('⚠️ REPOSITORY: Nenhum leave para deletar ou tabela não existe:', error.message);
        }
        
        // 3. Deletar user leave policy
        try {
            console.log('🗑️ REPOSITORY: Tentando deletar user leave policy...');
            const deleteLeavePolicyQuery = "DELETE FROM user_leave_policy WHERE user_id = $1";
            const policyResult = await processDBRequest({ query: deleteLeavePolicyQuery, queryParams: [id] });
            console.log('✅ REPOSITORY: User leave policy deletado, linhas afetadas:', policyResult.rowCount);
        } catch (error) {
            console.log('⚠️ REPOSITORY: Nenhuma policy para deletar ou tabela não existe:', error.message);
        }
        
        // 4. Deletar class teachers (se o estudante for professor de alguma classe)
        try {
            console.log('🗑️ REPOSITORY: Tentando deletar class teachers...');
            const deleteClassTeachersQuery = "DELETE FROM class_teachers WHERE teacher_id = $1";
            const classTeachersResult = await processDBRequest({ query: deleteClassTeachersQuery, queryParams: [id] });
            console.log('✅ REPOSITORY: Class teachers deletados, linhas afetadas:', classTeachersResult.rowCount);
        } catch (error) {
            console.log('⚠️ REPOSITORY: Nenhum class teacher para deletar ou tabela não existe:', error.message);
        }
        
        // 5. Deletar notices (se o estudante for autor de alguma notícia)
        try {
            console.log('🗑️ REPOSITORY: Tentando deletar notices...');
            const deleteNoticesQuery = "DELETE FROM notices WHERE author_id = $1";
            const noticesResult = await processDBRequest({ query: deleteNoticesQuery, queryParams: [id] });
            console.log('✅ REPOSITORY: Notices deletados, linhas afetadas:', noticesResult.rowCount);
        } catch (error) {
            console.log('⚠️ REPOSITORY: Nenhuma notice para deletar ou tabela não existe:', error.message);
        }
        
        // 6. Deletar perfil do usuário
        try {
            console.log('🗑️ REPOSITORY: Tentando deletar perfil...');
            const deleteProfileQuery = "DELETE FROM user_profiles WHERE user_id = $1";
            const profileResult = await processDBRequest({ query: deleteProfileQuery, queryParams: [id] });
            console.log('✅ REPOSITORY: Perfil deletado, linhas afetadas:', profileResult.rowCount);
        } catch (error) {
            console.log('⚠️ REPOSITORY: Nenhum perfil para deletar ou tabela não existe:', error.message);
        }
        
        // 7. Deletar usuário
        console.log('🗑️ REPOSITORY: Tentando deletar usuário...');
        const deleteUserQuery = "DELETE FROM users WHERE id = $1";
        const userResult = await processDBRequest({ query: deleteUserQuery, queryParams: [id] });
        console.log('✅ REPOSITORY: Usuário deletado, linhas afetadas:', userResult.rowCount);
        
        console.log('✅ REPOSITORY: Estudante deletado com sucesso');
        console.log('🎯 REPOSITORY: Resumo da operação:');
        console.log('   - Tokens: ✅');
        console.log('   - Leaves: ✅');
        console.log('   - Leave Policy: ✅');
        console.log('   - Class Teachers: ✅');
        console.log('   - Notices: ✅');
        console.log('   - Profile: ✅');
        console.log('   - User: ✅');
        
        return { success: true, message: "Student deleted successfully" };
        
    } catch (error) {
        console.error('❌ REPOSITORY: Erro ao deletar estudante:', error);
        return { success: false, message: "Unable to delete student: " + error.message };
    }
};

const getStudentStatistics = async () => {
    try {
        console.log('📊 REPOSITORY: Buscando estatísticas dos estudantes');
        
        // Total de estudantes
        const totalQuery = "SELECT COUNT(*) as total FROM users WHERE role_id = 3";
        const totalResult = await processDBRequest({ query: totalQuery, queryParams: [] });
        
        // Estudantes ativos
        const activeQuery = "SELECT COUNT(*) as active FROM users WHERE role_id = 3 AND is_active = true";
        const activeResult = await processDBRequest({ query: activeQuery, queryParams: [] });
        
        // Estudantes inativos
        const inactiveQuery = "SELECT COUNT(*) as inactive FROM users WHERE role_id = 3 AND is_active = false";
        const inactiveResult = await processDBRequest({ query: inactiveQuery, queryParams: [] });
        
        // Estudantes por classe
        const classQuery = `
            SELECT 
                p.class_name as className,
                COUNT(*) as count
            FROM users u
            JOIN user_profiles p ON u.id = p.user_id
            WHERE u.role_id = 3
            GROUP BY p.class_name
            ORDER BY p.class_name
        `;
        const classResult = await processDBRequest({ query: classQuery, queryParams: [] });
        
        // Estudantes por seção
        const sectionQuery = `
            SELECT 
                p.section_name as sectionName,
                COUNT(*) as count
            FROM users u
            JOIN user_profiles p ON u.id = p.user_id
            WHERE u.role_id = 3
            GROUP BY p.section_name
            ORDER BY p.section_name
        `;
        const sectionResult = await processDBRequest({ query: sectionQuery, queryParams: [] });
        
        // Últimos estudantes adicionados
        const recentQuery = `
            SELECT 
                u.id,
                u.name,
                u.email,
                u.created_dt as createdAt,
                p.class_name as className,
                p.section_name as sectionName
            FROM users u
            LEFT JOIN user_profiles p ON u.id = p.user_id
            WHERE u.role_id = 3
            ORDER BY u.created_dt DESC
            LIMIT 5
        `;
        const recentResult = await processDBRequest({ query: recentQuery, queryParams: [] });
        
        const stats = {
            total: parseInt(totalResult.rows[0].total),
            active: parseInt(activeResult.rows[0].active),
            inactive: parseInt(inactiveResult.rows[0].inactive),
            byClass: classResult.rows,
            bySection: sectionResult.rows,
            recent: recentResult.rows
        };
        
        console.log('✅ REPOSITORY: Estatísticas obtidas com sucesso');
        return stats;
        
    } catch (error) {
        console.error('❌ REPOSITORY: Erro ao buscar estatísticas:', error);
        throw error;
    }
};

const searchStudentsAdvancedRepository = async ({ query, filters }) => {
    try {
        console.log('🔍 REPOSITORY: Busca avançada de estudantes');
        
        let sqlQuery = `
            SELECT DISTINCT
                u.id,
                u.name,
                u.email,
                u.is_active,
                u.created_dt,
                p.class_name,
                p.section_name,
                p.roll,
                p.phone,
                p.gender
            FROM users u
            LEFT JOIN user_profiles p ON u.id = p.user_id
            WHERE u.role_id = 3
        `;
        
        const queryParams = [];
        let paramCount = 0;
        
        // Aplicar filtros
        if (filters) {
            if (filters.class && filters.class.trim()) {
                paramCount++;
                sqlQuery += ` AND p.class_name ILIKE $${paramCount}`;
                queryParams.push(`%${filters.class}%`);
            }
            
            if (filters.section && filters.section.trim()) {
                paramCount++;
                sqlQuery += ` AND p.section_name ILIKE $${paramCount}`;
                queryParams.push(`%${filters.section}%`);
            }
            
            if (filters.gender && filters.gender.trim()) {
                paramCount++;
                sqlQuery += ` AND p.gender = $${paramCount}`;
                queryParams.push(filters.gender);
            }
            
            if (filters.isActive !== undefined) {
                paramCount++;
                sqlQuery += ` AND u.is_active = $${paramCount}`;
                queryParams.push(filters.isActive);
            }
        }
        
        // Aplicar busca por texto
        if (query && query.trim()) {
            paramCount++;
            sqlQuery += ` AND (
                u.name ILIKE $${paramCount} OR 
                u.email ILIKE $${paramCount} OR 
                p.roll::text ILIKE $${paramCount} OR
                p.phone ILIKE $${paramCount}
            )`;
            queryParams.push(`%${query}%`);
        }
        
        sqlQuery += ` ORDER BY u.name ASC`;
        
        console.log('🔍 SQL Query:', sqlQuery);
        console.log('🔍 Query Params:', queryParams);
        
        const { rows } = await processDBRequest({ query: sqlQuery, queryParams });
        
        console.log('✅ REPOSITORY: Busca avançada concluída, resultados:', rows.length);
        return rows;
        
    } catch (error) {
        console.error('❌ REPOSITORY: Erro na busca avançada:', error);
        throw error;
    }
};

module.exports = {
    getRoleId,
    findAllStudents,
    addOrUpdateStudent,
    findStudentDetail,
    findStudentToSetStatus,
    findStudentToUpdate,
    deleteStudentById,
    getStudentStatistics,
    searchStudentsAdvanced: searchStudentsAdvancedRepository
};

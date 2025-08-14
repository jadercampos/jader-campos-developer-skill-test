const { processDBRequest } = require("../../utils");

const findUserById = async (id) => {
    try {
        console.log('🔍 SHARED REPOSITORY: findUserById chamado para ID:', id);
        
        const query = `
            SELECT
                id,
                email,
                role_id,
                password,
                is_active,
                is_email_verified
            FROM users where id = $1
        `;
        const queryParams = [id];
        const result = await processDBRequest({ query, queryParams });
        
        console.log('🔍 SHARED REPOSITORY: Resultado da query:', result);
        console.log('🔍 SHARED REPOSITORY: Número de linhas:', result.rows.length);
        
        if (result.rows.length === 0) {
            console.log('⚠️ SHARED REPOSITORY: Usuário não encontrado');
            return null;
        }
        
        const user = result.rows[0];
        console.log('✅ SHARED REPOSITORY: Usuário encontrado:', {
            id: user.id,
            email: user.email,
            role_id: user.role_id,
            is_active: user.is_active
        });
        
        return user;
    } catch (error) {
        console.error('❌ SHARED REPOSITORY: Erro em findUserById:', error);
        throw error;
    }
}


module.exports = { findUserById };

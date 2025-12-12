// ============================================
// SERVICIOS DE SUPABASE
// ============================================

const SupabaseService = {
    // Obtener todos los usuarios
    async getUsers() {
        try {
            const { data, error } = await window.supabaseClient
                .from('users')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data || [];
        } catch (error) {
            console.error('Error al obtener usuarios:', error);
            window.appState.addNotification('Error al cargar usuarios', 'error');
            return [];
        }
    },

    // Obtener proyectos según rol
    async getProjects() {
        try {
            const { currentUser } = window.appState;
            console.log('Obteniendo proyectos para usuario:', currentUser);
            
            let query = window.supabaseClient
                .from('projects')
                .select(`
                    *,
                    users!projects_docente_id_fkey (
                        name,
                        email
                    )
                `);

            if (currentUser.role === 'docente') {
                query = query.eq('docente_id', currentUser.id);
            }

            query = query.order('created_at', { ascending: false });

            const { data, error } = await query;

            if (error) {
                console.error('Error al obtener proyectos:', error);
                throw error;
            }
            
            console.log('Proyectos obtenidos:', data);
            return data || [];
        } catch (error) {
            console.error('Error en getProjects:', error);
            window.appState.addNotification('Error al cargar proyectos: ' + error.message, 'error');
            return [];
        }
    },

    // Crear proyecto
    async createProject(projectData) {
        try {
            console.log('Intentando crear proyecto con datos:', projectData);
            console.log('Usuario actual:', window.appState.currentUser);
            
            const { data, error } = await window.supabaseClient
                .from('projects')
                .insert([{
                    docente_id: window.appState.currentUser.id,
                    title: projectData.title,
                    description: projectData.description,
                    type: projectData.type,
                    linea_investigacion: projectData.linea_investigacion,
                    lugar_ejecucion: projectData.lugar_ejecucion,
                    beneficiarios: projectData.beneficiarios,
                    costos: parseFloat(projectData.costos),
                    fecha_inicio: projectData.fecha_inicio,
                    fecha_fin: projectData.fecha_fin,
                    integrantes: projectData.integrantes,
                    status: 'pendiente',
                    created_at: new Date().toISOString()
                }])
                .select()
                .single();

            if (error) {
                console.error('Error de Supabase:', error);
                throw error;
            }
            
            console.log('Proyecto creado exitosamente:', data);
            return data;
        } catch (error) {
            console.error('Error al crear proyecto:', error);
            window.appState.addNotification('Error: ' + error.message, 'error');
            return null;
        }
    },

    // Actualizar proyecto
    async updateProject(projectId, updates) {
        try {
            const { data, error } = await window.supabaseClient
                .from('projects')
                .update(updates)
                .eq('id', projectId)
                .select()
                .single();

            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Error al actualizar proyecto:', error);
            return null;
        }
    },

    // Subir archivo
    async uploadFile(file, projectId, type) {
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${projectId}/${type}_${Date.now()}.${fileExt}`;

            const { data, error } = await window.supabaseClient.storage
                .from('project-files')
                .upload(fileName, file);

            if (error) throw error;

            // Obtener URL pública
            const { data: urlData } = window.supabaseClient.storage
                .from('project-files')
                .getPublicUrl(fileName);

            return urlData.publicUrl;
        } catch (error) {
            console.error('Error al subir archivo:', error);
            return null;
        }
    },

    // Eliminar usuario
    async deleteUser(userId) {
        try {
            const { error } = await window.supabaseClient
                .from('users')
                .delete()
                .eq('id', userId);

            if (error) throw error;
            return true;
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            return false;
        }
    }
};

window.SupabaseService = SupabaseService;
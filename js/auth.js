// ============================================
// SERVICIOS DE AUTENTICACIÓN
// ============================================

const Auth = {
    // Login con Supabase
    async login(email, password) {
        try {
            window.appState.setLoading(true);
            
            const { data, error } = await window.supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) throw error;

            // Obtener datos adicionales del usuario
            const { data: userData, error: userError } = await window.supabaseClient
                .from('users')
                .select('*')
                .eq('email', email)
                .single();

            if (userError) throw userError;
            
            window.appState.setLoading(false);
            return userData;
        } catch (error) {
            console.error('Error en login:', error);
            window.appState.setLoading(false);
            return null;
        }
    },

    // Registrar nuevo usuario (Edge Function)
    async register(userData) {
        try {
            console.log('Creando usuario con Edge Function:', userData);
            
            const functionUrl = `${window.AppConfig.SUPABASE_URL}/functions/v1/create-user`;
            
            const response = await fetch(functionUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${window.AppConfig.SUPABASE_ANON_KEY}`,
                    'apikey': window.AppConfig.SUPABASE_ANON_KEY
                },
                body: JSON.stringify({
                    email: userData.email,
                    password: userData.password,
                    name: userData.name,
                    role: userData.role
                })
            });

            console.log('Respuesta HTTP:', response.status);
            
            const result = await response.json();
            console.log('Resultado:', result);

            if (!response.ok) {
                throw new Error(result.error || result.details || 'Error al crear usuario');
            }

            console.log('Usuario creado exitosamente:', result);
            return result.user;

        } catch (error) {
            console.error('Error completo al crear usuario:', error);
            throw error;
        }
    },

    // Logout
    async logout() {
        try {
            await window.supabaseClient.auth.signOut();
            window.appState.currentUser = null;
            window.appState.view = 'login';
            window.appState.addNotification('Sesión cerrada correctamente', 'success');
            window.renderApp();
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    },

    // Verificar sesión activa
    async checkSession() {
        try {
            const { data: { session } } = await window.supabaseClient.auth.getSession();
            
            if (session) {
                const { data: userData } = await window.supabaseClient
                    .from('users')
                    .select('*')
                    .eq('email', session.user.email)
                    .single();

                if (userData) {
                    window.appState.setCurrentUser(userData);
                    return userData;
                }
            }
            return null;
        } catch (error) {
            console.error('Error al verificar sesión:', error);
            return null;
        }
    }
};

window.Auth = Auth;
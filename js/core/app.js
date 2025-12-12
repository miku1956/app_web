// ============================================
// APLICACIÓN PRINCIPAL
// ============================================

const App = {
    // Inicializar aplicación
    async init() {
        console.log('Inicializando aplicación...');
        
        // Verificar sesión activa
        const user = await Auth.checkSession();
        if (user) {
            console.log('Usuario autenticado:', user);
            
            // Cargar datos según rol
            if (user.role === 'admin') {
                window.appState.users = await SupabaseService.getUsers();
                window.appState.view = 'admin-users';
            } else if (user.role === 'docente') {
                window.appState.view = 'docente-dashboard';
            } else if (user.role === 'jefe_investigacion') {
                window.appState.view = 'jefe-dashboard';
            } else if (user.role === 'direccion') {
                window.appState.view = 'direccion-dashboard';
            }

            window.appState.projects = await SupabaseService.getProjects();
        } else {
            window.appState.view = 'login';
        }
        
        this.render();
        
        // Configurar event listeners globales
        this.setupGlobalListeners();
    },

    // Renderizar aplicación
    render() {
        const app = document.getElementById('app');
        if (!app) return;
        
        let content = '';

        // Renderizar vista según estado
        switch (window.appState.view) {
            case 'login':
                content = Views.renderLogin();
                break;
                
            case 'admin-users':
            case 'admin-projects':
            case 'admin-settings':
                content = Views.renderAdminDashboard();
                break;
                
            case 'docente-dashboard':
                content = Views.renderDocenteDashboard();
                break;
                
            case 'jefe-dashboard':
                content = Views.renderJefeDashboard();
                break;
                
            case 'direccion-dashboard':
                content = Views.renderDireccionDashboard();
                break;
        }

        // Agregar notificaciones
        content += this.renderNotifications();
        
        // Agregar modal si está activo
        if (window.appState.showModal && window.appState.modalContent) {
            content += window.appState.modalContent;
        }

        app.innerHTML = content;
        
        // Configurar event listeners específicos de la vista
        this.setupViewListeners();
    },

    // Renderizar notificaciones
    renderNotifications() {
        if (window.appState.notifications.length === 0) return '';

        return `
            <div class="fixed top-4 right-4 z-50 space-y-2">
                ${window.appState.notifications.map(n => `
                    <div class="bg-white border-l-4 ${
                        n.type === 'success' ? 'border-green-500' : 
                        n.type === 'error' ? 'border-red-500' : 
                        'border-blue-500'
                    } rounded-lg shadow-lg p-4 flex items-center gap-3 animate-slide-in">
                        <i class="fas ${
                            n.type === 'success' ? 'fa-check-circle text-green-500' : 
                            n.type === 'error' ? 'fa-exclamation-circle text-red-500' : 
                            'fa-info-circle text-blue-500'
                        } text-xl"></i>
                        <p class="text-gray-800">${n.message}</p>
                    </div>
                `).join('')}
            </div>
        `;
    },

    // Configurar listeners globales
    setupGlobalListeners() {
        // Manejador para el formulario de login
        document.addEventListener('submit', async (e) => {
            if (e.target.id === 'loginForm') {
                e.preventDefault();
                
                const email = document.getElementById('loginEmail')?.value;
                const password = document.getElementById('loginPassword')?.value;
                
                if (!email || !password) {
                    window.appState.addNotification('Complete todos los campos', 'error');
                    return;
                }
                
                const user = await Auth.login(email, password);
                
                if (user) {
                    window.appState.setCurrentUser(user);
                    window.appState.addNotification(`Bienvenido ${user.name}`, 'success');
                    
                    // Cargar datos según rol
                    if (user.role === 'admin') {
                        window.appState.users = await SupabaseService.getUsers();
                        window.appState.view = 'admin-users';
                    } else {
                        window.appState.view = `${user.role}-dashboard`;
                    }

                    window.appState.projects = await SupabaseService.getProjects();
                    this.render();
                } else {
                    window.appState.addNotification('Credenciales incorrectas', 'error');
                }
            }
        });
    },

    // Configurar listeners específicos de vista
    setupViewListeners() {
        // Aquí se configuran listeners específicos para cada vista
        // Por ejemplo, para la vista de docente, configurar botones de proyectos, etc.
    },

    // Cambiar vista
    changeView(view) {
        window.appState.setView(view);
    },

    // Filtrar proyectos por aprobación
    filterProjectsByApproval(filter) {
        window.appState.projectApprovalFilter = filter;
        this.render();
    },

    // Mostrar notificación
    showNotification(message, type = 'info') {
        window.appState.addNotification(message, type);
    }
};

// Exportar para uso global
window.App = App;
window.renderApp = () => App.render();

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
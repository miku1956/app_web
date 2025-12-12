// ============================================
// GESTIÓN DE ESTADO GLOBAL
// ============================================

class AppState {
    constructor() {
        this.currentUser = null;
        this.view = 'login';
        this.projects = [];
        this.users = [];
        this.selectedProject = null;
        this.notifications = [];
        this.showModal = false;
        this.modalContent = null;
        this.projectApprovalFilter = 'pendiente';
        this.isLoading = false;
    }

    // Métodos para actualizar estado
    setView(view) {
        this.view = view;
        this.triggerRender();
    }

    setCurrentUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    addNotification(message, type = 'info') {
        const id = Date.now();
        this.notifications.push({ id, message, type });
        
        // Auto-remover notificación después de 3 segundos
        setTimeout(() => {
            this.notifications = this.notifications.filter(n => n.id !== id);
            this.triggerRender();
        }, 3000);
        
        this.triggerRender();
    }

    setModal(content, show = true) {
        this.modalContent = content;
        this.showModal = show;
        this.triggerRender();
    }

    closeModal() {
        this.showModal = false;
        this.modalContent = null;
        this.triggerRender();
    }

    setProjects(projects) {
        this.projects = projects;
        this.triggerRender();
    }

    setUsers(users) {
        this.users = users;
        this.triggerRender();
    }

    setLoading(loading) {
        this.isLoading = loading;
        const loader = document.getElementById('loading');
        if (loader) {
            loader.style.display = loading ? 'flex' : 'none';
        }
    }

    // Disparador para actualizar la vista
    triggerRender() {
        if (window.renderApp) {
            window.renderApp();
        }
    }
}

// Inicializar estado global
window.appState = new AppState();
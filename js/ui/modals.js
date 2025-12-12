// ============================================
// GESTIÓN DE MODALES
// ============================================

const Modals = {
    // Abrir modal genérico
    open(content) {
        window.appState.setModal(content);
    },

    // Cerrar modal
    close(event) {
        if (!event || event.target === event.currentTarget) {
            window.appState.closeModal();
        }
    },

    // Modal de creación de usuario
    openCreateUserModal() {
        const modalContent = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onclick="Modals.close(event)">
                <div class="bg-white rounded-lg p-6 w-full max-w-md" onclick="event.stopPropagation()">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-bold text-gray-800">
                            <i class="fas fa-user-plus text-blue-600 mr-2"></i>
                            Crear Nuevo Usuario
                        </h3>
                        <button onclick="Modals.close()" class="text-gray-500 hover:text-gray-700">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <form id="createUserForm" class="space-y-4">
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                                <input type="text" id="userFirstName" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ej: Juan" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Apellidos</label>
                                <input type="text" id="userLastName" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ej: Pérez López" required>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Nombre para mostrar</label>
                            <input type="text" id="userDisplayName" class="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-700" readonly>
                            <p class="text-xs text-gray-500 mt-1">Se genera automáticamente</p>
                        </div>
                        
                        <!-- Resto del formulario... -->
                        
                        <div class="flex gap-3 pt-4">
                            <button type="button" onclick="Modals.close()" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                Cancelar
                            </button>
                            <button type="submit" class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                Crear Usuario
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        this.open(modalContent);
        this.setupCreateUserForm();
    },

    // Configurar formulario de creación de usuario
    setupCreateUserForm() {
        setTimeout(() => {
            const form = document.getElementById('createUserForm');
            if (!form) return;

            // Configurar lógica del formulario aquí...
            
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                // Lógica para crear usuario...
                window.appState.addNotification('Usuario creado exitosamente', 'success');
                this.close();
            });
        }, 100);
    },

    // Modal de confirmación para eliminar usuario
    confirmDeleteUser(userId) {
        const modalContent = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onclick="Modals.close(event)">
                <div class="bg-white rounded-lg p-6 w-full max-w-md" onclick="event.stopPropagation()">
                    <div class="text-center">
                        <i class="fas fa-exclamation-triangle text-yellow-500 text-4xl mb-4"></i>
                        <h3 class="text-xl font-bold text-gray-800 mb-2">¿Eliminar usuario?</h3>
                        <p class="text-gray-600 mb-6">Esta acción no se puede deshacer.</p>
                        
                        <div class="flex gap-3">
                            <button 
                                onclick="Modals.close()" 
                                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Cancelar
                            </button>
                            <button 
                                onclick="Modals.executeDeleteUser('${userId}')" 
                                class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.open(modalContent);
    },

    // Ejecutar eliminación de usuario
    async executeDeleteUser(userId) {
        try {
            // Lógica para eliminar usuario...
            window.appState.addNotification('Usuario eliminado exitosamente', 'success');
            this.close();
        } catch (error) {
            window.appState.addNotification('Error al eliminar usuario', 'error');
        }
    },

    // Modal para ver detalle de proyecto
    async viewProjectDetail(projectId) {
        const project = window.appState.projects.find(p => p.id === projectId);
        if (!project) return;

        const modalContent = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4" onclick="Modals.close(event)">
                <div class="bg-white rounded-lg w-full max-w-4xl" onclick="event.stopPropagation()">
                    <div class="bg-blue-600 text-white p-6 rounded-t-lg">
                        <div class="flex justify-between items-start">
                            <div>
                                <h3 class="text-2xl font-bold mb-2">${project.title}</h3>
                                <p class="text-blue-100">
                                    <i class="fas fa-user mr-2"></i>${project.users?.name || 'Sin asignar'}
                                </p>
                            </div>
                            <button onclick="Modals.close()" class="text-white hover:text-gray-200">
                                <i class="fas fa-times text-2xl"></i>
                            </button>
                        </div>
                    </div>

                    <div class="p-6 max-h-[70vh] overflow-y-auto">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            ${this.renderProjectInfo(project)}
                        </div>
                    </div>

                    <div class="bg-gray-50 p-4 rounded-b-lg flex justify-end gap-3">
                        <button onclick="Modals.close()" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        this.open(modalContent);
    },

    // Renderizar información del proyecto
    renderProjectInfo(project) {
        return `
            <div>
                <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                    <i class="fas fa-info-circle text-blue-600 mr-2"></i>Información General
                </h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Descripción:</strong> ${project.description || 'N/A'}</p>
                    <p><strong>Tipo:</strong> ${this.getProjectTypeText(project.type)}</p>
                    <p><strong>Estado:</strong> ${this.renderStatusBadge(project.status)}</p>
                </div>
            </div>

            <div>
                <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                    <i class="fas fa-users text-blue-600 mr-2"></i>Integrantes del Equipo
                </h4>
                <div class="bg-gray-50 rounded-lg p-3 space-y-2 text-sm max-h-48 overflow-y-auto">
                    ${this.renderProjectMembers(project)}
                </div>
            </div>

            <div>
                <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                    <i class="fas fa-map-marker-alt text-blue-600 mr-2"></i>Ubicación y Ejecución
                </h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Línea de Investigación:</strong> ${project.linea_investigacion || 'N/A'}</p>
                    <p><strong>Lugar de Ejecución:</strong> ${project.lugar_ejecucion || 'N/A'}</p>
                    <p><strong>Beneficiarios:</strong> ${project.beneficiarios || 'N/A'}</p>
                </div>
            </div>

            <div>
                <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                    <i class="fas fa-calendar-alt text-blue-600 mr-2"></i>Cronología
                </h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Fecha de Inicio:</strong> ${Utils.formatDate(project.fecha_inicio)}</p>
                    <p><strong>Fecha de Fin:</strong> ${Utils.formatDate(project.fecha_fin)}</p>
                    <p><strong>Creado:</strong> ${Utils.formatDate(project.created_at)}</p>
                </div>
            </div>

            <div>
                <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                    <i class="fas fa-dollar-sign text-blue-600 mr-2"></i>Presupuesto
                </h4>
                <div class="space-y-2 text-sm">
                    <p><strong>Costos Estimados:</strong> S/ ${project.costos ? parseFloat(project.costos).toFixed(2) : '0.00'}</p>
                </div>
            </div>

            ${project.observaciones ? `
                <div class="md:col-span-2">
                    <h4 class="font-bold text-gray-800 mb-2 flex items-center">
                        <i class="fas fa-comment-alt text-yellow-600 mr-2"></i>Observaciones
                    </h4>
                    <div class="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
                        ${project.observaciones}
                    </div>
                </div>
            ` : ''}
        `;
    },

    // Renderizar miembros del proyecto
    renderProjectMembers(project) {
        try {
            if (!project.integrantes) {
                return '<p class="text-gray-500 italic text-center py-2"><i class="fas fa-user-slash mr-2"></i>Sin integrantes registrados</p>';
            }
            
            let integrantes = [];
            if (typeof project.integrantes === 'string') {
                integrantes = JSON.parse(project.integrantes);
            } else if (Array.isArray(project.integrantes)) {
                integrantes = project.integrantes;
            }
            
            if (!Array.isArray(integrantes) || integrantes.length === 0) {
                return '<p class="text-gray-500 italic text-center py-2"><i class="fas fa-user-slash mr-2"></i>Sin integrantes registrados</p>';
            }
            
            return integrantes.map((integrante, index) => {
                if (!integrante || integrante.trim() === '') return '';
                return `
                    <div class="flex items-center bg-white rounded p-2 shadow-sm">
                        <div class="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-xs mr-2">
                            ${index + 1}
                        </div>
                        <span class="flex-1">${integrante}</span>
                        <i class="fas fa-user-check text-green-500"></i>
                    </div>
                `;
            }).filter(html => html !== '').join('');
        } catch (e) {
            return '<p class="text-red-500 italic text-center py-2"><i class="fas fa-exclamation-triangle mr-2"></i>Error al cargar integrantes</p>';
        }
    },

    // Badge de estado
    renderStatusBadge(status) {
        const statusConfig = {
            aprobado: { color: 'green', text: 'Aprobado' },
            rechazado: { color: 'red', text: 'Rechazado' },
            observado: { color: 'yellow', text: 'Observado' },
            pendiente: { color: 'gray', text: 'Pendiente' }
        };
        
        const config = statusConfig[status] || { color: 'gray', text: 'Pendiente' };
        
        return `
            <span class="px-2 py-1 rounded-full text-xs font-semibold
                bg-${config.color}-100 text-${config.color}-800">
                ${config.text}
            </span>
        `;
    }
};

window.Modals = Modals;
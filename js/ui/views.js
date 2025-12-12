// ============================================
// VISTAS DE LA APLICACIÓN
// ============================================

const Views = {
    // Vista de Login
    renderLogin() {
        return `
            <div class="min-h-screen gradient-dark flex items-center justify-center p-4 relative overflow-hidden">
                <div class="absolute inset-0 opacity-10">
                    <div class="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
                    <div class="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
                </div>

                <div class="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <!-- Panel izquierdo -->
                    <div class="hidden lg:flex flex-col justify-center text-white animate-fade-in">
                        <div class="mb-8 text-center">
                            <div class="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-lg rounded-2xl mb-6 shadow-professional-lg">
                                <i class="fas fa-graduation-cap text-white text-4xl"></i>
                            </div>
                            <h1 class="text-4xl font-bold mb-3">Sistema de Investigación</h1>
                            <p class="text-xl text-blue-200">IESTP Huancayo</p>
                        </div>

                        <div class="space-y-4 mt-8">
                            ${this.renderFeatureCard('shield-alt', 'blue', 'Gestión Segura', 'Plataforma confiable para proyectos de investigación')}
                            ${this.renderFeatureCard('chart-line', 'cyan', 'Seguimiento en Tiempo Real', 'Monitorea el avance de tus proyectos')}
                            ${this.renderFeatureCard('users', 'indigo', 'Colaboración Efectiva', 'Trabajo en equipo facilitado')}
                        </div>
                    </div>

                    <!-- Panel derecho -->
                    <div class="flex items-center justify-center">
                        <div class="bg-white rounded-2xl shadow-professional-lg p-8 w-full max-w-md animate-fade-in">
                            <div class="lg:hidden text-center mb-6">
                                <div class="inline-flex items-center justify-center w-20 h-20 gradient-primary rounded-2xl mb-4 shadow-professional">
                                    <i class="fas fa-graduation-cap text-white text-3xl"></i>
                                </div>
                                <h2 class="text-2xl font-bold text-gray-800">Sistema de Investigación</h2>
                                <p class="text-gray-600 mt-1">IESTP Huancayo</p>
                            </div>

                            <div class="mb-8">
                                <h3 class="text-2xl font-bold text-gray-800 mb-2">¡Bienvenido!</h3>
                                <p class="text-gray-600">Ingresa tus credenciales para continuar</p>
                            </div>
                            
                            <form id="loginForm" class="space-y-5">
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">
                                        <i class="fas fa-envelope text-blue-600 mr-2"></i>
                                        Correo Electrónico
                                    </label>
                                    <input
                                        type="email"
                                        id="loginEmail"
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                        placeholder="usuario@iestphuancayo.edu.pe"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">
                                        <i class="fas fa-lock text-blue-600 mr-2"></i>
                                        Contraseña
                                    </label>
                                    <input
                                        type="password"
                                        id="loginPassword"
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                                
                                <button
                                    type="submit"
                                    class="w-full gradient-primary text-white py-3 rounded-xl font-semibold hover:shadow-professional-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <i class="fas fa-sign-in-alt mr-2"></i>
                                    Iniciar Sesión
                                </button>
                            </form>

                            <div class="mt-6 text-center">
                                <p class="text-xs text-gray-500">
                                    <i class="fas fa-info-circle mr-1"></i>
                                    ¿Problemas para acceder? Contacta al administrador
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Tarjeta de característica reutilizable
    renderFeatureCard(icon, color, title, description) {
        const colorClasses = {
            blue: 'bg-blue-500',
            cyan: 'bg-cyan-500',
            indigo: 'bg-indigo-500',
            green: 'bg-green-500',
            purple: 'bg-purple-500'
        };

        return `
            <div class="flex items-start gap-4 glass p-4 rounded-xl">
                <div class="flex items-center justify-center w-12 h-12 rounded-lg ${colorClasses[color] || 'bg-blue-500'} flex-shrink-0">
                    <i class="fas fa-${icon} text-white text-xl"></i>
                </div>
                <div>
                    <h3 class="font-semibold text-lg mb-1">${title}</h3>
                    <p class="text-sm text-blue-200">${description}</p>
                </div>
            </div>
        `;
    },

    // Navbar
    renderNavbar() {
        const { currentUser } = window.appState;
        if (!currentUser) return '';
        
        const roleNames = {
            admin: 'Administrador',
            docente: 'Docente Investigador',
            jefe_investigacion: 'Jefe de Investigación',
            direccion: 'Dirección General'
        };
        
        return `
            <nav class="bg-white border-b-2 border-gray-100 shadow-professional">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between items-center h-20">
                        <div class="flex items-center gap-4">
                            <div class="flex items-center justify-center w-12 h-12 gradient-primary rounded-xl shadow-professional">
                                <i class="fas fa-graduation-cap text-white text-2xl"></i>
                            </div>
                            
                            <div class="hidden sm:block">
                                <h1 class="text-xl font-bold text-gray-800">
                                    ${roleNames[currentUser.role] || 'Panel de Usuario'}
                                </h1>
                                <p class="text-sm text-gray-600">IESTP Huancayo</p>
                            </div>
                        </div>

                        <div class="flex items-center gap-4">
                            <div class="hidden md:block text-right mr-3">
                                <p class="text-sm font-semibold text-gray-800">${currentUser.name}</p>
                                <p class="text-xs text-gray-500">${roleNames[currentUser.role] || 'Usuario'}</p>
                            </div>

                            <div class="flex items-center justify-center w-12 h-12 rounded-xl gradient-primary text-white font-bold shadow-professional">
                                ${currentUser.name.charAt(0).toUpperCase()}
                            </div>

                            <button
                                onclick="Auth.logout()"
                                class="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-all shadow-professional hover:shadow-professional-lg"
                            >
                                <i class="fas fa-sign-out-alt"></i>
                                <span class="hidden sm:inline">Cerrar Sesión</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        `;
    },

    // Dashboard del Admin
    renderAdminDashboard() {
        const stats = this.calculateStats();
        
        return `
            <div class="min-h-screen bg-gray-50">
                ${this.renderNavbar()}
                
                <div class="max-w-7xl mx-auto p-6">
                    <!-- Estadísticas -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        ${this.renderStatCard('users', 'blue', 'Usuarios Registrados', stats.totalUsers)}
                        ${this.renderStatCard('project-diagram', 'green', 'Proyectos Totales', stats.totalProjects)}
                        ${this.renderStatCard('clock', 'yellow', 'En Revisión', stats.pendingProjects)}
                        ${this.renderStatCard('check-circle', 'purple', 'Proyectos Aprobados', stats.approvedProjects)}
                    </div>

                    <!-- Tabs -->
                    <div class="bg-white rounded-2xl shadow-professional mb-6">
                        <div class="border-b-2 border-gray-100">
                            <nav class="flex -mb-px">
                                ${this.renderTab('admin-users', 'users', 'Gestión de Usuarios')}
                                ${this.renderTab('admin-projects', 'folder', 'Gestión de Proyectos')}
                                ${this.renderTab('admin-settings', 'cog', 'Configuración')}
                            </nav>
                        </div>
                    </div>

                    <!-- Contenido -->
                    <div id="adminContent">
                        ${window.appState.view === 'admin-users' ? this.renderUserManagement() : ''}
                        ${window.appState.view === 'admin-projects' ? this.renderProjectManagement() : ''}
                        ${window.appState.view === 'admin-settings' ? this.renderSettings() : ''}
                    </div>
                </div>
            </div>
        `;
    },

    // Tarjeta de estadística
    renderStatCard(icon, color, title, value) {
        const colorClasses = {
            blue: { bg: 'from-blue-500 to-blue-600', text: 'text-blue-600', bgLight: 'bg-blue-50' },
            green: { bg: 'from-green-500 to-emerald-600', text: 'text-green-600', bgLight: 'bg-green-50' },
            yellow: { bg: 'from-yellow-500 to-orange-500', text: 'text-yellow-600', bgLight: 'bg-yellow-50' },
            purple: { bg: 'from-purple-500 to-indigo-600', text: 'text-purple-600', bgLight: 'bg-purple-50' }
        };
        
        const colors = colorClasses[color] || colorClasses.blue;
        
        return `
            <div class="bg-white rounded-2xl shadow-professional p-6 card-hover border-l-4 border-${color}-500">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${colors.bg}">
                        <i class="fas fa-${icon} text-white text-2xl"></i>
                    </div>
                    <span class="text-xs font-semibold ${colors.text} ${colors.bgLight} px-3 py-1 rounded-full">Total</span>
                </div>
                <h3 class="text-3xl font-bold text-gray-800 mb-1">${value}</h3>
                <p class="text-sm text-gray-600">${title}</p>
            </div>
        `;
    },

    // Pestaña
    renderTab(view, icon, title) {
        const isActive = window.appState.view === view;
        return `
            <button onclick="App.changeView('${view}')" class="px-6 py-4 text-sm font-semibold border-b-2 transition-all ${
                isActive 
                    ? 'border-blue-500 text-blue-600 bg-blue-50' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }">
                <i class="fas fa-${icon} mr-2"></i>${title}
            </button>
        `;
    },

    // Calcular estadísticas
    calculateStats() {
        const { projects, users } = window.appState;
        return {
            totalUsers: users.length,
            totalProjects: projects.length,
            pendingProjects: projects.filter(p => p.status === 'pendiente').length,
            approvedProjects: projects.filter(p => p.status === 'aprobado').length,
            rejectedProjects: projects.filter(p => p.status === 'rechazado').length,
            observedProjects: projects.filter(p => p.status === 'observado').length
        };
    },

    // Gestión de Usuarios
    renderUserManagement() {
        return `
            <div class="bg-white rounded-lg shadow-md p-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-users text-blue-600 mr-2"></i>
                        Gestión de Usuarios
                    </h2>
                    <button
                        onclick="Modals.openCreateUserModal()"
                        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                    >
                        <i class="fas fa-user-plus"></i>
                        Nuevo Usuario
                    </button>
                </div>

                <!-- Filtros -->
                ${this.renderUserFilters()}

                <!-- Tabla de usuarios -->
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha de Registro</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200" id="usersTableBody">
                            ${this.renderUserRows()}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    // Filtros de usuarios
    renderUserFilters() {
        return `
            <div class="mb-6 bg-gray-50 p-4 rounded-lg">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-search mr-1"></i>Buscar usuario
                        </label>
                        <input 
                            type="text" 
                            id="userSearchInput"
                            placeholder="Buscar por nombre o email..."
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            oninput="Filters.filterUsers()"
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            <i class="fas fa-filter mr-1"></i>Filtrar por rol
                        </label>
                        <select 
                            id="userRoleFilter"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            onchange="Filters.filterUsers()"
                        >
                            <option value="">Todos los roles</option>
                            <option value="admin">Administrador</option>
                            <option value="docente">Docente</option>
                            <option value="jefe_investigacion">Jefe de Investigación</option>
                            <option value="direccion">Dirección General</option>
                        </select>
                    </div>
                </div>
                <div class="mt-3 flex items-center justify-between text-sm text-gray-600">
                    <span id="userFilterCount">Mostrando ${window.appState.users.length} de ${window.appState.users.length} usuarios</span>
                    <button 
                        onclick="Filters.clearUserFilters()"
                        class="text-blue-600 hover:text-blue-800"
                    >
                        <i class="fas fa-times-circle mr-1"></i>Limpiar filtros
                    </button>
                </div>
            </div>
        `;
    },

    // Filas de usuarios
    renderUserRows() {
        return window.appState.users.map(user => `
            <tr class="user-row" data-name="${user.name.toLowerCase()}" data-email="${user.email.toLowerCase()}" data-role="${user.role}">
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                            ${user.name.charAt(0).toUpperCase()}
                        </div>
                        <div class="ml-4">
                            <div class="text-sm font-medium text-gray-900">${user.name}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${user.email}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    ${this.renderUserRoleBadge(user.role)}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${Utils.formatDate(user.created_at)}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    ${this.renderUserActions(user)}
                </td>
            </tr>
        `).join('');
    },

    // Badge de rol de usuario
    renderUserRoleBadge(role) {
        const roles = {
            admin: { color: 'purple', text: 'Administrador' },
            docente: { color: 'blue', text: 'Docente' },
            jefe_investigacion: { color: 'green', text: 'Jefe de Investigación' },
            direccion: { color: 'yellow', text: 'Dirección General' }
        };
        
        const roleInfo = roles[role] || { color: 'gray', text: 'Usuario' };
        
        return `
            <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                bg-${roleInfo.color}-100 text-${roleInfo.color}-800">
                ${roleInfo.text}
            </span>
        `;
    },

    // Acciones de usuario
    renderUserActions(user) {
        if (user.role === 'admin') {
            return '<span class="text-gray-400">Protegido</span>';
        }
        
        return `
            <button onclick="Modals.editUser('${user.id}')" class="text-blue-600 hover:text-blue-900 mr-3">
                <i class="fas fa-edit"></i>
            </button>
            <button onclick="Modals.confirmDeleteUser('${user.id}')" class="text-red-600 hover:text-red-900">
                <i class="fas fa-trash"></i>
            </button>
        `;
    },

    // Gestión de Proyectos (Admin)
    renderProjectManagement() {
        const { projects, projectApprovalFilter } = window.appState;
        
        const filteredProjects = projects.filter(project => {
            if (projectApprovalFilter === 'aprobado') {
                return project.cronograma_aprobado === true;
            } else {
                return !project.cronograma_aprobado || project.cronograma_aprobado === false;
            }
        });
        
        return `
            <div class="bg-white rounded-lg shadow-md p-6">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">
                    <i class="fas fa-folder-open text-blue-600 mr-2"></i>
                    Todos los Proyectos
                </h2>

                <!-- Filtros -->
                <div class="flex gap-2 mb-6 border-b">
                    <button 
                        onclick="App.filterProjectsByApproval('pendiente')"
                        class="px-4 py-2 font-semibold border-b-2 ${
                            projectApprovalFilter !== 'aprobado' 
                                ? 'border-blue-600 text-blue-600' 
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }"
                    >
                        <i class="fas fa-clock mr-1"></i>
                        Pendientes de Cronograma
                    </button>
                    <button 
                        onclick="App.filterProjectsByApproval('aprobado')"
                        class="px-4 py-2 font-semibold border-b-2 ${
                            projectApprovalFilter === 'aprobado' 
                                ? 'border-blue-600 text-blue-600' 
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }"
                    >
                        <i class="fas fa-check mr-1"></i>
                        Con Cronograma Aprobado
                    </button>
                </div>

                <!-- Lista de proyectos -->
                <div class="grid grid-cols-1 gap-6">
                    ${filteredProjects.length === 0 
                        ? this.renderEmptyState('projects', 'No hay proyectos registrados') 
                        : filteredProjects.map(project => this.renderProjectCard(project)).join('')
                    }
                </div>
            </div>
        `;
    },

    // Tarjeta de proyecto
    renderProjectCard(project) {
        const hasCronograma = project.cronograma_aprobado === true;
        
        return `
            <div class="bg-white border-l-4 ${
                hasCronograma ? 'border-green-500' : 'border-yellow-500'
            } rounded-lg shadow-md p-6">
                <div class="flex justify-between items-start mb-4">
                    <div class="flex-1">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${project.title || 'Sin título'}</h3>
                        <p class="text-gray-600 mb-3">${project.description || 'Sin descripción'}</p>
                        <div class="flex items-center gap-4 text-sm text-gray-500 mb-3">
                            <span><i class="fas fa-user mr-1"></i>${project.users?.name || 'Sin asignar'}</span>
                            <span><i class="fas fa-tag mr-1"></i>${this.getProjectTypeText(project.type)}</span>
                            <span><i class="fas fa-calendar mr-1"></i>${Utils.formatDate(project.created_at)}</span>
                        </div>
                    </div>
                    <span class="px-3 py-1 rounded-full text-sm font-semibold ${
                        hasCronograma ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }">
                        ${hasCronograma ? 'Cronograma Aprobado' : 'Pendiente'}
                    </span>
                </div>
                
                <div class="flex gap-3">
                    ${!hasCronograma 
                        ? this.renderCronogramaPending(project)
                        : this.renderCronogramaApproved(project)
                    }
                    
                    <button 
                        onclick="Modals.viewProjectDetail('${project.id}')" 
                        class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" 
                        title="Ver detalle del proyecto"
                    >
                        <i class="fas fa-file-alt"></i>
                    </button>
                </div>
            </div>
        `;
    },

    // Cronograma pendiente
    renderCronogramaPending(project) {
        return `
            <div class="flex-1 bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
                <div class="flex items-center gap-3">
                    <i class="fas fa-exclamation-triangle text-yellow-600 text-2xl"></i>
                    <div class="text-left flex-1">
                        <p class="text-sm text-yellow-800 font-semibold mb-1">
                            Cronograma pendiente
                        </p>
                        <p class="text-xs text-yellow-700">
                            Establezca el cronograma de entregas para este proyecto
                        </p>
                    </div>
                    <button 
                        onclick="Modals.openCronogramaModal('${project.id}')" 
                        class="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 font-semibold whitespace-nowrap"
                    >
                        <i class="fas fa-calendar-plus mr-2"></i>
                        Establecer Cronograma
                    </button>
                </div>
            </div>
        `;
    },

    // Cronograma aprobado
    renderCronogramaApproved(project) {
        return `
            <div class="flex-1 bg-green-50 border-2 border-green-300 rounded-lg p-4">
                <div class="flex items-center gap-3">
                    <i class="fas fa-check-circle text-green-600 text-2xl"></i>
                    <div class="text-left flex-1">
                        <p class="text-sm text-green-800 font-semibold mb-1">
                            Cronograma establecido
                        </p>
                        <p class="text-xs text-green-700">
                            ${project.cronograma_fecha_aprobacion 
                                ? 'Aprobado el ' + Utils.formatDate(project.cronograma_fecha_aprobacion) 
                                : 'Cronograma activo'}
                        </p>
                    </div>
                    <div class="flex gap-2">
                        <button 
                            onclick="Modals.viewCronogramaApproved('${project.id}')" 
                            class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-semibold"
                            title="Ver cronograma"
                        >
                            <i class="fas fa-eye mr-2"></i>
                            Ver
                        </button>
                        <button 
                            onclick="Modals.editCronogramaModal('${project.id}')" 
                            class="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 font-semibold"
                            title="Editar cronograma"
                        >
                            <i class="fas fa-edit mr-2"></i>
                            Editar
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    // Texto del tipo de proyecto
    getProjectTypeText(type) {
        const types = {
            investigacion_aplicada: 'Investigación Aplicada',
            innovacion_tecnologica: 'Innovación Tecnológica',
            innovacion_pedagogica: 'Innovación Pedagógica'
        };
        return types[type] || 'Sin tipo';
    },

    // Estado vacío
    renderEmptyState(icon, message, submessage = '') {
        return `
            <div class="bg-white rounded-lg shadow-md p-12 text-center text-gray-500">
                <i class="fas fa-${icon} text-6xl mb-4"></i>
                <p class="text-xl">${message}</p>
                ${submessage ? `<p class="text-sm mt-2">${submessage}</p>` : ''}
            </div>
        `;
    }
};

window.Views = Views;
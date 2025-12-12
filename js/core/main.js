// ============================================
// ARCHIVO PRINCIPAL - MAIN.JS
// ============================================
// Este archivo integra todos los módulos y maneja la aplicación completa

// ============================================
// INICIALIZACIÓN GLOBAL
// ============================================

// Verificar que todas las dependencias estén cargadas
function checkDependencies() {
    const required = [
        'supabase',
        'jspdf',
        'Views',
        'Modals',
        'Filters',
        'SupabaseService',
        'Auth',
        'App',
        'Utils',
        'Cronograma',
        'Evaluaciones',
        'PDFGenerator'
    ];
    
    const missing = [];
    required.forEach(dep => {
        if (!window[dep] && dep !== 'jspdf' && dep !== 'supabase') {
            missing.push(dep);
        }
    });
    
    if (missing.length > 0) {
        console.error('Dependencias faltantes:', missing);
        return false;
    }
    
    return true;
}

// ============================================
// MANEJADORES GLOBALES DE EVENTOS
// ============================================

// Manejador para cerrar modales con ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.appState.showModal) {
        window.appState.closeModal();
    }
});

// Manejador para clicks fuera de modales
document.addEventListener('click', (e) => {
    if (window.appState.showModal) {
        const modal = document.querySelector('.modal-overlay');
        if (modal && modal === e.target) {
            window.appState.closeModal();
        }
    }
});

// ============================================
// FUNCIONES DE INICIALIZACIÓN
// ============================================

// Inicializar todos los componentes
async function initializeComponents() {
    console.log('Inicializando componentes del sistema...');
    
    try {
        // 1. Verificar conexión a Supabase
        const { data: healthCheck, error } = await window.supabaseClient
            .from('projects')
            .select('count')
            .limit(1);
            
        if (error) {
            console.warn('Advertencia de conexión Supabase:', error.message);
            showSystemNotification('Conectado en modo limitado', 'warning');
        } else {
            console.log('Conexión Supabase establecida');
        }
        
        // 2. Inicializar estado de la aplicación
        await window.App.init();
        
        // 3. Configurar listeners
        setupApplicationListeners();
        
        // 4. Mostrar mensaje de bienvenida
        if (window.appState.currentUser) {
            showSystemNotification(`Bienvenido ${window.appState.currentUser.name}`, 'success');
        }
        
        console.log('Sistema inicializado correctamente');
        
    } catch (error) {
        console.error('Error durante la inicialización:', error);
        showSystemNotification('Error al inicializar el sistema', 'error');
    }
}

// Configurar listeners de la aplicación
function setupApplicationListeners() {
    console.log('Configurando listeners de la aplicación...');
    
    // Listener para formulario de login
    document.addEventListener('submit', async (e) => {
        if (e.target.id === 'loginForm') {
            e.preventDefault();
            await handleLoginSubmit(e);
        }
    });
    
    // Listener para cerrar sesión
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-logout]')) {
            e.preventDefault();
            window.Auth.logout();
        }
    });
    
    // Listener para actualizar datos periódicamente
    setupDataRefresh();
}

// ============================================
// MANEJADORES PRINCIPALES
// ============================================

// Manejador de login
async function handleLoginSubmit(e) {
    const form = e.target;
    const email = form.querySelector('#loginEmail').value;
    const password = form.querySelector('#loginPassword').value;
    
    if (!email || !password) {
        showSystemNotification('Complete todos los campos', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        const user = await window.Auth.login(email, password);
        
        if (user) {
            window.appState.setCurrentUser(user);
            showSystemNotification(`Bienvenido ${user.name}`, 'success');
            
            // Cargar datos según rol
            await loadUserData(user);
            
            // Renderizar aplicación
            window.renderApp();
        } else {
            showSystemNotification('Credenciales incorrectas', 'error');
        }
    } catch (error) {
        console.error('Error en login:', error);
        showSystemNotification('Error al iniciar sesión', 'error');
    } finally {
        showLoading(false);
    }
}

// Cargar datos según rol de usuario
async function loadUserData(user) {
    try {
        // Siempre cargar proyectos
        window.appState.setLoading(true);
        const projects = await window.SupabaseService.getProjects();
        window.appState.setProjects(projects);
        
        // Datos adicionales según rol
        switch (user.role) {
            case 'admin':
                const users = await window.SupabaseService.getUsers();
                window.appState.setUsers(users);
                window.appState.setView('admin-users');
                break;
                
            case 'docente':
                window.appState.setView('docente-dashboard');
                break;
                
            case 'jefe_investigacion':
                window.appState.setView('jefe-dashboard');
                break;
                
            case 'direccion':
                window.appState.setView('direccion-dashboard');
                break;
        }
        
    } catch (error) {
        console.error('Error al cargar datos:', error);
        showSystemNotification('Error al cargar datos', 'error');
    } finally {
        window.appState.setLoading(false);
    }
}

// ============================================
// FUNCIONES DE UTILIDAD GLOBAL
// ============================================

// Mostrar notificación del sistema
function showSystemNotification(message, type = 'info') {
    window.appState.addNotification(message, type);
}

// Mostrar/ocultar loading
function showLoading(show = true) {
    window.appState.setLoading(show);
}

// Configurar actualización periódica de datos
function setupDataRefresh() {
    // Actualizar cada 5 minutos si el usuario está autenticado
    setInterval(async () => {
        if (window.appState.currentUser) {
            try {
                const projects = await window.SupabaseService.getProjects();
                window.appState.setProjects(projects);
                
                if (window.appState.currentUser.role === 'admin') {
                    const users = await window.SupabaseService.getUsers();
                    window.appState.setUsers(users);
                }
            } catch (error) {
                console.warn('Error en actualización automática:', error);
            }
        }
    }, 5 * 60 * 1000); // 5 minutos
}

// Exportar PDF con configuración avanzada
async function exportPDF(content, filename, options = {}) {
    try {
        if (!window.PDFGenerator.init()) {
            throw new Error('Error al inicializar generador PDF');
        }
        
        const defaultOptions = {
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
            margin: 20,
            title: 'Documento IESTP',
            subtitle: ''
        };
        
        const config = { ...defaultOptions, ...options };
        
        const doc = window.PDFGenerator.crearDocumento(
            config.orientation,
            config.unit,
            config.format
        );
        
        let y = window.PDFGenerator.configurarPagina(doc, config.margin);
        
        // Agregar encabezado
        y = window.PDFGenerator.agregarEncabezado(doc, config.title, config.subtitle);
        
        // Agregar contenido
        if (typeof content === 'function') {
            y = content(doc, y, config.margin);
        } else if (typeof content === 'string') {
            const lines = doc.splitTextToSize(content, 170);
            doc.text(lines, config.margin, y);
        }
        
        // Agregar pie de página
        window.PDFGenerator.agregarPiePagina(doc);
        
        // Guardar
        const finalFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
        window.PDFGenerator.guardarPDF(doc, finalFilename);
        
        return true;
    } catch (error) {
        console.error('Error al exportar PDF:', error);
        showSystemNotification('Error al generar PDF', 'error');
        return false;
    }
}

// Subir archivo con validación
async function uploadFileWithValidation(file, projectId, type, maxSize = 10 * 1024 * 1024) {
    try {
        // Validar archivo
        const validation = window.Utils.validateFile(file, maxSize);
        if (!validation.valid) {
            throw new Error(validation.error);
        }
        
        showLoading(true);
        
        // Subir archivo
        const fileUrl = await window.SupabaseService.uploadFile(file, projectId, type);
        
        if (!fileUrl) {
            throw new Error('Error al subir archivo');
        }
        
        showSystemNotification('Archivo subido exitosamente', 'success');
        return fileUrl;
        
    } catch (error) {
        console.error('Error al subir archivo:', error);
        showSystemNotification(error.message, 'error');
        return null;
    } finally {
        showLoading(false);
    }
}

// ============================================
// MANEJADORES DE RUTAS
// ============================================

// Navegación basada en hash
function setupHashNavigation() {
    window.addEventListener('hashchange', handleHashChange);
    
    // Manejador inicial
    handleHashChange();
}

function handleHashChange() {
    const hash = window.location.hash.substring(1) || 'dashboard';
    
    if (!window.appState.currentUser) {
        window.appState.setView('login');
        return;
    }
    
    const routeMap = {
        'dashboard': `${window.appState.currentUser.role}-dashboard`,
        'projects': 'project-management',
        'users': 'user-management',
        'settings': 'settings',
        'evaluations': 'evaluation-management'
    };
    
    const view = routeMap[hash] || 'dashboard';
    window.appState.setView(view);
}

// ============================================
// FUNCIONES DE SEGURIDAD Y VALIDACIÓN
// ============================================

// Validar permisos de usuario
function checkPermission(requiredPermission) {
    const { currentUser } = window.appState;
    
    if (!currentUser) return false;
    
    const permissionMap = {
        'view_projects': ['admin', 'docente', 'jefe_investigacion', 'direccion'],
        'manage_projects': ['admin', 'jefe_investigacion'],
        'manage_users': ['admin'],
        'evaluate_projects': ['jefe_investigacion', 'admin'],
        'publish_projects': ['direccion', 'admin']
    };
    
    const allowedRoles = permissionMap[requiredPermission] || [];
    return allowedRoles.includes(currentUser.role);
}

// Verificar acceso a proyecto
function checkProjectAccess(projectId) {
    const { currentUser, projects } = window.appState;
    
    if (!currentUser) return false;
    
    const project = projects.find(p => p.id === projectId);
    if (!project) return false;
    
    // Admin puede ver todo
    if (currentUser.role === 'admin') return true;
    
    // Docente solo puede ver sus proyectos
    if (currentUser.role === 'docente') {
        return project.docente_id === currentUser.id;
    }
    
    // Jefe de investigación y dirección pueden ver todos los proyectos
    return ['jefe_investigacion', 'direccion'].includes(currentUser.role);
}

// ============================================
// FUNCIONES DE REPORTES Y ESTADÍSTICAS
// ============================================

// Generar reporte de proyectos
async function generateProjectReport(type = 'all') {
    try {
        showLoading(true);
        
        const { projects } = window.appState;
        let filteredProjects = projects;
        
        // Filtrar según tipo
        switch (type) {
            case 'pending':
                filteredProjects = projects.filter(p => p.status === 'pendiente');
                break;
            case 'approved':
                filteredProjects = projects.filter(p => p.status === 'aprobado');
                break;
            case 'rejected':
                filteredProjects = projects.filter(p => p.status === 'rechazado');
                break;
            case 'observed':
                filteredProjects = projects.filter(p => p.status === 'observado');
                break;
        }
        
        // Generar PDF
        await exportPDF((doc, y, margin) => {
            // Encabezado del reporte
            doc.setFontSize(16);
            doc.setTextColor(37, 99, 235);
            doc.text(`REPORTE DE PROYECTOS - ${type.toUpperCase()}`, margin, y);
            y += 10;
            
            doc.setFontSize(11);
            doc.setTextColor(100, 100, 100);
            doc.text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, margin, y);
            y += 15;
            
            // Estadísticas
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text(`Total de proyectos: ${filteredProjects.length}`, margin, y);
            y += 20;
            
            // Lista de proyectos
            filteredProjects.forEach((project, index) => {
                if (y > 250) {
                    doc.addPage();
                    y = margin;
                }
                
                doc.setFontSize(10);
                doc.setFont(undefined, 'bold');
                doc.text(`${index + 1}. ${project.title}`, margin, y);
                y += 5;
                
                doc.setFont(undefined, 'normal');
                const descriptionLines = doc.splitTextToSize(project.description || 'Sin descripción', 170);
                doc.text(descriptionLines, margin + 5, y);
                y += (descriptionLines.length * 5) + 10;
            });
            
            return y;
        }, `reporte_proyectos_${type}_${Date.now()}.pdf`, {
            title: `Reporte de Proyectos - ${type.toUpperCase()}`,
            subtitle: 'IESTP Huancayo'
        });
        
    } catch (error) {
        console.error('Error al generar reporte:', error);
        showSystemNotification('Error al generar reporte', 'error');
    } finally {
        showLoading(false);
    }
}

// Calcular estadísticas del sistema
function calculateSystemStats() {
    const { projects, users } = window.appState;
    
    const totalProjects = projects.length;
    const pendingProjects = projects.filter(p => p.status === 'pendiente').length;
    const approvedProjects = projects.filter(p => p.status === 'aprobado').length;
    const rejectedProjects = projects.filter(p => p.status === 'rechazado').length;
    const observedProjects = projects.filter(p => p.status === 'observado').length;
    
    const totalUsers = users.length;
    const adminUsers = users.filter(u => u.role === 'admin').length;
    const docenteUsers = users.filter(u => u.role === 'docente').length;
    const jefeUsers = users.filter(u => u.role === 'jefe_investigacion').length;
    const direccionUsers = users.filter(u => u.role === 'direccion').length;
    
    // Proyectos por tipo
    const researchProjects = projects.filter(p => p.type === 'investigacion_aplicada').length;
    const techProjects = projects.filter(p => p.type === 'innovacion_tecnologica').length;
    const pedagogyProjects = projects.filter(p => p.type === 'innovacion_pedagogica').length;
    
    return {
        projects: {
            total: totalProjects,
            pending: pendingProjects,
            approved: approvedProjects,
            rejected: rejectedProjects,
            observed: observedProjects,
            byType: {
                research: researchProjects,
                technology: techProjects,
                pedagogy: pedagogyProjects
            },
            approvalRate: totalProjects > 0 ? Math.round((approvedProjects / totalProjects) * 100) : 0
        },
        users: {
            total: totalUsers,
            admin: adminUsers,
            docente: docenteUsers,
            jefe: jefeUsers,
            direccion: direccionUsers
        }
    };
}

// ============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ============================================

// Función principal de inicio
async function main() {
    console.log('=== SISTEMA DE GESTIÓN DE INVESTIGACIÓN - IESTP HUANCAYO ===');
    console.log('Iniciando aplicación...');
    
    try {
        // 1. Verificar dependencias
        if (!checkDependencies()) {
            throw new Error('Dependencias faltantes. Verifique la consola.');
        }
        
        // 2. Inicializar componentes
        await initializeComponents();
        
        // 3. Configurar navegación
        setupHashNavigation();
        
        // 4. Mostrar estado listo
        console.log('✅ Aplicación lista');
        
        // 5. Evento personalizado para notificar que la app está lista
        document.dispatchEvent(new CustomEvent('appReady'));
        
    } catch (error) {
        console.error('❌ Error crítico durante la inicialización:', error);
        
        // Mostrar error en pantalla
        document.getElementById('app').innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-red-50">
                <div class="bg-white p-8 rounded-lg shadow-lg max-w-md text-center">
                    <i class="fas fa-exclamation-triangle text-red-500 text-5xl mb-4"></i>
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">Error de Inicialización</h2>
                    <p class="text-gray-600 mb-4">No se pudo iniciar la aplicación. Por favor, recargue la página.</p>
                    <p class="text-sm text-gray-500 mb-6">${error.message}</p>
                    <button onclick="location.reload()" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                        <i class="fas fa-redo mr-2"></i>Recargar Página
                    </button>
                </div>
            </div>
        `;
    }
}

// ============================================
// EXPORTAR FUNCIONES GLOBALES
// ============================================

// Exportar funciones para uso global
window.Main = {
    // Inicialización
    init: main,
    
    // Utilidades
    exportPDF,
    uploadFile: uploadFileWithValidation,
    showNotification: showSystemNotification,
    showLoading,
    
    // Reportes
    generateProjectReport,
    calculateSystemStats,
    
    // Seguridad
    checkPermission,
    checkProjectAccess,
    
    // Datos
    refreshData: async () => {
        if (window.appState.currentUser) {
            await loadUserData(window.appState.currentUser);
        }
    }
};

// ============================================
// EJECUCIÓN PRINCIPAL
// ============================================

// Iniciar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', main);
} else {
    main();
}

// También ejecutar si el script se carga después del DOM
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    setTimeout(main, 100);
}
// ============================================
// FILTROS Y BÚSQUEDAS
// ============================================

const Filters = {
    // Filtrar usuarios
    filterUsers() {
        const searchInput = document.getElementById('userSearchInput');
        const roleFilter = document.getElementById('userRoleFilter');
        const rows = document.querySelectorAll('.user-row');
        const countSpan = document.getElementById('userFilterCount');
        
        if (!searchInput || !roleFilter || !rows.length) return;
        
        const searchTerm = searchInput.value.toLowerCase();
        const selectedRole = roleFilter.value;
        
        let visibleCount = 0;
        
        rows.forEach(row => {
            const name = row.getAttribute('data-name') || '';
            const email = row.getAttribute('data-email') || '';
            const role = row.getAttribute('data-role') || '';
            
            const matchesSearch = name.includes(searchTerm) || email.includes(searchTerm);
            const matchesRole = !selectedRole || role === selectedRole;
            
            if (matchesSearch && matchesRole) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });
        
        if (countSpan) {
            countSpan.textContent = `Mostrando ${visibleCount} de ${rows.length} usuarios`;
        }
    },

    // Limpiar filtros de usuarios
    clearUserFilters() {
        const searchInput = document.getElementById('userSearchInput');
        const roleFilter = document.getElementById('userRoleFilter');
        
        if (searchInput) searchInput.value = '';
        if (roleFilter) roleFilter.value = '';
        
        this.filterUsers();
    },

    // Filtrar proyectos
    filterProjects() {
        const searchInput = document.getElementById('projectSearchInput');
        const statusFilter = document.getElementById('projectStatusFilter');
        const rows = document.querySelectorAll('.project-row');
        const countSpan = document.getElementById('projectFilterCount');
        
        if (!searchInput || !statusFilter || !rows.length) return;
        
        const searchTerm = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;
        
        let visibleCount = 0;
        
        rows.forEach(row => {
            const title = row.getAttribute('data-title') || '';
            const description = row.getAttribute('data-description') || '';
            const status = row.getAttribute('data-status') || '';
            const type = row.getAttribute('data-type') || '';
            
            const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
            const matchesStatus = !selectedStatus || status === selectedStatus;
            const matchesType = !window.appState.currentTypeFilter || type === window.appState.currentTypeFilter;
            
            if (matchesSearch && matchesStatus && matchesType) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });
        
        if (countSpan) {
            countSpan.textContent = `Mostrando ${visibleCount} de ${rows.length} proyectos`;
        }
    },

    // Filtrar proyectos por tipo
    filterProjectsByType(type) {
        window.appState.currentTypeFilter = type;
        this.updateTypeFilterButtons(type);
        this.filterProjects();
    },

    // Actualizar botones de filtro por tipo
    updateTypeFilterButtons(selectedType) {
        const buttons = document.querySelectorAll('[id^="typeFilter_"]');
        buttons.forEach(btn => {
            btn.classList.remove('border-blue-500', 'bg-blue-50', 'font-semibold');
            btn.classList.add('border-gray-300');
        });
        
        const activeButton = document.getElementById(`typeFilter_${selectedType || 'all'}`);
        if (activeButton) {
            activeButton.classList.remove('border-gray-300');
            activeButton.classList.add('border-blue-500', 'bg-blue-50', 'font-semibold');
        }
    },

    // Limpiar filtros de proyectos
    clearProjectFilters() {
        const searchInput = document.getElementById('projectSearchInput');
        const statusFilter = document.getElementById('projectStatusFilter');
        
        if (searchInput) searchInput.value = '';
        if (statusFilter) statusFilter.value = '';
        
        window.appState.currentTypeFilter = '';
        this.filterProjectsByType('');
    }
};

window.Filters = Filters;
// ============================================
// FUNCIONES DE CRONOGRAMA
// ============================================

const Cronograma = {
    // Generar cronograma automático
    generarCronograma(fechaInicio, fechaFin) {
        const inicio = new Date(fechaInicio);
        const fin = new Date(fechaFin);
        
        const duracionTotal = Math.ceil((fin - inicio) / (1000 * 60 * 60 * 24));
        const intervalo = Math.floor(duracionTotal / 6);
        
        const entregas = [
            '1er avance',
            '2do avance', 
            '3er avance',
            '4to avance',
            '5to avance',
            '6to avance'
        ];
        
        const cronograma = [];
        
        for (let i = 0; i < entregas.length; i++) {
            const fecha = new Date(inicio);
            fecha.setDate(fecha.getDate() + (intervalo * (i + 1)));
            
            cronograma.push({
                entrega: entregas[i],
                fecha: fecha.toISOString().split('T')[0],
                numero_avance: i + 1
            });
        }
        
        return cronograma;
    },

    // Verificar si todos los avances están aprobados
    async verificarAvancesAprobados(projectId) {
        try {
            const { data, error } = await window.supabaseClient
                .from('avances')
                .select('*')
                .eq('project_id', projectId)
                .in('numero_avance', [1, 2, 3, 4, 5, 6]);
            
            if (error) throw error;
            
            if (!data || data.length < 6) return false;
            
            return data.every(avance => avance.status === 'aprobado');
        } catch (error) {
            console.error('Error al verificar avances:', error);
            return false;
        }
    },

    // Obtener estado del cronograma
    getEstadoCronograma(cronograma) {
        const hoy = new Date();
        let aprobados = 0;
        let vencidos = 0;
        let proximos = 0;
        
        cronograma.forEach(item => {
            const fechaLimite = new Date(item.fecha);
            const diasRestantes = Math.ceil((fechaLimite - hoy) / (1000 * 60 * 60 * 24));
            
            if (diasRestantes < 0) vencidos++;
            else if (diasRestantes <= 7) proximos++;
            if (item.aprobado) aprobados++;
        });
        
        return {
            total: cronograma.length,
            aprobados,
            vencidos,
            proximos,
            porcentaje: Math.round((aprobados / cronograma.length) * 100)
        };
    },

    // Generar cronograma personalizado
    generarCronogramaPersonalizado(fechaInicio, entregasPersonalizadas) {
        const cronograma = [];
        const fechaBase = new Date(fechaInicio);
        
        entregasPersonalizadas.forEach((entrega, index) => {
            const fecha = new Date(fechaBase);
            fecha.setDate(fecha.getDate() + (entrega.diasDesdeInicio || 0));
            
            cronograma.push({
                entrega: entrega.nombre || `Avance ${index + 1}`,
                fecha: fecha.toISOString().split('T')[0],
                numero_avance: index + 1,
                descripcion: entrega.descripcion || ''
            });
        });
        
        return cronograma;
    }
};

window.Cronograma = Cronograma;
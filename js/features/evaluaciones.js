// ============================================
// SISTEMA DE EVALUACIONES
// ============================================

const Evaluaciones = {
    // Preguntas de evaluación
    preguntas: {
        final: [
            { id: 1, pregunta: "¿El proyecto cumple con los objetivos planteados inicialmente?" },
            { id: 2, pregunta: "¿La metodología aplicada es coherente con el tipo de investigación?" },
            { id: 3, pregunta: "¿Los avances entregados demuestran progreso consistente?" },
            { id: 4, pregunta: "¿La documentación presentada es completa y clara?" },
            { id: 5, pregunta: "¿Se evidencia innovación o aporte significativo en el proyecto?" },
            { id: 6, pregunta: "¿Los resultados parciales son satisfactorios?" },
            { id: 7, pregunta: "¿El proyecto se ejecutó dentro de los plazos establecidos?" },
            { id: 8, pregunta: "¿Los recursos utilizados fueron empleados adecuadamente?" },
            { id: 9, pregunta: "¿El docente respondió adecuadamente a las observaciones previas?" },
            { id: 10, pregunta: "¿El proyecto tiene potencial para generar un informe final de calidad?" }
        ],
        
        primerAvance: [
            { id: 1, pregunta: "¿El proyecto presenta claramente el problema de investigación?" },
            { id: 2, pregunta: "¿Los objetivos están bien definidos y son alcanzables?" },
            { id: 3, pregunta: "¿La justificación del proyecto es coherente y relevante?" },
            { id: 4, pregunta: "¿El marco teórico está adecuadamente desarrollado?" },
            { id: 5, pregunta: "¿Las variables de estudio están claramente identificadas?" },
            { id: 6, pregunta: "¿La metodología propuesta es apropiada para el tipo de investigación?" },
            { id: 7, pregunta: "¿El cronograma de actividades es realista?" },
            { id: 8, pregunta: "¿Los recursos materiales necesarios están identificados?" },
            { id: 9, pregunta: "¿El presupuesto está correctamente desglosado?" },
            { id: 10, pregunta: "¿Las referencias bibliográficas son pertinentes y actualizadas?" },
            { id: 11, pregunta: "¿El formato de presentación cumple con los estándares?" },
            { id: 12, pregunta: "¿La redacción es clara y sin errores ortográficos?" },
            { id: 13, pregunta: "¿Los instrumentos de investigación están bien diseñados?" },
            { id: 14, pregunta: "¿La población y muestra están adecuadamente definidas?" },
            { id: 15, pregunta: "¿Se consideran aspectos éticos en la investigación?" },
            { id: 16, pregunta: "¿El proyecto tiene viabilidad técnica?" },
            { id: 17, pregunta: "¿Los resultados esperados son específicos y medibles?" },
            { id: 18, pregunta: "¿El impacto potencial del proyecto es significativo?" },
            { id: 19, pregunta: "¿Los integrantes del equipo tienen las competencias necesarias?" },
            { id: 20, pregunta: "¿El proyecto en general cumple con los requisitos institucionales?" }
        ],
        
        informeFinal: [
            { id: 1, pregunta: "¿El informe final presenta una estructura coherente y organizada?" },
            { id: 2, pregunta: "¿Los objetivos planteados inicialmente fueron alcanzados satisfactoriamente?" },
            { id: 3, pregunta: "¿La introducción contextualiza adecuadamente el problema de investigación?" },
            { id: 4, pregunta: "¿El marco teórico está completo, actualizado y correctamente referenciado?" },
            { id: 5, pregunta: "¿La metodología aplicada es apropiada y está claramente descrita?" },
            { id: 6, pregunta: "¿Los resultados están presentados de forma clara y ordenada?" },
            { id: 7, pregunta: "¿Los resultados incluyen tablas, gráficos o figuras cuando es necesario?" },
            { id: 8, pregunta: "¿El análisis e interpretación de resultados es profundo y fundamentado?" },
            { id: 9, pregunta: "¿Las conclusiones se derivan lógicamente de los resultados obtenidos?" },
            { id: 10, pregunta: "¿Las recomendaciones son pertinentes y viables?" },
            { id: 11, pregunta: "¿La redacción es clara, coherente y sin errores ortográficos significativos?" },
            { id: 12, pregunta: "¿El formato cumple con las normas establecidas por la institución?" },
            { id: 13, pregunta: "¿Las citas y referencias bibliográficas están correctamente elaboradas?" },
            { id: 14, pregunta: "¿Se evidencia rigor científico en el desarrollo de la investigación?" },
            { id: 15, pregunta: "¿Los instrumentos de recolección de datos fueron aplicados correctamente?" },
            { id: 16, pregunta: "¿El proyecto generó aportes significativos o innovadores?" },
            { id: 17, pregunta: "¿Los recursos asignados fueron utilizados de manera eficiente?" },
            { id: 18, pregunta: "¿El proyecto tuvo el impacto esperado en los beneficiarios?" },
            { id: 19, pregunta: "¿La documentación anexa (evidencias, instrumentos) es completa?" },
            { id: 20, pregunta: "¿El informe final en general es de calidad y merece ser aprobado?" }
        ]
    },

    // Verificar evaluaciones existentes
    async verificarEvaluacion(projectId, tipo) {
        try {
            const tableName = `evaluaciones_${tipo}`;
            const { data, error } = await window.supabaseClient
                .from(tableName)
                .select('*')
                .eq('project_id', projectId)
                .single();
            
            if (error && error.code !== 'PGRST116') throw error;
            return data;
        } catch (error) {
            console.error(`Error al verificar evaluación ${tipo}:`, error);
            return null;
        }
    },

    // Calcular resultado de evaluación
    calcularResultado(respuestas, totalPreguntas) {
        const respuestasPositivas = Object.values(respuestas).filter(r => r === true).length;
        const porcentaje = Math.round((respuestasPositivas / totalPreguntas) * 100);
        
        return {
            respuestasPositivas,
            totalPreguntas,
            porcentaje
        };
    },

    // Determinar estado según porcentaje
    determinarEstado(porcentaje, tipo) {
        const criterios = {
            final: { aprobado: 70, observado: 50 },
            primerAvance: { aprobado: 70, observado: 50 },
            informeFinal: { aprobado: 80, observado: 60 }
        };
        
        const criterio = criterios[tipo] || criterios.final;
        
        if (porcentaje >= criterio.aprobado) return 'aprobado';
        if (porcentaje >= criterio.observado) return 'observado';
        return 'rechazado';
    }
};

window.Evaluaciones = Evaluaciones;
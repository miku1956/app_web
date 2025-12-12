// ============================================
// GENERACIÓN DE PDFs
// ============================================

const PDFGenerator = {
    // Inicializar jsPDF
    init() {
        this.jsPDF = window.jspdf.jsPDF;
        return this.jsPDF !== undefined;
    },

    // Generar PDF básico con configuración
    crearDocumento(orientation = 'portrait', unit = 'mm', format = 'a4') {
        if (!this.init()) {
            throw new Error('jsPDF no está cargado');
        }
        return new this.jsPDF(orientation, unit, format);
    },

    // Configurar página
    configurarPagina(doc, margen = 20) {
        doc.setProperties({
            title: 'Documento IESTP Huancayo',
            subject: 'Evaluación de Proyectos',
            author: 'Sistema de Gestión de Investigación',
            keywords: 'IESTP, investigación, evaluación, proyecto',
            creator: 'IESTP Huancayo'
        });
        
        return margen;
    },

    // Agregar encabezado institucional
    agregarEncabezado(doc, titulo, subtitulo = '') {
        const margen = 20;
        let y = margen;
        
        // Logo/escudo institucional
        doc.setFillColor(37, 99, 235);
        doc.circle(105, y + 10, 12, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('IESTP', 105, y + 8, { align: 'center' });
        doc.setFontSize(8);
        doc.text('HYO', 105, y + 13, { align: 'center' });
        
        y += 28;
        
        // Nombre institución
        doc.setTextColor(37, 99, 235);
        doc.setFontSize(14);
        doc.text('INSTITUTO DE EDUCACIÓN SUPERIOR', 105, y, { align: 'center' });
        y += 6;
        doc.text('TECNOLÓGICO PÚBLICO HUANCAYO', 105, y, { align: 'center' });
        
        y += 6;
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.setFont(undefined, 'normal');
        doc.text('Unidad de Investigación e Innovación Tecnológica', 105, y, { align: 'center' });
        
        y += 12;
        
        // Título del documento
        doc.setFillColor(245, 245, 245);
        doc.roundedRect(margen, y - 5, 170, 18, 3, 3, 'F');
        
        doc.setTextColor(37, 99, 235);
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text(titulo, 105, y + 5, { align: 'center' });
        
        if (subtitulo) {
            doc.setFontSize(11);
            doc.text(subtitulo, 105, y + 11, { align: 'center' });
        }
        
        y += 25;
        
        return y;
    },

    // Agregar información del proyecto
    agregarInfoProyecto(doc, project, y, margen = 20) {
        doc.setFillColor(37, 99, 235);
        doc.rect(margen, y, 170, 8, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(11);
        doc.setFont(undefined, 'bold');
        doc.text('  INFORMACIÓN DEL PROYECTO', margen + 2, y + 5.5);
        
        y += 12;
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        
        // Título
        doc.setFont(undefined, 'bold');
        doc.text('Título del Proyecto:', margen, y);
        y += 5;
        doc.setFont(undefined, 'normal');
        const tituloLineas = doc.splitTextToSize(project.title || 'Sin título', 170);
        doc.text(tituloLineas, margen, y);
        y += (tituloLineas.length * 5) + 5;
        
        // Tipo
        doc.setFont(undefined, 'bold');
        doc.text('Tipo de Proyecto:', margen, y);
        doc.setFont(undefined, 'normal');
        const tipoProyecto = project.type === 'investigacion_aplicada' ? 'Investigación Aplicada' :
                            project.type === 'innovacion_tecnologica' ? 'Innovación Tecnológica' :
                            'Innovación Pedagógica';
        doc.text(tipoProyecto, margen + 45, y);
        
        y += 6;
        
        // Responsable
        doc.setFont(undefined, 'bold');
        doc.text('Docente Responsable:', margen, y);
        doc.setFont(undefined, 'normal');
        doc.text(project.users?.name || 'No especificado', margen + 55, y);
        
        y += 8;
        
        return y;
    },

    // Agregar tabla de resultados
    agregarTablaResultados(doc, resultados, y, margen = 20) {
        doc.setFillColor(37, 99, 235);
        doc.rect(margen, y, 170, 8, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(11);
        doc.setFont(undefined, 'bold');
        doc.text('  RESULTADOS DE LA EVALUACIÓN', margen + 2, y + 5.5);
        
        y += 12;
        
        // Crear tabla
        const datos = [
            ['Parámetro', 'Valor'],
            ['Total de preguntas', resultados.totalPreguntas],
            ['Respuestas positivas', resultados.respuestasPositivas],
            ['Porcentaje de cumplimiento', `${resultados.porcentaje}%`],
            ['Resultado final', resultados.estado.toUpperCase()]
        ];
        
        datos.forEach((fila, index) => {
            if (y > 270) {
                doc.addPage();
                y = margen;
            }
            
            doc.setFontSize(10);
            doc.setFont(undefined, index === 0 ? 'bold' : 'normal');
            doc.text(fila[0], margen, y);
            doc.text(fila[1], margen + 120, y);
            
            y += 7;
        });
        
        y += 10;
        return y;
    },

    // Agregar pie de página
    agregarPiePagina(doc) {
        const y = 280;
        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        doc.text('Documento generado automáticamente por el Sistema de Gestión de Investigación', 105, y, { align: 'center' });
        doc.text(`Generado el: ${new Date().toLocaleString('es-ES')}`, 105, y + 4, { align: 'center' });
        
        // Línea inferior
        doc.setFillColor(37, 99, 235);
        doc.rect(0, 289, 210, 8, 'F');
    },

    // Guardar PDF
    guardarPDF(doc, nombreArchivo) {
        doc.save(nombreArchivo);
        return doc.output('blob');
    }
};

window.PDFGenerator = PDFGenerator;
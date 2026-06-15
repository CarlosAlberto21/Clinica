import React, { useState } from 'react'
import Input from '../Input/Input'
import Select from '../Select/Select'
import { db } from '../Fir/firebase';
import { collection, addDoc, getDocs } from "firebase/firestore";
import ExcelJS from 'exceljs'
import CheckboxGroup from '../Chck/CheckboxGroup'

const Personal = () => {
  // Estado único para el formulario
  const [formData, setFormData] = useState({
    nombres: '', apellidos: '', cedula: '', cargoNominal: '', cargoFuncional: '',
    status: '', ubicacionAdministrativa: '', ubicacionFisica: '', fechaIngreso: '',
    turno: '', fechaNacimiento: '', anoDelCargo: '', curso: '', correoElectronico: '', telefono: '',
    sexo: '', nivelAcademico: '', tallaPantalon: '', tallaCamisa: '', diplomado: '',
    materias: []
  })

  // Opciones institucionales
  const statusOpciones = ['Activo', 'Permiso', 'Reposo', 'Jubilado', 'Suspendido']
  const turnoOpciones = ['Mañana', 'Tarde', 'Noche', 'Fijo de Día', '24x48']
  const sexoOpciones = ['Masculino', 'Femenino', 'Otro']
  const nivelAcademicoOpciones = ['BaChi', 'TSU', 'Lic.', 'MgSc', 'Doc.', 'PhD']
  const tallaPantalonOpciones = ['S', 'M', 'L.', 'X', 'Xl.', 'XXL']
  const tallaCamisaOpciones = ['S', 'M', 'L.', 'X', 'Xl.', 'XXL']
  const cursoOpciones = ['Si', 'No']
  const diplomadoOpciones = ['Si', 'No']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevData) => ({ ...prevData, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await addDoc(collection(db, "docentes"), {
        ...formData,
        nombres: formData.nombres.toUpperCase(),
        apellidos: formData.apellidos.toUpperCase(),
        cedula: Number(formData.cedula),
        cargoNominal: formData.cargoNominal.toUpperCase(),
        cargoFuncional: formData.cargoFuncional.toUpperCase(),
        ubicacionAdministrativa: formData.ubicacionAdministrativa.toUpperCase(),
        ubicacionFisica: formData.ubicacionFisica.toUpperCase(),
        fechaRegistro: new Date().toISOString()
      })
      alert("¡Datos guardados en la nube con éxito!")
      
      // Resetear el formulario al estado vacío
      setFormData({
        nombres: '', apellidos: '', cedula: '', cargoNominal: '', cargoFuncional: '',
        status: '', ubicacionAdministrativa: '', ubicacionFisica: '', fechaIngreso: '',
        turno: '', fechaNacimiento: '', anoDelCargo: '', curso: '', correoElectronico: '', telefono: '',
        sexo: '', nivelAcademico: '', tallaPantalon: '', tallaCamisa: '', diplomado: '',
        materias: []
      })
    } catch (error) {
      alert("Error al guardar: " + error.message)
    }
  }

  const procesarYDescargarConDiseño = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "docentes"))
      const listaConsolidada = querySnapshot.docs.map(doc => doc.data())

      if (listaConsolidada.length === 0) return alert("No hay datos en la nube para descargar.")

      const respuesta = await fetch('/plantilla.xlsx')
      const arrayBuffer = await respuesta.arrayBuffer()
      const workbook = new ExcelJS.Workbook()
      await workbook.xlsx.load(arrayBuffer)
      const worksheet = workbook.worksheets[0]

      let filaDestino = 50
      const estiloTextoLimpio = { name: 'Calibri', size: 11, strike: false, bold: false }

      listaConsolidada.forEach((docente) => {
        const asignarCeldaLimpia = (columnaLetra, valor) => {
          const celda = worksheet.getCell(`${columnaLetra}${filaDestino}`);
          celda.value = valor !== undefined && valor !== null ? valor : '';
          celda.font = estiloTextoLimpio;
        };

        // Mapeo fijo
        asignarCeldaLimpia('G', docente.nombres);
        asignarCeldaLimpia('I', docente.apellidos);
        asignarCeldaLimpia('K', docente.cedula);
        asignarCeldaLimpia('L', docente.cargoNominal);
        asignarCeldaLimpia('M', docente.cargoFuncional);
        asignarCeldaLimpia('N', docente.status);
        asignarCeldaLimpia('O', docente.ubicacionAdministrativa);
        asignarCeldaLimpia('P', docente.ubicacionFisica);
        asignarCeldaLimpia('Q', docente.fechaIngreso);
        asignarCeldaLimpia('R', docente.turno);
        asignarCeldaLimpia('S', docente.fechaNacimiento);
        asignarCeldaLimpia('T', docente.correoElectronico);
        asignarCeldaLimpia('U', docente.telefono);
        asignarCeldaLimpia('V', docente.sexo);
        asignarCeldaLimpia('W', docente.nivelAcademico);
        asignarCeldaLimpia('X', docente.tallaCamisa);
        asignarCeldaLimpia('AK', docente.curso);
        asignarCeldaLimpia('AM', docente.anoDelCargo);
        asignarCeldaLimpia('AL', docente.diplomado);

        if (docente.materias && docente.materias.length > 0) {
          docente.materias.forEach((materia, index) => {
            const celdaMateria = worksheet.getCell(filaDestino, 31 + index); 
            celdaMateria.value = materia;
            celdaMateria.font = estiloTextoLimpio;
          });
        }
        filaDestino++;
      });

      const buffer = await workbook.xlsx.writeBuffer()
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'DIAGNÓSTICO_DOCENTE_ENFERMERÍA_2026.xlsx'
      link.click()
    } catch (error) {
      console.error("Error al consolidar:", error)
      alert(`Error del sistema: ${error.message}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20">
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-10 text-white">
            <h1 className="text-4xl font-extrabold tracking-tight">Registro Docente 2026</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8 p-10">
          <div className="grid gap-6 md:grid-cols-2">
              <Input label="Nombres" name="nombres" value={formData.nombres} onChange={handleChange} required />
              <Input label="Apellidos" name="apellidos" value={formData.apellidos} onChange={handleChange} required />
              <Input label="Cédula" type="number" name="cedula" value={formData.cedula} onChange={handleChange} required />
              <Select label="Sexo" name="sexo" options={sexoOpciones} value={formData.sexo} onChange={handleChange} required />
              <Select label="Talla Pantalon" name="nivelAcademico" options={tallaPantalonOpciones} value={formData.nivelAcademico} onChange={handleChange} required />
             <Select label="Talla Camisa" name="tallaCamisa" options={tallaCamisaOpciones} value={formData.tallaCamisa} onChange={handleChange} required />

              <Input label="Fecha de Nacimiento" type="date" name="fechaNacimiento" value={formData.fechaNacimiento} onChange={handleChange} required />
              <Input label="Cargo Nominal" name="cargoNominal" value={formData.cargoNominal} onChange={handleChange} required />
              <Input label="Cargo Funcional" name="cargoFuncional" value={formData.cargoFuncional} onChange={handleChange} required />
              <Select label="Status" name="status" options={statusOpciones} value={formData.status} onChange={handleChange} required />
              <Select label="Turno" name="turno" options={turnoOpciones} value={formData.turno} onChange={handleChange} required />
              <Input label="Ubicación Administrativa" name="ubicacionAdministrativa" value={formData.ubicacionAdministrativa} onChange={handleChange} required />
              <Input label="Ubicación Física" name="ubicacionFisica" value={formData.ubicacionFisica} onChange={handleChange} required />
              <Input label="Fecha de Ingreso" type="date" name="fechaIngreso" value={formData.fechaIngreso} onChange={handleChange} required />
              <Input label="Teléfono" type="tel" name="telefono" value={formData.telefono} onChange={handleChange} required />
             <Select label="Curso" name="curso" options={cursoOpciones} value={formData.curso} onChange={handleChange} required />
             <Input label="Ano del cargo" type="date" name="anoDelCargo" value={formData.anoDelCargo} onChange={handleChange} required />
                         <Select label="Diplomados" name="diplomado" options={diplomadoOpciones} value={formData.diplomado} onChange={handleChange} required />

              
              <div className="md:col-span-2">
                <Input label="Correo Electrónico" type="email" name="correoElectronico" value={formData.correoElectronico} onChange={handleChange} required />
              </div>

              {/* 📊 SECCIÓN CORREGIDA: Renderizado dinámico de los Checkboxes con sus propiedades */}
              <div className="md:col-span-2 mt-2">
                <CheckboxGroup 
                  label="Nivel Académico"
                  name="materias"
                  options={nivelAcademicoOpciones}
                  values={formData.materias}
                  onChange={handleChange}
                  required={true}
                />
              </div>
            </div>

            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-100">
              <button
                type="submit"
                className="flex-1 rounded-2xl bg-slate-800 py-4 text-base font-bold text-white hover:bg-slate-900 cursor-pointer"
              >
                Enviar Datos a la Nube
              </button>

              <button
                type="button"
                onClick={procesarYDescargarConDiseño}
                className="flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 text-base font-bold text-white hover:scale-[1.01] transition-all cursor-pointer"
              >
                📥 Descargar Reporte General
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Personal
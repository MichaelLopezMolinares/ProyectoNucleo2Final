const grupoRepository = require('../repository/GrupoRepository');


async function crearGrupoService (codigo, semestre_academico, num_estudiantes, estado){
    return await grupoRepository.crearGrupoRepository(codigo, semestre_academico, num_estudiantes, estado);
}

async function consultarTodosService (){
    return await grupoRepository.consultarTodosRepository();
}

module.exports = { crearGrupoService, consultarTodosService };
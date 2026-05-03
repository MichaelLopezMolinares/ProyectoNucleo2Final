var DataTypes = require("sequelize").DataTypes;
var _asignatura = require("./asignatura");
var _aula = require("./aula");
var _grupo = require("../../../modules/agendamiento/repository/GrupoRepository");
var _habilidad = require("./habilidad");
var _habilidad_usuario = require("./habilidad_usuario");
var _horario = require("./horario");
var _horario_usuario = require("./horario_usuario");
var _programa_academico = require("./programa_academico");
var _rol = require("./rol");
var _sesion = require("./sesion");
var _tipo_aula = require("./tipo_aula");
var _tipoaula_asignatura = require("./tipoaula_asignatura");
var _usuario = require("./usuario");
var _usuario_grupo = require("./usuario_grupo");

function initModels(sequelize) {
  var asignatura = _asignatura(sequelize, DataTypes);
  var aula = _aula(sequelize, DataTypes);
  var grupo = _grupo(sequelize, DataTypes);
  var habilidad = _habilidad(sequelize, DataTypes);
  var habilidad_usuario = _habilidad_usuario(sequelize, DataTypes);
  var horario = _horario(sequelize, DataTypes);
  var horario_usuario = _horario_usuario(sequelize, DataTypes);
  var programa_academico = _programa_academico(sequelize, DataTypes);
  var rol = _rol(sequelize, DataTypes);
  var sesion = _sesion(sequelize, DataTypes);
  var tipo_aula = _tipo_aula(sequelize, DataTypes);
  var tipoaula_asignatura = _tipoaula_asignatura(sequelize, DataTypes);
  var usuario = _usuario(sequelize, DataTypes);
  var usuario_grupo = _usuario_grupo(sequelize, DataTypes);


  return {
    asignatura,
    aula,
    grupo,
    habilidad,
    habilidad_usuario,
    horario,
    horario_usuario,
    programa_academico,
    rol,
    sesion,
    tipo_aula,
    tipoaula_asignatura,
    usuario,
    usuario_grupo,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;

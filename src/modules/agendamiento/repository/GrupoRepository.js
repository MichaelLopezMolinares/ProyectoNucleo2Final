const { sequelize } = require('../../../shared/db/connection'); 
const { DataTypes } = require('sequelize');


function grupoORM(sequelize, DataTypes) {
  return sequelize.define('grupo', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true
    },
    codigo: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    semestre_academico: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    num_estudiantes: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    estado: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    asignatura_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'grupo',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "grupo_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};

const Grupo = grupoORM(sequelize, DataTypes);

async function crearGrupoRepository(codigo, semestre_academico, num_estudiantes, estado){
  const grupo = await Grupo.create(
  {
    codigo: codigo,
    semestre_academico: semestre_academico,
    num_estudiantes: num_estudiantes,
    estado: estado,
    asignatura_id: 1
  },
);



}

async function consultarTodosRepository(){
  const grupo = await Grupo.findAll();
  return grupo;

}

module.exports = { crearGrupoRepository, consultarTodosRepository };
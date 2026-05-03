const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('asignatura', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    sesiones_semanales: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    codigo: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    max_estudiantes: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    min_estudiantes: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    programa_academico_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'asignatura',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "asignatura_codigo_uk",
        unique: true,
        fields: [
          { name: "codigo" },
        ]
      },
      {
        name: "asignatura_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};



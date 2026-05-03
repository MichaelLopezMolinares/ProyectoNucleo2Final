const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tipoaula_asignatura', {
    tipo_aula_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    asignatura_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    }
  }, {
    sequelize,
    tableName: 'tipoaula_asignatura',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "tipoaula_asignatura_pk",
        unique: true,
        fields: [
          { name: "tipo_aula_id" },
          { name: "asignatura_id" },
        ]
      },
    ]
  });
};

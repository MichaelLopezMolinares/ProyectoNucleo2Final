const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('aula', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    bloque: {
      type: DataTypes.CHAR(1),
      allowNull: true
    },
    numero: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    capacidad_maxima: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    disponible: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    tipo_aula_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'aula',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "aula_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};

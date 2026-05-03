const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tipo_aula', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    descripcion: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'tipo_aula',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "tipo_aula_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};

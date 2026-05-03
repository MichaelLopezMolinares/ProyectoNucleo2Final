const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('habilidad', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    titulo: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    descripcion: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'habilidad',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "habilidad_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};

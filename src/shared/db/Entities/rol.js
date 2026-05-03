const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('rol', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    descripcion: {
      type: DataTypes.STRING(100),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'rol',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "rol_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};

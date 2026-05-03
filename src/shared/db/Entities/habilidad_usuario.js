const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('habilidad_usuario', {
    habilidad_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    }
  }, {
    sequelize,
    tableName: 'habilidad_usuario',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "habilidad_usuario_pk",
        unique: true,
        fields: [
          { name: "habilidad_id" },
          { name: "usuario_id" },
        ]
      },
    ]
  });
};

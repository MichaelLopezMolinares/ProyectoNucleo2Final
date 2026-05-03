const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('horario_usuario', {
    horario_id: {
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
    tableName: 'horario_usuario',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "horario_usuario_pk",
        unique: true,
        fields: [
          { name: "horario_id" },
          { name: "usuario_id" },
        ]
      },
    ]
  });
};

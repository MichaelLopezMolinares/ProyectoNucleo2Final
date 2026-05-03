const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('usuario_grupo', {
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    grupo_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    }
  }, {
    sequelize,
    tableName: 'usuario_grupo',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "usuario_grupo_pk",
        unique: true,
        fields: [
          { name: "usuario_id" },
          { name: "grupo_id" },
        ]
      },
    ]
  });
};

const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('sesion', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    estado: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    horario_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    grupo_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    aula_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'sesion',
    schema: 'horarios',
    timestamps: false,
    indexes: [
      {
        name: "sesion_pk",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};

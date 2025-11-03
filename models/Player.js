import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  currentScore: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  questionsAnswered: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  correctAnswers: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true
  },
  difficulty: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'players',
  timestamps: true
});

export default Player;

import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Question = sequelize.define('Question', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  questionText: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  difficulty: {
    type: DataTypes.ENUM('Easy', 'Medium', 'Hard'),
    allowNull: false
  },
  correctAnswer: {
    type: DataTypes.STRING,
    allowNull: false
  },
  option1: {
    type: DataTypes.STRING,
    allowNull: false
  },
  option2: {
    type: DataTypes.STRING,
    allowNull: false
  },
  option3: {
    type: DataTypes.STRING,
    allowNull: false
  },
  option4: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'questions',
  timestamps: true
});

export default Question;

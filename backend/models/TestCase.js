import { DataTypes } from 'sequelize';
import { define } from '../shared/database.js';

// 每条测试用例可能包含多个广播
export const TestCase = define('TestCase', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  desc: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
});

// 每条广播（关联 TestCase）
export const Broadcast = define('Broadcast', {
  event_time: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  component: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  receiver_permission: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  delayMs: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  // JSON 字段
  extra_types: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  extras: {
    type: DataTypes.JSON,
    allowNull: true,
  }
});

// 一对多关系
TestCase.hasMany(Broadcast, { as: 'broadcasts', foreignKey: 'testCaseId' });
Broadcast.belongsTo(TestCase, { foreignKey: 'testCaseId' });

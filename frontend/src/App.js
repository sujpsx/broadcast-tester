// 引入 React 相关的依赖
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 引入我们自己写的页面组件
import Home from './pages/Home';
import TestCaseManager from './pages/TestCaseManager';
import TestCaseRunner from './pages/TestCaseRunner';

function App() {
  // App 是整个前端应用的根组件
  return (
    // 使用 Router 组件提供前端路由功能
    <Router>
      {/* 定义不同路径对应的页面 */}
      <Routes>
        {/* "/" 路径展示主页 */}
        <Route path="/" element={<Home />} />
        {/* "/manage" 路径展示测试用例管理页面 */}
        <Route path="/manage" element={<TestCaseManager />} />
        {/* "/run" 路径展示测试用例执行页面 */}
        <Route path="/run" element={<TestCaseRunner />} />
      </Routes>
    </Router>
  );
}

// 导出这个组件，供 index.js 使用
export default App;

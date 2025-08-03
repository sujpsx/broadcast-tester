import React from 'react';
import { Link } from 'react-router-dom';

// 主页组件
function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>广播测试工具</h1>

      {/* 跳转到测试用例管理页 */}
      <div style={{ margin: '1rem' }}>
        <Link to="/manage">
          <button>测试用例管理</button>
        </Link>
      </div>

      {/* 跳转到测试用例执行页 */}
      <div style={{ margin: '1rem' }}>
        <Link to="/run">
          <button>执行测试用例</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;

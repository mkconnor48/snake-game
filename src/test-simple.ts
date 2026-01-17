console.log('测试脚本加载成功')

// 创建一个简单的按钮测试
document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app')
  if (app) {
    app.innerHTML = `
      <div style="
        background: rgba(255, 255, 255, 0.1);
        padding: 2rem;
        border-radius: 16px;
        text-align: center;
        font-family: 'Microsoft YaHei', sans-serif;
      ">
        <h1 style="
          font-size: 3rem;
          color: white;
          margin-bottom: 2rem;
        ">贪吃蛇游戏</h1>
        
        <div style="display: flex; flex-direction: column; gap: 1rem; align-items: center;">
          <button style="
            width: 250px;
            padding: 15px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 18px;
            cursor: pointer;
          " onclick="alert('开始游戏')">
            🎮 开始游戏
          </button>
          
          <button style="
            width: 250px;
            padding: 15px;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 18px;
            cursor: pointer;
          " onclick="alert('设置')">
            ⚙️ 游戏设置
          </button>
          
          <button style="
            width: 250px;
            padding: 15px;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 18px;
            cursor: pointer;
          " onclick="alert('皮肤定制')">
            🎨 皮肤定制
          </button>
          
          <button style="
            width: 250px;
            padding: 15px;
            background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 18px;
            cursor: pointer;
          " onclick="if(confirm('确定要退出吗？')) window.close()">
            🚪 退出游戏
          </button>
        </div>
      </div>
    `
  }
})

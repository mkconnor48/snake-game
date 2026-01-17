import { LitElement, html, css } from 'lit'

class MainMenu extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding: 2rem;
      font-family: 'Microsoft YaHei', sans-serif;
    }
    
    .card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 2rem;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      text-align: center;
    }
    
    .title {
      font-size: 3rem;
      font-weight: 700;
      color: white;
      margin-bottom: 2rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .menu-buttons {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
    }
    
    .btn {
      width: 250px;
      padding: 15px 24px;
      border: none;
      border-radius: 8px;
      font-size: 18px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    }
    
    .btn-secondary {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      box-shadow: 0 4px 15px rgba(240, 147, 251, 0.4);
    }
    
    .btn-danger {
      background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
      box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
    }
    
    .btn:hover {
      transform: translateY(-2px);
    }
    
    @media (max-width: 480px) {
      .btn {
        width: 200px;
        font-size: 16px;
        padding: 12px;
      }
    }
  `

  handleStartGame() {
    console.log('开始游戏')
    alert('开始游戏功能待实现')
  }

  handleSettings() {
    console.log('打开设置')
    alert('设置功能待实现')
  }

  handleCustomization() {
    console.log('打开皮肤定制')
    alert('皮肤定制功能待实现')
  }

  handleQuit() {
    if (confirm('确定要退出游戏吗？')) {
      console.log('退出游戏')
      window.close()
    }
  }

  render() {
    return html`
      <div class="card">
        <h1 class="title">贪吃蛇游戏</h1>
        
        <div class="menu-buttons">
          <button 
            class="btn btn-primary" 
            @click=${this.handleStartGame}
          >
            🎮 开始游戏
          </button>
          
          <button 
            class="btn btn-secondary" 
            @click=${this.handleSettings}
          >
            ⚙️ 游戏设置
          </button>
          
          <button 
            class="btn btn-secondary" 
            @click=${this.handleCustomization}
          >
            🎨 皮肤定制
          </button>
          
          <button 
            class="btn btn-danger" 
            @click=${this.handleQuit}
          >
            🚪 退出游戏
          </button>
        </div>
      </div>
    `
  }
}

customElements.define('main-menu-fixed', MainMenu)

// 挂载到 DOM
const app = document.getElementById('app')
if (app) {
  app.appendChild(document.createElement('main-menu-fixed'))
}

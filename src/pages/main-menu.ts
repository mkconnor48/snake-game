import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { MenuState } from '../types'
import style from '../assets/styles/global.css?inline'

@customElement('main-menu')
export class MainMenu extends LitElement {
  static styles = [style]

  private handleStartGame = () => {
    console.log('开始游戏')
    this.dispatchEvent(new CustomEvent('navigate', { 
      detail: { state: MenuState.GAME },
      bubbles: true 
    }))
  }

  private handleSettings = () => {
    console.log('打开设置')
    this.dispatchEvent(new CustomEvent('navigate', { 
      detail: { state: MenuState.SETTINGS },
      bubbles: true 
    }))
  }

  private handleCustomization = () => {
    console.log('打开皮肤定制')
    this.dispatchEvent(new CustomEvent('navigate', { 
      detail: { state: MenuState.CUSTOMIZATION },
      bubbles: true 
    }))
  }

  private handleQuit = () => {
    if (confirm('确定要退出游戏吗？')) {
      console.log('退出游戏')
      this.dispatchEvent(new CustomEvent('navigate', { 
        detail: { state: MenuState.QUIT },
        bubbles: true 
      }))
    }
  }

  render() {
    return html`
      <div class="card fade-in">
        <h1 class="title">贪吃蛇游戏</h1>
        
        <div class="menu-buttons">
          <button 
            class="btn btn-primary pulse" 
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
      
      <style>
        .menu-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }
        
        .btn {
          width: 250px;
          font-size: 18px;
          padding: 15px;
        }
        
        @media (max-width: 480px) {
          .btn {
            width: 200px;
            font-size: 16px;
            padding: 12px;
          }
        }
      </style>
    `
  }
}

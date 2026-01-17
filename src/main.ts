import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import './pages/main-menu-simple'

@customElement('snake-game')
export class SnakeGame extends LitElement {
  render() {
    return html`
      <main-menu-simple></main-menu-simple>
    `
  }
}

// 注册自定义元素并挂载到 DOM
customElements.define('snake-game', SnakeGame)

const app = document.createElement('snake-game')
document.getElementById('app')?.appendChild(app)

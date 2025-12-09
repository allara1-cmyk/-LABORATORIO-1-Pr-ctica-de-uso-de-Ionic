// Template HTML con estilos, estructura y bindings simples
const template = document.createElement("template");
template.innerHTML = `
  <style>
    .box {
      padding: 16px;
      background: #3880ff;
      color: #ffffff;
      border-radius: 10px;
      font-family: Arial, sans-serif;
      text-align: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.18);
    }

    h3 {
      margin: 0 0 8px 0;
      font-size: 1.2rem;
    }

    button {
      margin-top: 10px;
      padding: 8px 14px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      font-weight: bold;
    }
  </style>

  <div class="box">
    <h3 id="titulo"></h3>
    <p id="descripcion"></p>
    <p>Clicks: <strong id="contador">0</strong></p>
    <button>Click aquí</button>
  </div>
`;

// 2. Definición del Custom Element
class SaludoAnderson extends HTMLElement {
  constructor() {
    super();

    // Activar Shadow DOM
    this.attachShadow({ mode: "open" });

    // Clonar el contenido del template dentro del shadowRoot
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    // Referencias a elementos internos del Shadow DOM
    this.$titulo = this.shadowRoot.querySelector("#titulo");
    this.$descripcion = this.shadowRoot.querySelector("#descripcion");
    this.$contador = this.shadowRoot.querySelector("#contador");
    this.$boton = this.shadowRoot.querySelector("button");

    // Estado interno
    this._clicks = 0;
  }

  static get observedAttributes() {
    return ["mensaje"];
  }

  attributeChangedCallback(nombre, oldValue, newValue) {
    if (nombre === "mensaje") {
      this.$descripcion.textContent = newValue;
    }
  }

  connectedCallback() {
    this.$titulo.textContent = "Componente Web de Anderson";

    const msg = this.getAttribute("mensaje") || "Mensaje desde componente.";
    this.$descripcion.textContent = msg;

    this.$boton.addEventListener("click", () => {
      this._clicks++;
      this.$contador.textContent = this._clicks.toString();
    });
  }
}

// Registrar Custom Element
customElements.define("hello-anderson", SaludoAnderson);

class DOMLikeElement {
  constructor(name) {
    this.name = name;
    this.listeners = {};
  }

  addEventListener(eventName, listener) {
    if (!this.listeners[eventName]) {
      this.listeners[eventName] = [];
    }
    this.listeners[eventName].push(listener);
  }

  dispatchEvent(eventName) {
    const listeners = this.listeners[eventName] || [];
    listeners.forEach((listener) => listener({ type: eventName, target: this }));
  }
}

const button = new DOMLikeElement("submit-button");

button.addEventListener("click", (event) => {
  console.log(`${event.target.name} received a ${event.type} event`);
});

console.log("Before setTimeout");
setTimeout(() => console.log("setTimeout callback"), 1000);
setImmediate(() => console.log("setImmediate callback"));
process.nextTick(() => console.log("process.nextTick callback"));

button.dispatchEvent("click");
console.log("After dispatchEvent");

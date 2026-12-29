const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

emitter.on("exit", () => {
  console.log("The application is exiting.");
});

emitter.emit("greet", "Om");
emitter.emit("exit");

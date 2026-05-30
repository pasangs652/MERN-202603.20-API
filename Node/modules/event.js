/* event will take object which is class object which is written in capital lettter. Below events modeule will take object which is Event. After creating object & based on that object we can decide what to do with event- whether to listen to event or to emit/ trigger event. */

import Event from "events";

const eventEmitter = new Event(); // new Event is an object

eventEmitter.on("greet", () => { // registering an event listener
  console.log("Hello, world!");
});

eventEmitter.emit("greet"); // emitting/ trigger an event
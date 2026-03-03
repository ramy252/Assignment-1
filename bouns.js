function createCounter(init) {
  let current = init;
  return {
    increment() {
      current++;
      return current;
    },
    decrement() {
      current--;
      return current;
    },
    reset() {
      current = init;
      return current;
    },
  };
}
const counter = createCounter(5);
console.log(counter);
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.reset());

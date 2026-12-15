// React reads a promise at once when the promise itself carries its answer. Without that the first
// read always shows the empty fallback, and React then keeps the fallback on screen for 300 ms.
const readable = <Value>(promise: Promise<Value>) => {
  promise.then(
    (value) => void Object.assign(promise, { status: 'fulfilled', value }),
    (reason) => void Object.assign(promise, { status: 'rejected', reason })
  );
  return promise;
};

/** Loads each name once and keeps its promise, because use() needs the same one on every render. */
export const once = <Value>(load: (name: string) => Promise<Value>) => {
  const started = new Map<string, Promise<Value>>();

  return (name: string) => {
    const running = started.get(name);
    if (running) return running;

    const first = readable(load(name));
    started.set(name, first);
    return first;
  };
};

const readable = <Value>(promise: Promise<Value>) => {
  promise.then(
    (value) => void Object.assign(promise, { status: 'fulfilled', value }),
    (reason) => void Object.assign(promise, { status: 'rejected', reason })
  );
  return promise;
};

const isHere = (promise: object = {}) => 'status' in promise && promise.status === 'fulfilled';

export const once = <Value>(load: (name: string) => Promise<Value>) => {
  const started = new Map<string, Promise<Value>>();

  const start = (name: string) => {
    const running = started.get(name);
    if (running) return running;

    const first = readable(load(name));
    started.set(name, first);
    return first;
  };

  return Object.assign(start, { isReady: (name: string) => isHere(started.get(name)) });
};

import { log } from "../controllers/Logger.js";
function promiseMemoizer(promiseCallback, params = {}) {
  const {
    cacheResult = false
  } = params;
  let promise = void 0;
  const wrapped = () => {
    if (!promise) {
      promise = new Promise((resolve, reject) => {
        promiseCallback().then((data) => {
          if (!cacheResult) {
            promise = void 0;
          }
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
      });
    }
    return promise;
  };
  wrapped.clearCache = () => {
    promise = void 0;
  };
  return wrapped;
}
const toResultObject = async (promise) => {
  const _promise = promise ? promise : new Promise((resolve) => resolve());
  try {
    const result = await _promise;
    return { success: true, result };
  } catch (error) {
    return { success: false, error };
  }
};
const promiseAll = async (promises) => {
  return Promise.all(promises.map(toResultObject)).then((values) => {
    for (let i = 0; i < values.length; ++i) {
      if (!values[i].success) {
        log.error("PROMISE_ERROR", values[i].error);
      }
    }
  }).catch((error) => log.error("PROMISE_ERROR", error));
};
const loadStartData = (store) => {
  return [];
};
export {
  loadStartData,
  promiseAll,
  promiseMemoizer
};
//# sourceMappingURL=promiseHelpers.js.map

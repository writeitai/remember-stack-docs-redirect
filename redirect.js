(() => {
  "use strict";

  const legacy = window.location;
  const destination =
    "https://docs.remember.dev" +
    legacy.pathname +
    legacy.search +
    legacy.hash;
  window.location.replace(destination);
})();

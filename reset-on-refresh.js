(function () {
  const navigationEntries = performance.getEntriesByType
    ? performance.getEntriesByType("navigation")
    : [];
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const isReload =
    (navigationEntries[0] && navigationEntries[0].type === "reload") ||
    (performance.navigation && performance.navigation.type === 1);

  if (isReload && currentPage !== "index.html") {
    location.replace("index.html");
  }
})();

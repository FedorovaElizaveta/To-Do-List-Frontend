export const handleGetQuery = (paramName: string) => {
  const params = new URLSearchParams(window.location.search);
  const param = params.get(paramName);
  return param;
};

export const handleSetQuery = (name: string, value: string) => {
  const params = new URLSearchParams(window.location.search);
  params.set(name, value);
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}?${params}`,
  );
};

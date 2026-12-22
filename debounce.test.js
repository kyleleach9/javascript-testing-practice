const debounce = (fn, ms) => {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
};
test("debounce calls once", () => {
  jest.useFakeTimers();
  const fn = jest.fn();
  const d = debounce(fn, 100);
  d(); d(); d();
  jest.advanceTimersByTime(100);
  expect(fn).toHaveBeenCalledTimes(1);
});

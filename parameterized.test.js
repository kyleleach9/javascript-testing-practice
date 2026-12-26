test.each([1, 2, 3])("square of %i", (n) => {
  expect(n * n).toBeGreaterThan(0);
});

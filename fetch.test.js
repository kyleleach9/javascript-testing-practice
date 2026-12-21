global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve({ id: 1 }) }));
test("fetch mock", async () => {
  const res = await fetch("/api");
  const data = await res.json();
  expect(data.id).toBe(1);
});

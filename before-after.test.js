let users;
beforeEach(() => { users = [{ id: 1 }]; });
afterEach(() => { users = null; });
test("users initialized", () => {
  expect(users).toHaveLength(1);
});

const api = { getUser: jest.fn().mockResolvedValue({ id: 1, name: "Alice" }) };
test("mock user", async () => {
  const user = await api.getUser();
  expect(user.name).toBe("Alice");
});

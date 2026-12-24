test("resolves value", async () => {
  await expect(Promise.resolve("ok")).resolves.toBe("ok");
});
test("rejects error", async () => {
  await expect(Promise.reject(new Error("bad"))).rejects.toThrow("bad");
});

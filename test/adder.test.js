const Adder = artifacts.require("Adder");

contract("Adder", () => {
  it("stores the sum of two numbers", async () => {
    const adder = await Adder.new();
    await adder.add(2, 3);
    assert.equal((await adder.result()).toString(), "5");
  });
});

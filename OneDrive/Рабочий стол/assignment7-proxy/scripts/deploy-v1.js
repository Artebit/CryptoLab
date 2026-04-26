const { ethers, upgrades } = require("hardhat");

async function main() {
  const MyTokenV1 = await ethers.getContractFactory("MyTokenV1");

  const initialSupply = ethers.utils.parseEther("1000000");

  const proxy = await upgrades.deployProxy(
    MyTokenV1,
    [initialSupply],
    { initializer: "initialize" }
  );

  await proxy.deployed();

  console.log("Proxy deployed to:", proxy.address);
  console.log("Token name:", await proxy.name());
  console.log("Token symbol:", await proxy.symbol());
  console.log("Total supply:", ethers.utils.formatEther(await proxy.totalSupply()));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
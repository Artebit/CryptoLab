const { ethers, upgrades } = require("hardhat");

const PROXY_ADDRESS = "0x389435C223F7dfEFCCd939a1CfF76f29eC74df87";

async function main() {
  const MyTokenV2 = await ethers.getContractFactory("MyTokenV2");

  console.log("Upgrading...");

  const upgraded = await upgrades.upgradeProxy(PROXY_ADDRESS, MyTokenV2);

  console.log("Upgraded proxy address:", upgraded.address);

  console.log("Token name:", await upgraded.name());
  console.log("Version:", await upgraded.version());
  console.log("Total supply:", ethers.utils.formatEther(await upgraded.totalSupply()));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
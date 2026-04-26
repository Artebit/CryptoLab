const { ethers } = require("hardhat");

const PROXY_ADDRESS = "0x389435C223F7dfEFCCd939a1CfF76f29eC74df87";
const RECEIVER = "0x1D2C82bf8eD94C52Ca3Ae7C89eF2C543D0997E94";

async function main() {
  const [owner] = await ethers.getSigners();

  const token = await ethers.getContractAt("MyTokenV1", PROXY_ADDRESS);

  console.log("Owner:", owner.address);
  console.log("Owner balance before:", ethers.utils.formatEther(await token.balanceOf(owner.address)));

  const mintTx = await token.mint(owner.address, ethers.utils.parseEther("500"));
  await mintTx.wait();
  console.log("Mint tx:", mintTx.hash);

  const transferTx = await token.transfer(RECEIVER, ethers.utils.parseEther("100"));
  await transferTx.wait();
  console.log("Transfer tx:", transferTx.hash);

  console.log("Owner balance after:", ethers.utils.formatEther(await token.balanceOf(owner.address)));
  console.log("Receiver balance:", ethers.utils.formatEther(await token.balanceOf(RECEIVER)));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
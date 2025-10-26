const {ethers} = require('ethers');
const URL = `https://eth-sepolia.g.alchemy.com/v2/2lz3sXB2kQhI6ISnxClMkEXSEPP2QxUr`
const  provider = new ethers.JsonRpcProvider(URL);

const main = async () => {
    const blocknumber = await provider.getBlockNumber();
    console.log("Block_Address:"+blocknumber);

    const balance = await provider.getBalance(`0x78482f32171E394A66dB55b4Af504D9f2C984d2F`)
    console.log(`Balance: ${ethers.formatUnits(balance,18)}`);
}
main();
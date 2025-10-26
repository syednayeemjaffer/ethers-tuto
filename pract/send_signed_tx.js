const { ethers } = require("ethers");
const { promptForKey } = require("./helper/promt");

const URL = "https://eth-sepolia.g.alchemy.com/v2/2lz3sXB2kQhI6ISnxClMkEXSEPP2QxUr";
const provider = new ethers.JsonRpcProvider(URL);

const main = async () => {
  const privateKey = await promptForKey();
  const wallet = new ethers.Wallet(privateKey, provider);

  const senderAddress = wallet.address;
  const receiverAddress = "0xdbaC7D48916667138eE37f75f41A724AD9b3F775";

  const senderBalanceBefore = await provider.getBalance(senderAddress);
  const receiverBalanceBefore = await provider.getBalance(receiverAddress);

  console.log(`Sender Address: ${senderAddress}`);
  console.log(`  Balance before: ${ethers.formatEther(senderBalanceBefore)} ETH`);
  console.log(`Receiver Address: ${receiverAddress}`);
  console.log(`  Balance before: ${ethers.formatEther(receiverBalanceBefore)} ETH`);

  console.log("\n⏳ Sending transaction...");
  const tx = await wallet.sendTransaction({
    to: receiverAddress,
    value: ethers.parseUnits("0.1", 18),
  });

  const result = await tx.wait(); 
  console.log("✅ Transaction confirmed!");
  console.log(`Tx Hash: ${tx.hash}\n`);
  console.log(`Transaction Result: ${result}`)

  const senderBalanceAfter = await provider.getBalance(senderAddress);
  const receiverBalanceAfter = await provider.getBalance(receiverAddress);

  console.log(`Sender Address: ${senderAddress}`);
  console.log(`  Balance after: ${ethers.formatEther(senderBalanceAfter)} ETH`);
  console.log(`Receiver Address: ${receiverAddress}`);
  console.log(`  Balance after: ${ethers.formatEther(receiverBalanceAfter)} ETH`);
};

main().catch((err) => console.error("❌ Error:", err.message));



// import React, { FormEvent, useState } from "react";
// import { ethers } from "ethers";
// import { ABI, bytecode } from "./contract/ContractInfo";

// declare global {
//   interface Window {
//     ethereum?: any;
//   }
// }

// interface ParameterInt {
//   supply: number;
//   name: string;
//   symbol: string;
// }

// const DeployContract = () => {
//   const [input, setInput] = useState<ParameterInt>({
//     supply: 100,
//     name: "Token",
//     symbol: "TT",
//   });
//   const [address, setAddress] = useState<string>("");
//   const [isDeploying, setIsDeploying] = useState<boolean>(false);

//   const connectWallet = async (): Promise<ethers.JsonRpcSigner | null> => {
//     if (!window.ethereum) {
//       alert("MetaMask is not installed");
//       return null;
//     }

//     try {
//       await window.ethereum.request({ method: "eth_requestAccounts" });
//       const provider = new ethers.BrowserProvider(window.ethereum);
//       const signer = await provider.getSigner();
//       const walletAddress = await signer.getAddress();
//       console.log("Connected wallet:", walletAddress);
//       return signer;
//     } catch (err: any) {
//       console.error("MetaMask connection error:", err);
//       alert("Failed to connect MetaMask. Check console for details.");
//       return null;
//     }
//   };

//   const inputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setInput((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const deployContract = async (e: FormEvent) => {
//     e.preventDefault();
//     setIsDeploying(true);

//     try {
//       const signer = await connectWallet();
//       if (!signer) return;

//       const factory = new ethers.ContractFactory(ABI, bytecode, signer);

//       const contract = await factory.deploy(
//         input.name,
//         input.symbol,
//         BigInt(input.supply)
//       );

//       console.log("Deploying contract...");
//       await contract.waitForDeployment();

//       const contractAddress = await contract.getAddress();
//       console.log("Contract deployed at:", contractAddress);
//       setAddress(contractAddress);
//     } catch (err: any) {
//       console.error("Deployment failed:", err);
//       alert(`Deployment failed: ${err.message}`);
//     } finally {
//       setIsDeploying(false);
//     }
//   };

//   return (
//     <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h1>Deploy ERC20 Token</h1>
//       <form
//         onSubmit={deployContract}
//         style={{ display: "flex", flexDirection: "column", maxWidth: "300px" }}
//       >
//         <input
//           type="number"
//           placeholder="Initial supply"
//           name="supply"
//           value={input.supply}
//           onChange={inputHandler}
//           style={{ marginBottom: "1rem", padding: "0.5rem" }}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Token name"
//           name="name"
//           value={input.name}
//           onChange={inputHandler}
//           style={{ marginBottom: "1rem", padding: "0.5rem" }}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Token symbol"
//           name="symbol"
//           value={input.symbol}
//           onChange={inputHandler}
//           style={{ marginBottom: "1rem", padding: "0.5rem" }}
//           required
//         />
//         <button
//           type="submit"
//           disabled={isDeploying}
//           style={{ padding: "0.5rem" }}
//         >
//           {isDeploying ? "Deploying..." : "Deploy Contract"}
//         </button>
//       </form>
//       {address && (
//         <h3 style={{ marginTop: "1rem" }}>Contract Address: {address}</h3>
//       )}
//     </div>
//   );
// };

// export default DeployContract;

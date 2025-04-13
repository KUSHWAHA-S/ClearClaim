const { ethers } = require("ethers");
const contractABI = require("./ContentOwnership.json"); // ABI from Hardhat artifacts
const contractAddress = process.env.CONTRACT_ADDRESS;

const provider = new ethers.providers.InfuraProvider("rinkeby", process.env.INFURA_PROJECT_ID);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contract = new ethers.Contract(contractAddress, contractABI.abi, wallet);

const registerContent = async (contentHash) => {
    return await contract.registerContent(contentHash);
};

const verifyContent = async (contentHash) => {
    return await contract.verifyContent(contentHash);
};

module.exports = { registerContent, verifyContent };


// to interact with the smart contract:

// Add Contract ABI and Address:

// In the server folder, create a new folder for blockchain utilities (e.g., blockchain).
// Copy the compiled contract ABI (from blockchain/artifacts/contracts/ContentOwnership.json) to this folder.
// Add the deployed contract address to an environment variable, e.g., in .env
//    CONTRACT_ADDRESS=your_deployed_contract_address

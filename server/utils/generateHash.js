const CryptoJS = require("crypto-js");

const generateHash = (fileBuffer) => {
  const hash = CryptoJS.SHA256(CryptoJS.lib.WordArray.create(fileBuffer));
  return hash.toString(CryptoJS.enc.Base64);  // Return Base64 encoded hash
};

module.exports = generateHash;
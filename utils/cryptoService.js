const CryptoJS = require('crypto-js')

function createKey(site, username) {
  return CryptoJS.SHA256(site + username + process.env.SUPERSECRET).toString()
}

function encryptUsername(username) {
  return CryptoJS.AES.encrypt(username, process.env.SUPERSECRET).toString()
}

function decryptUsername(encUser) {
  return CryptoJS.AES.decrypt(encUser, process.env.SUPERSECRET).toString(CryptoJS.enc.Utf8)
}

function encryptPassword(password, site, username) {
  const key = createKey(site, username)
  return CryptoJS.AES.encrypt(password, key).toString()
}

function decryptPassword(encPass, site, username) {
  const key = createKey(site, username)
  return CryptoJS.AES.decrypt(encPass, key).toString(CryptoJS.enc.Utf8)
}
module.exports = {encryptUsername,decryptUsername,encryptPassword,decryptPassword}

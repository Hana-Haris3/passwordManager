const CryptoJS = require('crypto-js')

function createKey(site, username) {
	return CryptoJS.SHA256(site + username + process.env.SUPERSECRET).toString()
}
module.exports = { createKey }
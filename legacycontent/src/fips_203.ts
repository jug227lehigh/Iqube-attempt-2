//dave// //This script will use fips_203 protocol for icube encrpyption//
//license MIT//
const crypto = require('crypto');
const reconfiguredData = require('./reconfigured_data.json');

const encryptData = (data) => {
    const algorithm = 'aes-256-cbc';
    const key = crypto.randomBytes(32);
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv);
    let encrypted = cipher.update(JSON.stringify(data));
    encrypted = Buffer.concat([encrypted, cipher.final()]);

    return {
        iv: iv.toString('hex'),
        encryptedData: encrypted.toString('hex'),
        key: key.toString('hex')
    };
};

const encryptedData = encryptData(reconfiguredData);
fs.writeFileSync('encrypted_data.json', JSON.stringify(encryptedData, null, 2));
console.log('Data encrypted and saved to encrypted_data.json');

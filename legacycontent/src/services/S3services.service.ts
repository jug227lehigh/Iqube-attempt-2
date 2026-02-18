import AWS from "aws-sdk";
import fs from "fs";
import EncryptionModule from "./Encryption.service";

// Configure AWS
AWS.config.update({
 accessKeyId: process.env.AWS_ACCESS_KEY_ID,
 secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
 region: process.env.AWS_REGION,
});

const s3 = new AWS.S3();

class S3Services {
 uploadJsonToS3 = async (filePath, bucketName, fileName) => {
  try {
   const fileContent = fs.readFileSync(filePath);

   const params = {
    Bucket: bucketName,
    Key: fileName,
    Body: fileContent,
    ContentType: "application/json",
   };

   // Upload file
   const data = await s3.upload(params).promise();
   console.log(`File uploaded successfully. ${data.Location}`);
   return data.Location;
  } catch (err) {
   console.error("Error", err);
   throw err;
  }
 };

 uploadEncryptedJsonToS3 = async (
  data,
  bucketName,
  publicAddress,
  fileName,
 ) => {
  try {
   const encryptedData = EncryptionModule.Encrypt(data);

   // Include the public address in the S3 object key
   const key = `${publicAddress}/${fileName}`;

   const params = {
    Bucket: bucketName,
    Key: key,
    Body: JSON.stringify(encryptedData),
    ContentType: "application/json",
   };

   const uploadResult = await s3.upload(params).promise();
   console.log(`File uploaded successfully. ${uploadResult.Location}`);
   return { fileUrl: uploadResult.Location, key: encryptedData };
  } catch (err) {
   console.error("Error", err);
   throw err;
  }
 };
}

export default S3Services;

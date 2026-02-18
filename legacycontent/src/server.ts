import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import crypto from "crypto";
import cors from "cors";
import { config } from "dotenv";
import path from "path";
import S3Services from "../src/services/S3services.service";

// routes
import FioRoutes from "./server/components/fio/fio.routes";
// import generateData from "generateData.js";
// import FioPack from "../fio-sdk.js";
// import MetaKeepService from "../services/MetaKeep.service.js";
// import uploadJsonToS3, {
//  uploadEncryptedJsonToS3,
// } from "../services/S3services.js";
// import AWS from "aws-sdk";

config({
 path: path.join(process.cwd(), `.env`),
});

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (!process.env.FIO_API_TOKEN) {
 console.log("FIO_API_TOKEN environment variable not set.");
 process.exit(1);
}

if (!process.env.FIO_REFERRAL_CODE) {
 console.log("FIO_REFERRAL_CODE environment variable not set.");
 process.exit(1);
}

app.use("/fio", FioRoutes);

// const encryptData = (data) => {
//  try {
//   const algorithm = "aes-256-cbc";
//   const key = crypto.randomBytes(32);
//   const iv = crypto.randomBytes(16);

//   const cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv);
//   let encrypted = cipher.update(JSON.stringify(data));
//   encrypted = Buffer.concat([encrypted, cipher.final()]);

//   return {
//    iv: iv.toString("hex"),
//    encryptedData: encrypted.toString("hex"),
//    key: key.toString("hex"),
//   };
//  } catch (error) {
//   console.log(error);
//  }
// };

// app.get("/create-new-address", async (req, res) => {
//  try {
//   let newAccount = FioPack.CreateFioAccount();
//   // however, we must fund new wallets.
//   // ask about how we intend to do this, i.e. if we are going this route.
//   let { privateKey, wallet } = newAccount;
//   res.send("200");
//  } catch (error) {
//   console.log(error);
//  }
// });

// app.post("/signup", async (req, res) => {
//  const { userName } = req.body;
//  console.log(req.body);
//  if (!userName) {
//   return res
//    .status(400)
//    .json({ message: "You must provide a username.", success: false });
//  }

//  try {
//   const init = new FioPack("https://test.fio.eosusa.io/v1/");
//   const { wallet } = await init.CreateFioAccount();
//   const response = await init.RegisterAddress(`${userName}@regtest`, wallet);
//   res.status(200).json({
//    message: "FIO address registered successfully.",
//    response,
//    success: true,
//   });
//  } catch (error) {
//   res.status(500).json({
//    message: `Error registering FIO address: ${error.message}`,
//    success: false,
//   });
//  }
// });

// app.post("/manage-cube", async (req, res) => {
//  const { fioAddress, publicKey } = req.body;
//  // Authenticate user with FIO address (assuming the FIO address is registered)
//  // Generate, reconfigure, and encrypt data cubes
//  const data = generateData(5);
//  const encryptedData = encryptData(data);

//  if (!fs.existsSync("./data")) {
//   fs.mkdirSync("./data");
//  }

//  fs.writeFileSync(
//   `./data/${fioAddress}.json`,
//   JSON.stringify(encryptedData, null, 2),
//  );
//  res.status(200).send("Data cube managed and encrypted successfully.");
// });

// app.get("/create-metakeep-add", async (req, res) => {
//  try {
//   let useMetaKeep = await MetaKeepService.CreateWallet();
//   console.log(useMetaKeep);
//   res.status(200).json({ status: true, message: "Account Created" });
//  } catch (error) {
//   console.log(error);
//   res.status(400).json({ error });
//  }
// });

// app.post("/upload-json", async (req, res) => {
//  try {
//   const filePath = "data.json";
//   const bucketName = process.env.S3_BUCKET_NAME;
//   const fileName = `data-${Date.now()}.json`; // might assign a more unique title here.

//   const fileUrl = await uploadJsonToS3(filePath, bucketName, fileName);

//   res.json({
//    message: "JSON file uploaded successfully",
//    fileUrl,
//   });
//  } catch (error) {
//   console.error("Error uploading file:", error);
//   res.status(500).json({ error: "Failed to upload file" });
//  }
// });

app.post("/upload-encrypted-json", async (req, res) => {
 try {
  const data = req.body.data; // Assume this is the data to be encrypted and uploaded
  const bucketName = process.env.S3_BUCKET_NAME;
  const publicAddress = req.body.fioAddress;
  const fileName = `encrypted-data-${Date.now()}.json`;

  const s3 = new S3Services();
  const { fileUrl, key } = await s3.uploadEncryptedJsonToS3(
   data,
   bucketName,
   publicAddress,
   fileName,
  );

  res.json({
   message: "Encrypted JSON file uploaded successfully",
   fileUrl: fileUrl,
   encryptionKey: key,
  });
 } catch (error) {
  console.error("Error uploading file:", error);
  res.status(500).json({ error: "Failed to upload file" });
 }
});

// app.get("/list-files/:publicAddress", async (req, res) => {
//  const params = {
//   Bucket: process.env.S3_BUCKET_NAME,
//   Prefix: `${req.params.publicAddress}/`,
//  };

//  try {
//   const data = await s3.listObjectsV2(params).promise();
//   const files = data.Contents.map((file) => ({
//    name: file.Key.split("/").pop(),
//    size: file.Size,
//    lastModified: file.LastModified,
//   }));
//   res.json(files);
//  } catch (error) {
//   console.error("Error listing files:", error);
//   res.status(500).json({ error: "Failed to list files" });
//  }
// });

// app.get("/get-json/:fileName", async (req, res) => {
//  AWS.config.update({
//   accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//   secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//   region: process.env.AWS_REGION,
//  });

//  const s3 = new AWS.S3();
//  const params = {
//   Bucket: process.env.S3_BUCKET_NAME,
//   Key: req.params.fileName,
//  };

//  try {
//   const data = await s3.getObject(params).promise();
//   const jsonContent = JSON.parse(data.Body.toString());
//   res.json(jsonContent);
//  } catch (error) {
//   console.error("Error retrieving file:", error);
//   res.status(500).json({ error: "Failed to retrieve file" });
//  }
// });

app.listen(3000, () => {
 console.log("Running Server");
 console.log("Server is running on port 3000");
});

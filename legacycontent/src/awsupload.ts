//dave// //This script assigns data to an AWS container//
//license MIT //
import AWS from 'aws-sdk'
import fs from 'fs'

AWS.config.update({ region: 'us-east-1' })

const s3 = new AWS.S3()
const bucketName = 'iqubeproto'
const fileName = 'data.json'

const uploadFile = () => {
  const fileContent = fs.readFileSync(fileName)

  const params = {
    Bucket: bucketName,
    Key: fileName,
    Body: fileContent,
    ContentType: 'application/json',
  }

  s3.upload(params, (err, data) => {
    if (err) {
      throw err
    }
    console.log(`File uploaded successfully. ${data.Location}`)
  })
}

uploadFile()

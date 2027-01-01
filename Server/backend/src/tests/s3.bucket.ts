import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: "us-east-1", // Required by SDK, ignored by SeaweedFS
  endpoint: "http://localhost:8333",
  forcePathStyle: true, // Crucial for SeaweedFS
  credentials: {
    accessKeyId: "purple_local_key",
    secretAccessKey: "purple_local_secret",
  },
});

export async function testSeaweed() {
  // 1. Upload
  await s3.send(
    new PutObjectCommand({
      Bucket: "my-bucket",
      Key: "hello.txt",
      Body: "SeaweedFS is working!",
      ContentType: "text/plain",
    })
  );
  console.log("Upload successful!");

  // 2. Read back
  const response = await s3.send(
    new GetObjectCommand({
      Bucket: "my-bucket",
      Key: "hello.txt",
    })
  );
  const text = await response.Body?.transformToString();
  console.log("Downloaded content:", text);
}

testSeaweed();

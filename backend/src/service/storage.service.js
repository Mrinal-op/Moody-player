

var ImageKit = require("imagekit");
var mogoose = require('mongoose');

var imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

function uploadFile(file) {
  return new Promise((resolve, reject) => {
    imagekit.upload(
      {
        file: file.buffer,
        fileName: ( new mogoose.Types.ObjectId()).toString(),
        folder:"Mrinal-Op"
      },
      (error, result) => {
        if (error) {
          console.error("ImageKit upload error:", error);
          reject(error);
        } else {
          console.log("Upload successful:", result);
          resolve(result);
        }
      }
    );
  });
}

module.exports = uploadFile;
const multer = require("multer");
const fs = require("fs");

function handleImgUpload(path) {

    // Create directory if it doesn't exist
    fs.mkdirSync(path, { recursive: true });

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, path);
        },

        filename: function (req, file, cb) {
            cb(null, file.originalname);
        },
    });

    const upload = multer({ storage: storage });

    return upload;
}

module.exports = handleImgUpload;
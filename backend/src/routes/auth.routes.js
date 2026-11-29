const express = require('express')
const {handleUserRegistration,handleUserLogin,handleUserLogout} = require('../controllers/auth.controllers')
const handleImgUpload = require('../services/multer')

const os = require('os');
const path = require('path');

const uploadDir = path.join(os.tmpdir(), 'ecommerce-uploads');

const upload = handleImgUpload(uploadDir);


const router = express.Router()

router.post('/register',upload.single('img'), handleUserRegistration)
router.post('/login', handleUserLogin)
router.post('/logout', handleUserLogout)


module.exports = router
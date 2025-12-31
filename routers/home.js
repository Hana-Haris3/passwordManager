const { home, getPasswordPage, postPasswordPage, viewPassword, deletePassword, editPassword, postEditPassword } = require('../controllers/home')
const express=require('express')
const router=express.Router()

router
.route('/')
.get(home)

router
.route('/password')
.get(getPasswordPage)
.post(postPasswordPage)

router
.route('/viewpassword')
.get(viewPassword)

router
.route('/deletepassword/:id')
.post(deletePassword)

router
.route('/editpassword/:id')
.get(editPassword)
.post(postEditPassword)

module.exports=router
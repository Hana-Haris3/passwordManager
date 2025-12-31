const passwordd=require('../models/password')
const cryptoo = require('../utils/cryptoService')


exports.home=(req,res)=>{
    return res.render('home')
}
exports.getPasswordPage=(req,res)=>{
    return res.render('passwordhome')
}
exports.postPasswordPage = async (req, res) => {
  const { sitename, username, password } = req.body
  const encryptuser = cryptoo.encryptUsername(username)
  const encryptpassword = cryptoo.encryptPassword(password, sitename, username)

  await passwordd.create({
    id: Date.now(),
    siteName: sitename,
    username: encryptuser,
    password: encryptpassword,
  })

  res.redirect('viewpassword')
}

exports.viewPassword = async (req, res) => {
  const data = await passwordd.find()
  const decrypted = data.map(i => {
    try {
      const username = cryptoo.decryptUsername(i.username)
      const password = cryptoo.decryptPassword(i.password, i.siteName, username)
      return {
        id: i.id,
        siteName: i.siteName,
        username: username,
        password: password
      }
    } catch (error){
      console.log(error)
    }
  })
  res.render('viewpassword', { passwords: decrypted })
}

exports.deletePassword=async(req,res)=>{
    const{id}=req.params
    await passwordd.deleteOne({ id: id })
    return res.redirect('/home/viewpassword')
}

exports.editPassword = async (req, res) => {
  const { id } = req.params
  const data = await passwordd.findOne({ id })

  const username = cryptoo.decryptUsername(data.username)
  const password = cryptoo.decryptPassword(data.password, data.siteName, username)

  res.render('editpassword', {
    passwordItem: {
      id: data.id,
      siteName: data.siteName,
      username: username,
      password: password
    }
  })
}


exports.postEditPassword = async (req, res) => {
  const { id, sitename, username, password } = req.body
  const encryptuser = cryptoo.encryptUsername(username)
  const encryptpassword = cryptoo.encryptPassword(password, sitename, username)

  await passwordd.updateOne(
    { id },
    {
      siteName: sitename,
      username: encryptuser,
      password: encryptpassword,
    }
  )
  res.redirect('/home/viewpassword')
}

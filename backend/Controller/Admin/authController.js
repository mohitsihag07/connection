const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../../models')

module.exports = {
  login: async (req, res) => {
    try {
      let { email, password } = req.body;
 
      let user = await db.users.findOne({
        where: { email },
        raw: true,
        nest: true,
      });
 
      if (!user) {
        return res.status(404).json("user dosen't exist");
      }
 
      let match = bcrypt.compareSync(password, user.password);
      if (!match) {
        return res.status(401).json("Incorrect Password");
      }
 
      const token = jwt.sign({ userId: user.id }, "asdfghjkl", {
        expiresIn: "2d",
      });
 
      user.token = token;
      return res.status(200).json(user);
    } catch (error) {
      return res.status(500).json(error);
    }
  },
 
 
  signUp: async (req, res) => {
    try {
      let user = await db.users.findOne({
        where: { email:req.body.email},
        raw: true,
        nest: true,
      });
 
      if (user) {
        return res.status(404).json("email already registered");
      }
 
      let hashPassword = bcrypt.hashSync(req.body.password, 10);
      req.body.password = hashPassword
     
      let newUser = await db.users.create(req.body)
 
      const token = jwt.sign({ userId: newUser.id }, "zxcvbnm", {
        expiresIn: "5d",
      });
 
      newUser.token = token;
     
      return res.status(200).json(newUser);
    } catch (error) {
      return res.status(500).json(error);
    }
  },


 

};
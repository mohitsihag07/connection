const db = require("../../models")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

module.exports = {
    createUser: async (req, res) => {
        try {
            let { email, password } = req.body;

            let findUser = await db.users.findOne({
                where: { email }
            })
            if (findUser) {
                return res.status(404).json("user already registered")
            }

            const hashPassword = await bcrypt.hash(password, 10);
            req.body.password= hashPassword
            let userCreate = await db.users.create(req.body, password);

            return res.status(200).json(userCreate);
        } catch (error) {
            return res.status(500).json(error);
        }
    },

    deleteUser: async (req, res) => {
        let { id } = req.body;

        let findUser = await db.users.findOne({
            where: {
                id: id,
            },
        });
        await findUser.destroy();
        return res.status(200).json(findUser);
    },

    viewOneUser: async (req, res) => {
        try {
            let id = req.params.id;

            let findOneUser = await db.users.findByPk(id);
            return res.status(200).json(findOneUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    },

    viewAllUser: async (req, res) => {
        try {
            let findAllUser = await db.users.findAll();

            return res.status(200).json(findAllUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    },

    dashboardStats: async (req, res) => {
  try {

    const totalUsers = await db.users.count();
    const totalAdmins = await db.users.count({ where: { role: 1 } });
    const totalNormalUsers = await db.users.count({ where: { role: 0 } });
    const recentUsers = await db.users.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'name', 'email', 'role', 'createdAt']
    });

    res.status(200).json({
      totalUsers,
      totalAdmins,
      totalNormalUsers,
      recentUsers
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch dashboard stats" });
  }
}
};
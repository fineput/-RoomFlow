const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

exports.register = async (req: any, res: any) => {
    try {
        const {name, email, password} = req.body;

        const candidate = await User.findOne({where: {email}});
        if(candidate) {
            return res.status(400).json({message: 'User already exists!'})
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = User.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({message: 'User create successful!', userId: user.id})
    } catch (error: any) {
        res.status(500).json({message: error.message})
    }
}


exports.login = async (req: any, res: any) => {
    try {
         const {email, password} = req.body;

         const user = await User.findOne({where: {email}})
         if(!user) {
            return res.status(404).json({message: 'User not found!'})
         }

         const isMatch = await bcrypt.compare(password, user.password);
         if(!isMatch) {
            return res.status(400).json({message: 'Invalid password!'})
         }

         const token = jwt.sign(
            {userId: user.id},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
         )

         res.json({token, userId: user.id, userName: user.name})
    } catch (error: any) {
        res.status(500).json({message: error.message})
    }
}

export {};
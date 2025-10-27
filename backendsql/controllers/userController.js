import prisma from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Register
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role },
    });
    // generate token on register so frontend can auto-login
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 1 day in ms
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token, expiresAt });
    console.log(user)
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 1 day in ms
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role }, expiresAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({ select: { id: true, name: true, email: true } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCurrentUser = async (req, res)=>{
   try {
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
      where: {id: userId},
      select: {id:true, name:true, email:true, role:true}

    })

    res.json(user)
    
    if(!user) {
       return res.status(404).json({error:"User not found"})
    }
  } catch (err) {
    console.log(err)
  }
}

export const deleteUser = async (req, res)=>{
  const {userId}= req.body;
  try {
    const user = await prisma.user.delete({
      where: {id:Number(userId)}
    })

    res.json({message:"User deleted successfully"})
    
  } catch (err) {
    console.log(err)
    
  }
}
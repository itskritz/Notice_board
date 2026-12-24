import bcrypt from"bcryptjs";
import jwt from "jsonwebtoken";
import { createStaff,findStaff } from "../models/staff.js";
import { allnotices,createNotice,updateNotice,deleteNotice } from "../models/notice.js";import { request } from "express";
;

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.redirect('/login?error=Name,+email,+and+password+are+required');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newStaff = await createStaff({
      name,
      email,
      hashedPassword,
      role: role || 'member'
    });

    const token = jwt.sign(newStaff, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('pass_key', token, { httpOnly: true });
    res.redirect('/board');
  } catch (err) {
    if (err.code === '23505') {
      return res.redirect('/login?error=That+email+is+already+registered');
    }
    next(err);
  }
};


export const login=async(req,res,next)=>{
    try{
        const {email,password}=req.body;
        const sff= await findStaff(email);
        if(!sff || !(await bcrypt.compare(password,sff.password))){
             return res.redirect('/login?error=Invalid+email+or+password');
        }
        const result={id:sff.id,name:sff.name,role:sff.role};
        const token=jwt.sign(result,process.env.JWT_SECRET,{expiresIn:'1d'});
        res.cookie('kookie',token,{httpOnly:true});
        res.redirect('/board');




    }catch(err){
        next(err);

    }
}
export const addnotice=async(req,res,next)=>{
    try{ await createNotice(req.body.text,req.staff.id);
        res.redirect('/board');
    
    }catch(err){
        next(err);
    }
}
export const editNotice = async (req, res, next) => {
  try {
    await updateNotice(req.params.id, req.body.text);
    res.redirect('/board');
  } catch (err) {
    next(err);
  }
};

export const deletenotice = async (req, res, next) => {
  try {
    await deleteNotice(req.params.id);
    res.redirect('/board');
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res) => {
  res.clearCookie('pass_key');
  res.redirect('/login');
};
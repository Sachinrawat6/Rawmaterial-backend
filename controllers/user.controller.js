const User = require("../modals/user.modal");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const validator = require("validator");
const jwt = require("jsonwebtoken");


// generate accessToken 

const generateAccessToken = async(id)=>{
   try {
     const user = await User.findById(id);
     if(!user) throw new ApiError(404,"User not found");
 
     const token =await user.generateAccessToken();
     return token
   } catch (error) {
    throw new ApiError(400,"Invalid user!.")
   }
}

const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
}


// create user 
const createUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // Validate fields
    if (!username || !email || !password) {
      throw new ApiError(400, "All fields are required");
    }

    // Validate email format
    if (!validator.isEmail(email)) {
      throw new ApiError(400, "Invalid email format");
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      throw new ApiError(409, `${email} already exists. Please login or try another email`);
    }

    // Create user
    const createdUser = await User.create({ username, email, password });

    // Generate access token
    const token = await generateAccessToken(createdUser._id);

    // Optional: Store token in DB (if needed)
    createdUser.accessToken = token;
    await createdUser.save();

    // Send response
    res.status(201).json(new ApiResponse(201, "User created successfully", {
      userID: createdUser._id,
      token,
    }));

  } catch (error) {
    next(error);
  }
};


// get users 

const getUsers = async(req,res,next)=>{
   try {
     const users = await User.find();
     res.status(200).json(new ApiResponse(200,"All users fetched successfully.",users));
   } catch (error) {
    next(error)
   }
}


// update user

const updateUser = async(req,res,next)=>{
   try {
     const userID = req.params.id;
     const user_updated_data = req.body;
     const updated_user = await User.findByIdAndUpdate(userID,user_updated_data,{runValidators:true,new:true}).select("-password -accessToken");
 
     if(!updated_user){
         throw new ApiError(404,"User not found");
     }
     res.status(200).json(new ApiResponse(200,"User updated successfully",updated_user));
   } catch (error) {
        next(error);
   }
}

// delete user
const deleteUser = async (req, res, next) => {
    try {
        const userID = req.params.id;
        const user = await User.findByIdAndDelete(userID).select("-password");

        if (!user) {
            throw new ApiError(404, "User not found");
        }

        res.status(200).json(
            new ApiResponse(200, "User deleted successfully.", user)
        );
    } catch (error) {
        next(error);
    }
};


// reset password

const resetPassword = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    const { password } = req.body;

    // Validate input
    if (!token) throw new ApiError(401, "No token provided");
    if (!password || password.length < 6) {
      throw new ApiError(400, "New password is required and must be at least 6 characters long");
    }

    // Verify JWT
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    } catch (err) {
      throw new ApiError(401, "Invalid or expired token");
    }

    // Find user by ID from token
    const user = await User.findById(decoded._id);
    if (!user) throw new ApiError(404, "User not found");

    // Update and hash new password
    user.password = password; // Assuming hashing is done in pre-save middleware
    await user.save();

    res.status(200).json(new ApiResponse(200, "Password reset successfully"));
  } catch (error) {
    next(error);
  }
};



// Login user 
const login = async(req,res,next)=>{
   try {
     const {email,password} = req.body;
 
     // validate fields
     if(!email,!password){
         throw new ApiError(400,"All fields are required");
     }
 
     // find user for login 
     const user = await User.findOne({email}).select(" -avatarMale -avatarFemale");
     if(!user) throw new ApiError(404,"Invalid credential");

    //  check password 
    const isPasswordMatch = await user.isPasswordCorrect(password);
    if(!isPasswordMatch) throw new ApiError(401,"Invalid credentials");
 
     // generate access token 
     const token =await generateAccessToken(user._id);
     
    const userResponse = user.toObject();
    userResponse.token = token;
    delete userResponse.password;

    

     res.status(200).cookie("token",token,options).json(new ApiResponse(200,"Login successfull.",userResponse));
 
   } catch (error) {
    next(error)
   }


}


// logout user

const logout = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) throw new ApiError(401, "No token provided");

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    } catch (err) {
      throw new ApiError(401, "Invalid or expired token");
    }

    const user = await User.findById(decoded._id);
    if (!user) throw new ApiError(404, "User not found");

    user.accessToken = undefined;
    await user.save();

   

    console.log("Clearing cookie and sending logout message");

    res.status(200)
      .clearCookie("token", options)
      .json(new ApiResponse(200, "User logout successful. Please login again."));
  } catch (error) {
    next(error);
  }
};


module.exports = {createUser , getUsers , updateUser, deleteUser, resetPassword, login,logout};
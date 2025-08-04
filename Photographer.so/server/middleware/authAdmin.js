import jwt from "jsonwebtoken";

// photographer admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    
    const atoken = req.headers.authorization.split(" ")[1]

    
console.log(atoken)


    if (!atoken) {
      return res.json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }
    
    
    
    const token_decode = jwt.verify(atoken, process.env.JWT_SECRET);

    console.log(token_decode)

    if (token_decode.email !== process.env.ADMIN_EMAIL && token_decode.password !== process.env.ADMIN_PASSWORD) {
      return res.json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default authAdmin;

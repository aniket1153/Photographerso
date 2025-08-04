import jwt from "jsonwebtoken";

// photographer authentication middleware
const authUser = async (req, res, next) => {
  const utoken = req.headers.authorization.split(" ")[1]
  if (!utoken) {
    return res.json({ success: false, message: "Not Authorized. Login Again" });
  }
  try {
    const token_decode = jwt.verify(utoken, process.env.JWT_SECRET);
    console.log(token_decode,"user")
    
    req.user = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default authUser;

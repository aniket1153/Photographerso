import jwt from "jsonwebtoken";

// photographer authentication middleware
const authPhotographer = async (req, res, next) => {
  const ptoken = req.headers.authorization.split(" ")[1]



  if (!ptoken) {
    return res.json({
      success: false,
      message: "Not Authorized. Please log in again.",
    });
  }
  try {
    const token_decode = jwt.verify(ptoken, process.env.JWT_SECRET);
    
    req.user = token_decode.id
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default authPhotographer;

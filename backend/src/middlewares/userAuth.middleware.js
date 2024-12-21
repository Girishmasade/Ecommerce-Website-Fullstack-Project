import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const { token } = req.header;

  if (!token) {
    return res.json({ success: false, message: "Not Authorised Login Again" });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
    req.body.userId = decodedToken.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default userAuth;

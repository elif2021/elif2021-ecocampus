import jwt from 'jsonwebtoken';

// Token varsa decode et, yoksa devam et
const optionalAuthMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    // Token yok, ama devam et (req.user undefined kalacak)
    return next();
  }
  
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (err) {
    // Token geçersiz, ama devam et (req.user undefined kalacak)
  }
  next();
};

export default optionalAuthMiddleware;

const jwt = require("jsonwebtoken");
const { ApiError } = require("../utils");
const { env } = require("../config");

const authenticateToken = (req, res, next) => {
  console.log('🔍 DEBUG: Middleware authenticateToken executado');
  console.log('🔍 DEBUG: Cookies recebidos:', req.cookies);
  
  const accessToken = req.cookies.accessToken;
  const refreshToken = req.cookies.refreshToken;

  console.log('🔍 DEBUG: accessToken:', accessToken ? 'Presente' : 'Ausente');
  console.log('🔍 DEBUG: refreshToken:', refreshToken ? 'Presente' : 'Ausente');

  if (!accessToken || !refreshToken) {
    console.log('❌ DEBUG: Tokens ausentes, bloqueando');
    throw new ApiError(401, "Unauthorized. Please provide valid tokens.");
  }

  jwt.verify(accessToken, env.JWT_ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      throw new ApiError(
        401,
        "Unauthorized. Please provide valid access token."
      );
    }

    jwt.verify(
      refreshToken,
      env.JWT_REFRESH_TOKEN_SECRET,
      (err, refreshToken) => {
        if (err) {
          throw new ApiError(
            401,
            "Unauthorized. Please provide valid refresh token."
          );
        }

        req.user = user;
        req.refreshToken = refreshToken;
        next();
      }
    );
  });
};

module.exports = { authenticateToken };

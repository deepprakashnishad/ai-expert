// api/policies/isAdmin.js
module.exports = async function (req, res, next) {
  var payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
    .tolerate('tokenExpired', (err)=>{
      console.log(err);
      err.code = "tokenExpired";
      err.msg = "Permission denied. Token Expired";
    })
    .tolerate('invalidToken', (err)=>{
      console.log(err);
      err.code = "invalidToken";
      err.msg = "Permission denied";
    });
  
  if (payload.role !== 'ADMIN') {
    return res.status(403).send('Not authorized. Admin access required');
  }
  
  return next();
};

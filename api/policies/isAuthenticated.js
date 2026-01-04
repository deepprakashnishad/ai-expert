module.exports = async function(req, res, next) {
  // Check if user is authenticated
  payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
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

  if (payload && payload.uid) {
    req['extraInfo'] = {};
    req['extraInfo']['uid'] = payload.uid;
    req['payload'] = payload;
    return next();
  }else{
    // User is not authenticated
    return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
  }
};
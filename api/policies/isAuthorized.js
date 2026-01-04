module.exports = async function(req, res, next) {
  console.log("Entering isAuthorized policy with permission:", req.options.permission);
  const {isAuthorized, user, payload} = await sails.helpers.authorizeUserFinal.with
      ({token: req.headers.authorization, "permission": req.options.permission})
      .intercept('tokenExpired', ()=>{
        return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
      })
      .intercept('invalidToken', ()=>{
        return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
      }).intercept('dbError', ()=>{
        return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
      });
  if (isAuthorized) {
    if(req.options.isPersonGameReqd){
      req['personGame'] = await PersonGame.findOne({person: user.id});
    }
    req['user'] = user;
    req['payload'] = payload; // Not required as user is passed but have kept for the compatility as at many places payload is being used
    return next();
  }else{
    //Authorization failed
    return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
  }
};
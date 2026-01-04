module.exports = {


  friendlyName: 'Authorize user',


  description: '',


  inputs: {
    token:{ 
      type:"ref"
    },
    permission:{
      type: "string"
    }
  },


  exits: {
    success: {},
    invalidToken: {"description":"Provided token is invalid."},
    tokenExpired: {"description": "Permission denied. Token Expired."},
    authorizationFailed: {"success": false, "msg":"Permission denied", "description": "Unauthorized access attempted."},
    dbError: {success: false, "msg": "Some database error occured"}
  },


  fn: async function (inputs, exits) {
    if(inputs.token){
      payload = await sails.helpers.verifyJwt.with({token: inputs.token})
                .tolerate('invalidToken', ()=>'invalidToken')
                .tolerate('tokenExpired', ()=>'tokenExpired');
      try{
        var user = await Person.findOne({id: payload.uid}).populate("permissions");
        if(!inputs.permission){
          return exits.success({"isAuthorized": true, "user": user, "payload": payload});  
        }

        let reqdPermissionList = inputs.permission.split(",");
        reqdPermissionList = reqdPermissionList.map(val => val.trim());

        if(reqdPermissionList.length===0){
          return exits.success({"isAuthorized": true, "user": user, "payload": payload});  
        }
        let userPermissions = user.permissions.map(val => val.permission);
        var result = reqdPermissionList.every(val => userPermissions.indexOf(val)>=0);
        return exits.success({"isAuthorized": result, "user": user, "payload": payload});
      }catch(err){
        console.log(err);
        throw 'invalidToken';
      }
      return exits.success(false);
    }else{
      return exits.success(false);
    }
  }
};


const express = require("express")
const router = express.Router();
const MembershipController = require('../Controllers/membership');
const auth = require('../Auth/auth');

router.post('add-membership',MembershipController.addMembership)
router.get('./get-membership',auth,MembershipController.getmembership)



module.exports = router;


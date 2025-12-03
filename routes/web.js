const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");

router.get("/", paymentController.index);
router.post("/create-order", paymentController.createOrder);
router.get("/success", paymentController.paymentSuccess);

//for post request
router.get("/post-index", paymentController.index_post);
router.post("/post-success", paymentController.paymentSuccessPost);


module.exports = router;

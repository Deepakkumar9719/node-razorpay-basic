const Razorpay = require("../config/razorpay");


exports.index = (req, res) => {
    res.render("index");
};


exports.createOrder = async (req, res) => {
    try {
        const options = {
            amount: 60000, // 500.00 INR
            currency: "INR",
            receipt: "order_rcptid_11",
        };

        const order = await Razorpay.orders.create(options);
        res.json(order);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.paymentSuccess = (req, res) => {
    // Use query params instead of req.body
    const { razorpay_payment_id } = req.query;

    if (!razorpay_payment_id) {
        return res.send("Payment not successful!");
    }

    res.render("success", { paymentId: razorpay_payment_id });
};

//for post method


exports.index_post = (req, res) => {
    res.render("index_post");
};

exports.paymentSuccessPost = (req, res) => {
    const { razorpay_payment_id } = req.body;

    if (!razorpay_payment_id) {
        return res.send("Payment Failed! No payment ID received.");
    }

    // Same success.ejs render
    res.render("success", { paymentId: razorpay_payment_id });
};

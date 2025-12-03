## Razorpay Integration (Node.js + EJS + MVC)
This project demonstrates how to integrate Razorpay Payment Gateway in a Node.js + Express + EJS + MVC setup.

✅ Create Razorpay Order
✅ Payment using Razorpay Checkout
✅ Two workflows:

GET-based payment flow

POST-based payment flow
✅ Display Payment ID on success page
✅ Clean MVC folder structure

Project Structure
nodetest/
│── config/
│   └── razorpay.js
│── controllers/
│   └── paymentController.js
│── routes/
│   └── web.js
│── views/
│   ├── index.ejs
│   ├── index_post.ejs
│   └── success.ejs
│── public/
│── index.js
│── package.json
│── .env


#Clone the Repository
git clone <your-repo-url>
cd node-razorpay

#Install Dependencies
npm install
#Add Environment Variables
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
PORT=3000

#Route

GET /
POST /create-order
POST /success



const express = require('express');
const router = express.Router();
const {
  createUserRentalAgreement,
  getUserRentalAgreements,
  getUserRentalAgreement,
  updatePaymentStatus
} = require('../../Controller/User/rentalAgreementController');
const { userMiddleware } = require('../../Middleware/auth');

router.route('/')
  .post( userMiddleware, createUserRentalAgreement)
  .get( userMiddleware, getUserRentalAgreements);

router.route('/:id')
  .get( userMiddleware, getUserRentalAgreement);

router.route('/:id/payment')
  .put( userMiddleware, updatePaymentStatus);

module.exports = router;
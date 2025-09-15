const express = require('express');
const router = express.Router();
const {
  createRentalAgreement,
  getAllRentalAgreements,
  getRentalAgreement,
  updateAgreementStatus,
  deleteRentalAgreement
} = require('../../../Controller/Admin/rentalAgreementController');
const {  AdminMiddleware } = require('../../../Middleware/auth');

router.route('/')
  .post( AdminMiddleware, createRentalAgreement)
  .get( getAllRentalAgreements);

router.route('/:id')
  .get( AdminMiddleware, getRentalAgreement)
  .delete( AdminMiddleware, deleteRentalAgreement);

router.route('/:id/status')
  .put( updateAgreementStatus);

module.exports = router;
const {Router} = require('express');
const router = Router();
const {
  getPackages,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
  getPopularPackages
} = require('../../../Controller/Admin/ListPackages');

// Public routes
router.get('/packages-getAll', getPackages);
router.get('/popular', getPopularPackages);
router.get('/packageById/:id', getPackage);

// Admin routes (protected - add authentication middleware as needed)
router.post('/create', createPackage);
router.put('/package-update/:id', updatePackage);
router.delete('/package-delete/:id', deletePackage);

module.exports = router;
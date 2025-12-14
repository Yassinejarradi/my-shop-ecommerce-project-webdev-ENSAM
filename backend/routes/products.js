const express = require('express')
const router = express.Router()
const Product = require('../models/Product')
const { protect, admin } = require('../middleware/auth')

// GET /api/products (public)
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 })
  res.json(products)
})

// GET /api/products/:id (public)
router.get('/:id', async (req, res) => {
  const prod = await Product.findById(req.params.id)
  if (!prod) return res.status(404).send('Not found')
  res.json(prod)
})

// Protected routes
router.post('/', protect, admin, async (req, res) => {
  const p = new Product(req.body)
  await p.save()
  res.status(201).json(p)
})

router.put('/:id', protect, admin, async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(p)
})

router.delete('/:id', protect, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id)
  res.status(204).send()
})

module.exports = router

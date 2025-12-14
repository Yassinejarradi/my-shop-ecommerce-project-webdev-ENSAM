const mongoose = require('mongoose')
const Product = require('../models/Product')
require('dotenv').config()
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/myshop'

const products = [
  { title: 'Chaussures running', price: 69.9, description: 'Confortables', image: '', stock: 10 },
  { title: 'Sweat à capuche', price: 39.9, description: 'Douillet', image: '', stock: 20 },
]

mongoose.connect(MONGO).then(async () => {
  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log('Seed done')
  process.exit(0)
}).catch(console.error)

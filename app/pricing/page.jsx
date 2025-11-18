'use client'

import { motion } from 'framer-motion'
import RazorpayCheckout from '../../components/razorpay/RazorpayCheckout'
import { PRODUCTS } from '../../lib/products'
import Navigation from '../../components/Navigation'

export default function PricingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16 px-4 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold font-mono mb-4">
            <span className="text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">Premium</span>
            <span className="text-foreground"> Features</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Unlock unlimited learning with advanced SQL challenges, AI-powered hints, and exclusive content
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className={`premium-feature ${idx === 1 ? 'ring-2 ring-secondary scale-105' : ''}`}
            >
              {idx === 1 && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="premium-badge">MOST POPULAR</span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary mb-2 flex items-center gap-2">
                  <span className="premium-star">✦</span>
                  {product.name}
                </h2>
                <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                <div className="text-4xl font-bold text-secondary mb-1">
                  ₹{(product.priceInCents / 100).toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground">per month</p>
              </div>

              <ul className="space-y-3 mb-8">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="text-secondary mt-1">◆</span>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <RazorpayCheckout 
                productId={product.id} 
                productName={product.name} 
                priceInCents={product.priceInCents}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-20 bg-card/50 border border-primary/30 rounded-lg p-8 text-center"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <h3 className="text-2xl font-bold text-primary mb-4">Questions?</h3>
          <p className="text-muted-foreground mb-6">
            All plans include 30 days of free premium access. Cancel anytime, no questions asked.
          </p>
          <motion.button
            className="game-button border-2 border-secondary text-secondary hover:bg-secondary/10 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

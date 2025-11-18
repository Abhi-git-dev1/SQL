'use client'

import { motion } from 'framer-motion'
import Navigation from '../../components/Navigation'
import OneTimePurchase from '../../components/razorpay/OneTimePurchase'
import { ONE_TIME_PRODUCTS } from '../../lib/products'

export default function ShopPage() {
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
            <span className="text-secondary shadow-[0_0_25px_rgba(152,58,235,0.8)]">Shop</span>
            <span className="text-foreground"> & Unlock</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Purchase one-time content bundles or unlock lifetime access to all premium features
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {ONE_TIME_PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className={`premium-feature ${idx === 2 ? 'ring-2 ring-accent scale-105' : ''}`}
            >
              {idx === 2 && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="premium-badge">BEST VALUE</span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-secondary mb-2 flex items-center gap-2">
                  <span className="premium-star">◆</span>
                  {product.name}
                </h2>
                <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                <div className="text-4xl font-bold text-accent mb-1">
                  ₹{(product.priceInCents / 100).toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground">one-time purchase</p>
              </div>

              <ul className="space-y-3 mb-8">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="text-accent mt-1">◇</span>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <OneTimePurchase 
                productId={product.id} 
                productName={product.name} 
                priceInCents={product.priceInCents}
                icon="◈"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="bg-card/50 border border-primary/30 rounded-lg p-8"
          >
            <h3 className="text-xl font-bold text-primary mb-4">Why Choose One-Time Purchase?</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ No recurring payments</li>
              <li>✓ Permanent access to content</li>
              <li>✓ Immediate unlock after purchase</li>
              <li>✓ Bonus XP for faster progression</li>
            </ul>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-card/50 border border-secondary/30 rounded-lg p-8"
          >
            <h3 className="text-xl font-bold text-secondary mb-4">Prefer Flexibility?</h3>
            <p className="text-muted-foreground mb-4">
              Check out our subscription plans for monthly billing with continuous access to new content
            </p>
            <motion.button
              onClick={() => window.location.href = '/pricing'}
              className="game-button border-2 border-secondary text-secondary hover:bg-secondary/10 rounded-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Subscriptions
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

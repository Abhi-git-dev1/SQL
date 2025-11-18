'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { createRazorpayOrder, getRazorpayKey } from '../../app/actions/razorpay'

export default function OneTimePurchase({ productId, productName, priceInCents, icon = '◆' }) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [razorpayKey, setRazorpayKey] = useState(null)

  useEffect(() => {
    const fetchKey = async () => {
      try {
        const key = await getRazorpayKey()
        setRazorpayKey(key)
      } catch (err) {
        console.error('[v0] Error fetching Razorpay key:', err)
        setError('Failed to load payment system')
      }
    }
    fetchKey()
  }, [])

  const handlePurchase = async () => {
    if (!razorpayKey) {
      setError('Payment system not ready')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const order = await createRazorpayOrder(productId, productName, priceInCents)

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: 'SQLQuest',
        description: `Purchase ${productName}`,
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                productId,
                productName,
                type: 'one-time'
              })
            })

            if (verifyResponse.ok) {
              window.location.href = '/dashboard?purchase=success'
            } else {
              setError('Payment verification failed')
            }
          } catch (err) {
            console.error('[v0] Payment verification error:', err)
            setError('Error verifying payment')
          }
        },
        prefill: {
          name: 'User',
          email: 'user@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#983EB8'
        }
      }

      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => {
        const rzp = new window.Razorpay(options)
        rzp.open()
      }
      document.body.appendChild(script)
    } catch (err) {
      console.error('[v0] Purchase error:', err)
      setError('Failed to initiate payment')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <motion.button
        onClick={handlePurchase}
        disabled={isLoading || !razorpayKey}
        className="game-button bg-gradient-to-r from-accent to-secondary text-primary-foreground rounded-lg w-full disabled:opacity-50 flex items-center justify-center gap-2"
        whileHover={{ scale: !isLoading && razorpayKey ? 1.05 : 1 }}
        whileTap={{ scale: !isLoading && razorpayKey ? 0.95 : 1 }}
      >
        <span>{icon}</span>
        <span>{isLoading ? 'Processing...' : `Buy Now - ₹${(priceInCents / 100).toFixed(2)}`}</span>
      </motion.button>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 p-2 bg-red-500/20 border border-red-500/50 rounded text-red-400 text-sm"
        >
          {error}
        </motion.div>
      )}
    </>
  )
}

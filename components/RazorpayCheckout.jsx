'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { createRazorpayOrder, getRazorpayKey } from '../../app/actions/razorpay'

export default function RazorpayCheckout({ productId, productName, priceInCents }) {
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

  const handleCheckout = async () => {
    if (!razorpayKey) {
      setError('Payment system not ready')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Create order on server
      const order = await createRazorpayOrder(productId, productName, priceInCents)

      // Initialize Razorpay payment
      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: 'SQLQuest',
        description: `Subscribe to ${productName}`,
        order_id: order.id,
        handler: async function (response) {
          try {
            // Verify payment on server
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                productId,
                productName,
              })
            })

            if (verifyResponse.ok) {
              // Payment successful
              window.location.href = '/dashboard?payment=success'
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
          color: '#983EB8' // Cosmic purple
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
      console.error('[v0] Checkout error:', err)
      setError('Failed to initiate payment')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <motion.button
        onClick={handleCheckout}
        disabled={isLoading || !razorpayKey}
        className="game-button bg-gradient-to-r from-accent to-secondary text-primary-foreground rounded-lg w-full disabled:opacity-50"
        whileHover={{ scale: !isLoading && razorpayKey ? 1.05 : 1 }}
        whileTap={{ scale: !isLoading && razorpayKey ? 0.95 : 1 }}
      >
        {isLoading ? 'Processing...' : `Unlock ${productName}`}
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

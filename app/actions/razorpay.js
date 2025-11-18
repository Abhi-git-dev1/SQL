'use server'

export async function getRazorpayKey() {
  return process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
}

export async function createRazorpayOrder(productId, productName, priceInCents) {
  try {
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`${process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64')}`
      },
      body: JSON.stringify({
        amount: priceInCents * 100, // Razorpay expects amount in paise
        currency: 'INR',
        receipt: `order_${productId}_${Date.now()}`,
        notes: {
          productId,
          productName,
        }
      })
    })

    if (!response.ok) {
      throw new Error('Failed to create Razorpay order')
    }

    const order = await response.json()
    return order
  } catch (error) {
    console.error('[v0] Razorpay order creation error:', error)
    throw error
  }
}

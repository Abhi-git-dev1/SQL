import crypto from 'crypto'

export async function POST(request) {
  try {
    const body = await request.json()
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body

    // Verify signature
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    hmac.update(razorpay_order_id + '|' + razorpay_payment_id)
    const generatedSignature = hmac.digest('hex')

    if (generatedSignature !== razorpay_signature) {
      console.error('[v0] Invalid payment signature')
      return new Response(JSON.stringify({ error: 'Invalid signature' }), { status: 400 })
    }

    // Payment is verified successfully
    console.log('[v0] Payment verified successfully:', {
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      product: body.productId
    })

    return new Response(JSON.stringify({ success: true, message: 'Payment verified' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('[v0] Payment verification error:', error)
    return new Response(JSON.stringify({ error: 'Verification failed' }), { status: 500 })
  }
}

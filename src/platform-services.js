export const paymentWallets = {
  apple: { type: 'apple', name: 'Apple Pay', platform: 'ios', icon: 'aebd1.png' },
  google: { type: 'google', name: 'Google Pay', platform: 'android', icon: '10355.png' },
}

// The desktop preview uses the same iPhone shell as the iOS prototype.
export function platformServices(userAgent = globalThis.navigator?.userAgent ?? '') {
  const android = /\bAndroid\b/i.test(userAgent)
  const wallet = android ? paymentWallets.google : paymentWallets.apple
  return { platform: wallet.platform, signIn: android ? 'Google' : 'Apple', wallet }
}

export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL || 'https://demo-nexdine.myteknoland.com'


export const CONTACT = {
  email: 'info@myteknoland.com',
  phone: '+91-9182378253',
  phoneRaw: '919182378253',
} as const

export const OFFICES: ReadonlyArray<{ city: string, address: string, region?: string }> = [
  { city: 'Rayachoty', address: '1/1, Bangalore Main Road, Rayachoty', region: 'Andhra Pradesh, India' },
  { city: 'Dewas', address: 'Ganesh Puri Circle, near CM Rise School, Dewas – 455001', region: 'Madhya Pradesh, India' },
  { city: 'Tharad', address: 'Tharad, Gujarat – 385565, India' },
]

export function officeMapsUrl(address: string, region?: string) {
  const query = region ? `${address}, ${region}` : address
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

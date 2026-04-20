import axios from 'axios'

export async function fetchJobSuggestions(limit = 20) {
  const res = await axios.get(`https://dummyjson.com/products?limit=${limit}`)
  return res.data.products
}

export function getLogoUrl(domain) {
  return `https://logo.clearbit.com/${domain}`
}

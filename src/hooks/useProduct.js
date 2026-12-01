
import { useEffect, useState } from "react"
import { fetchProduct } from "../api/products"

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState("idle")
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) {
      setProduct(null)
      setStatus("idle")
      return
    }

    const controller = new AbortController()

    async function loadProduct() {
      setStatus("loading")
      setError(null)

      try {
        const data = await fetchProduct(id, {
          signal: controller.signal,
        })

        setProduct(data)
        setStatus("success")
      } catch (err) {
        if (err.code === "ERR_CANCELED") return

        setError(err)
        setStatus("error")
      }
    }

    loadProduct()

    return () => controller.abort()
  }, [id])

  return { product, status, error }
}

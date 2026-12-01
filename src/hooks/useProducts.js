
import { useEffect, useState } from "react"
import {
  fetchProducts,
  fetchProductsByCategory,
  fetchCategories,
  searchProducts,
} from "../api/products"

export function useProducts({
  category = "",
  search = "",
  limit = 8,
  skip = 0,
}) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
      setStatus("loading")
      setError(null)

      try {
        let productsRequest

        if (search.trim()) {
          productsRequest = searchProducts(search, {
            limit,
            skip,
            signal: controller.signal,
          })
        } else if (category) {
          productsRequest = fetchProductsByCategory(category, {
            limit,
            skip,
            signal: controller.signal,
          })
        } else {
          productsRequest = fetchProducts({
            limit,
            skip,
            signal: controller.signal,
          })
        }

        const [productsData, categoriesData] = await Promise.all([
          productsRequest,
          fetchCategories({ signal: controller.signal }),
        ])

        setProducts(productsData.products)
        setTotal(productsData.total)
        setCategories(categoriesData)
        setStatus("success")
      } catch (err) {
        if (err.code === "ERR_CANCELED") return

        setError(err)
        setStatus("error")
      }
    }

    loadData()

    return () => controller.abort()
  }, [category, search, limit, skip])

  return {
    products,
    setProducts,
    categories,
    total,
    status,
    error,
  }
}

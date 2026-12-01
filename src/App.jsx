
import { useEffect, useState } from "react"
import { useProducts } from "./hooks/useProducts"
import { useProduct } from "./hooks/useProduct"
import { createProduct, deleteProduct } from "./api/products"
import "./App.css"

const PAGE_SIZE = 8

function App() {
  const [category, setCategory] = useState(() =>
    new URLSearchParams(window.location.search).get("category") || ""
  )

  const [page, setPage] = useState(() =>
    Math.max(1, Number(new URLSearchParams(window.location.search).get("page")) || 1)
  )

  const [search, setSearch] = useState("")
  const [selectedId, setSelectedId] = useState(null)

  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [adding, setAdding] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [mutationError, setMutationError] = useState("")

  const {
    products,
    setProducts,
    categories,
    total,
    status,
    error,
  } = useProducts({
    category,
    search,
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  })

  const {
    product: selectedProduct,
    status: detailStatus,
  } = useProduct(selectedId)

  const totalPages = Math.ceil(total / PAGE_SIZE)

  // Keep category and page synchronized with the URL
  useEffect(() => {
    const params = new URLSearchParams()

    if (category) params.set("category", category)
    if (page > 1) params.set("page", page)

    const query = params.toString()
    const newUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname

    window.history.replaceState(null, "", newUrl)
  }, [category, page])

  // Listen to browser back/forward navigation
  useEffect(() => {
    function handlePopState() {
      const params = new URLSearchParams(window.location.search)
      setCategory(params.get("category") || "")
      setPage(Math.max(1, Number(params.get("page")) || 1))
    }

    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("popstate", handlePopState)
    }
  }, [])

  function handleCategoryChange(value) {
    setCategory(value)
    setPage(1)
    setSelectedId(null)
  }

  function handleSearchChange(value) {
    setSearch(value)
    setPage(1)
  }

  // POST: add a product from the form submit handler
  async function handleAddProduct(event) {
    event.preventDefault()

    if (!title.trim() || !price || Number(price) <= 0) {
      setMutationError("Enter a product name and a valid price.")
      return
    }

    setAdding(true)
    setMutationError("")

    try {
      const newProduct = await createProduct({
        title: title.trim(),
        price: Number(price),
        category: category || "beauty",
        thumbnail: "https://cdn.dummyjson.com/product-images/beauty/1.webp",
      })

      setProducts((previous) => [newProduct, ...previous])
      setTitle("")
      setPrice("")
    } catch {
      setMutationError("Product could not be added. Please try again.")
    } finally {
      setAdding(false)
    }
  }

  // DELETE: optimistic removal and rollback if the request fails
  async function handleDeleteProduct(id) {
    const previousProducts = products

    setProducts((current) => current.filter((item) => item.id !== id))
    setDeletingId(id)
    setMutationError("")

    try {
      await deleteProduct(id)
    } catch {
      setProducts(previousProducts)
      setMutationError("Delete failed. The product has been restored.")
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">S</span>
          <span>SHOP<span className="brand-light">ZONE</span></span>
        </div>

        <span className="topbar-label">WEEK 9 · MINI SHOP</span>
      </header>

      <section className="hero">
        <p className="eyebrow">DISCOVER SOMETHING NEW</p>
        <h1>Find your next favourite.</h1>
        <p className="hero-description">
          Explore our collection of products, choose a category,
          and find something you love.
        </p>
      </section>

      <section className="shop-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Products</h2>
          </div>
          <span className="product-count">{total} products</span>
        </div>

        <div className="toolbar">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            aria-label="Search products"
          />

          <select
            value={category}
            onChange={(event) => handleCategoryChange(event.target.value)}
            aria-label="Choose category"
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <form className="add-form" onSubmit={handleAddProduct}>
          <h3>Add a product</h3>

          <div className="form-fields">
            <input
              type="text"
              placeholder="Product name"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />

            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Price"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />

            <button type="submit" disabled={adding}>
              {adding ? "Adding..." : "+ Add product"}
            </button>
          </div>
        </form>

        {mutationError && (
          <p className="error-message" role="alert">{mutationError}</p>
        )}

        {status === "loading" && (
          <div className="message">Loading products...</div>
        )}

        {status === "error" && (
          <div className="message error-message">
            {error?.message || "Something went wrong while loading products."}
          </div>
        )}

        {status === "success" && products.length === 0 && (
          <div className="message">No products found.</div>
        )}

        {status === "success" && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <button
                  className="product-image-button"
                  onClick={() => setSelectedId(product.id)}
                  aria-label={`View ${product.title}`}
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="product-image"
                  />
                </button>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.title}</h3>

                  <div className="product-bottom">
                    <strong>${product.price}</strong>

                    <button
                      className="view-button"
                      onClick={() => setSelectedId(product.id)}
                    >
                      View
                    </button>
                  </div>

                  <button
                    className="delete-button"
                    onClick={() => handleDeleteProduct(product.id)}
                    disabled={deletingId === product.id}
                  >
                    {deletingId === product.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
            >
              Previous
            </button>

            <span>Page {page} of {totalPages}</span>

            <button
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </div>
        )}
      </section>

      {selectedId && (
        <div className="modal-backdrop" onClick={() => setSelectedId(null)}>
          <section
            className="product-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedId(null)}
              aria-label="Close product details"
            >
              ×
            </button>

            {detailStatus === "loading" && <p>Loading product details...</p>}

            {selectedProduct && (
              <>
                <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
                <p className="product-category">{selectedProduct.category}</p>
                <h2>{selectedProduct.title}</h2>
                <p>{selectedProduct.description}</p>
                <strong>${selectedProduct.price}</strong>
              </>
            )}

            {detailStatus === "error" && (
              <p className="error-message">Could not load product details.</p>
            )}
          </section>
        </div>
      )}

      <footer className="footer">
        <p>SHOPZONE · Built with React and DummyJSON</p>
      </footer>
    </main>
  )
}

export default App

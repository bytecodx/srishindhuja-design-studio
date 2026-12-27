"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import {
  formatINR,
  getEffectivePrice,
  type StoreCategory,
  type StoreProduct,
} from "@/data/storefront";
import { cn } from "@/lib/utils";

interface AdminProduct extends StoreProduct {
  isActive: boolean;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
  _count: {
    orders: number;
    addresses: number;
    reviews: number;
  };
}

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  country: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingNumber: string;
  total: number;
  createdAt: string;
}

export function AdminDashboard({
  categories,
  adminEmail,
}: {
  categories: StoreCategory[];
  adminEmail: string;
}) {
  const router = useRouter();
  const { logout } = useStore();

  const [tab, setTab] = useState<"products" | "orders" | "users">("products");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [orderQuery, setOrderQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Product Form fields
  const [name, setName] = useState("");
  const [category, setCategory] = useState(
    categories[0]?.name ?? "Girls Wear"
  );
  const [subcategory, setSubcategory] = useState("Cotton");
  const [basePrice, setBasePrice] = useState("1499");
  const [discount, setDiscount] = useState("0");
  const [discountType, setDiscountType] = useState<"percent" | "fixed">(
    "percent"
  );
  const [badge, setBadge] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sizesText, setSizesText] = useState("1-2yr, 2-3yr, 3-4yr, 4-5yr");
  const [colorName, setColorName] = useState("Olive");
  const [colorHex, setColorHex] = useState("#5A6B4D");
  const [stockPerSize, setStockPerSize] = useState("5");

  const loadAll = useCallback(async () => {
    try {
      const [prodRes, ordRes, usrRes] = await Promise.all([
        fetch("/api/admin/products", { cache: "no-store" }),
        fetch("/api/admin/orders", { cache: "no-store" }),
        fetch("/api/admin/users", { cache: "no-store" }),
      ]);
      if (prodRes.ok) {
        const d = await prodRes.json();
        setProducts(d.products ?? []);
      }
      if (ordRes.ok) {
        const d = await ordRes.json();
        setOrders(d.orders ?? []);
      }
      if (usrRes.ok) {
        const d = await usrRes.json();
        setUsers(d.users ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/products", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch("/api/admin/orders", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch("/api/admin/users", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([p, o, u]) => {
        if (!active) return;
        if (p) setProducts(p.products ?? []);
        if (o) setOrders(o.orders ?? []);
        if (u) setUsers(u.users ?? []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function openCreate() {
    setEditing(null);
    setName("");
    setCategory(categories[0]?.name ?? "Girls Wear");
    setSubcategory("Cotton");
    setBasePrice("1499");
    setDiscount("0");
    setDiscountType("percent");
    setBadge("");
    setImageUrl("");
    setSizesText("1-2yr, 2-3yr, 3-4yr, 4-5yr");
    setColorName("Olive");
    setColorHex("#5A6B4D");
    setStockPerSize("5");
    setError("");
    setModalOpen(true);
  }

  function openEdit(product: AdminProduct) {
    setEditing(product);
    setName(product.name);
    setCategory(product.category);
    setSubcategory(product.subcategory || "");
    setBasePrice(String(product.basePrice));
    setDiscount(String(product.discount || 0));
    setDiscountType(product.discountType === "fixed" ? "fixed" : "percent");
    setBadge(product.badge || "");
    setImageUrl(product.images[0] || "");
    setSizesText(product.sizes.map((s) => s.name).join(", "));
    setColorName(product.colors[0]?.name || "Default");
    setColorHex(product.colors[0]?.hex || "#5A6B4D");
    setStockPerSize(String(product.stockMap[0]?.quantity ?? 5));
    setError("");
    setModalOpen(true);
  }

  async function handleImageFileChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (file.size > 4 * 1024 * 1024) {
      setError("Image must be under 4 MB.");
      e.target.value = "";
      return;
    }
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Image upload failed");
        return;
      }
      if (data.url) {
        setImageUrl(data.url);
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  }

  async function handleSaveProduct(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      name: name.trim(),
      category: category.trim(),
      subcategory: subcategory.trim(),
      basePrice: Number(basePrice) || 1,
      discount: Math.max(0, Number(discount) || 0),
      discountType,
      badge: badge.trim() || null,
      images: imageUrl.trim() ? [imageUrl.trim()] : [],
      sizes: sizesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      colorName: colorName.trim() || "Default",
      colorHex: colorHex.trim() || "#5A6B4D",
      stockPerSize: Math.max(0, Number(stockPerSize) || 0),
    };

    try {
      const url = editing
        ? `/api/admin/products/${editing.id}`
        : "/api/admin/products";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save product");
        return;
      }

      setModalOpen(false);
      await loadAll();
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(product: AdminProduct) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      return;
    }
    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    }
  }

  async function handleToggleProductActive(product: AdminProduct) {
    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !product.isActive }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? data.product : p))
      );
    }
  }

  async function handleUpdateOrder(
    orderId: string,
    patch: { orderStatus?: string; trackingNumber?: string }
  ) {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? data.order : o))
      );
    }
  }

  async function handleSignOut() {
    await logout();
    router.push("/admin/login");
    router.refresh();
  }

  const filteredProducts = products.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${p.name} ${p.category} ${p.subcategory}`.toLowerCase().includes(q);
  });

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== "ALL" && o.orderStatus !== orderStatusFilter) {
      return false;
    }
    const q = orderQuery.trim().toLowerCase();
    if (!q) return true;
    return `${o.orderNumber} ${o.customerName} ${o.customerEmail} ${o.trackingNumber}`
      .toLowerCase()
      .includes(q);
  });

  const paidRevenue = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrdersCount = orders.filter(
    (o) => o.orderStatus === "PLACED" || o.orderStatus === "CONFIRMED"
  ).length;
  const lowStockCount = products.filter(
    (p) =>
      p.isActive &&
      p.stockMap.reduce((sum, s) => sum + s.quantity, 0) <= 5
  ).length;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 space-y-8">
      {/* Header */}
      <FadeIn className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
            Studio Admin • {adminEmail}
          </p>
          <h1 className="mt-1 font-serif text-3xl text-[var(--text)]">
            Studio Management
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Manage products, offers, customer orders, and registered users.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {tab === "products" && (
            <Button onClick={openCreate} className="gap-1.5">
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          )}
          <Link href="/shop">
            <Button variant="outline">View Storefront</Button>
          </Link>
          <Button variant="ghost" onClick={handleSignOut} className="gap-1.5">
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </FadeIn>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="border border-[var(--border)] bg-[var(--white)] p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Paid Revenue
          </p>
          <p className="mt-1 font-serif text-2xl text-[var(--text)]">
            {formatINR(paidRevenue)}
          </p>
        </div>
        <div className="border border-[var(--border)] bg-[var(--white)] p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Orders
          </p>
          <p className="mt-1 font-serif text-2xl text-[var(--text)]">
            {orders.length}{" "}
            <span className="text-xs font-sans text-[var(--olive)]">
              ({pendingOrdersCount} active)
            </span>
          </p>
        </div>
        <div className="border border-[var(--border)] bg-[var(--white)] p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Low Stock (≤5)
          </p>
          <p className="mt-1 font-serif text-2xl text-[var(--text)]">
            {lowStockCount}
          </p>
        </div>
        <div className="border border-[var(--border)] bg-[var(--white)] p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Registered Users
          </p>
          <p className="mt-1 font-serif text-2xl text-[var(--text)]">
            {users.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-4">
        <button
          type="button"
          onClick={() => setTab("products")}
          className={cn(
            "inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
            tab === "products"
              ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--white)]"
              : "border-[var(--border)] bg-[var(--white)] text-[var(--text)] hover:border-[var(--olive)]"
          )}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Products &amp; Offers ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("orders")}
          className={cn(
            "inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
            tab === "orders"
              ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--white)]"
              : "border-[var(--border)] bg-[var(--white)] text-[var(--text)] hover:border-[var(--olive)]"
          )}
        >
          <Package className="h-3.5 w-3.5" />
          Orders ({orders.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("users")}
          className={cn(
            "inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
            tab === "users"
              ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--white)]"
              : "border-[var(--border)] bg-[var(--white)] text-[var(--text)] hover:border-[var(--olive)]"
          )}
        >
          <Users className="h-3.5 w-3.5" />
          Users ({users.length})
        </button>
      </div>

      {/* TAB 1: PRODUCTS & OFFERS */}
      {tab === "products" && (
        <>
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products by name or category..."
              className="h-10 w-full border border-[var(--border)] bg-[var(--white)] pl-10 pr-4 text-sm focus:border-[var(--olive)] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                placeholder="Search by order #, customer, email, or tracking..."
                className="h-10 w-full border border-[var(--border)] bg-[var(--white)] pl-10 pr-4 text-sm focus:border-[var(--olive)] focus:outline-none"
              />
            </div>
            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              aria-label="Filter orders by status"
              className="h-10 border border-[var(--border)] bg-[var(--white)] px-3 text-xs uppercase tracking-wider focus:border-[var(--olive)] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="PLACED">PLACED</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="PACKED">PACKED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
              <option value="MANUAL_REFUND_REQUIRED">MANUAL_REFUND_REQUIRED</option>
              <option value="REFUNDED">REFUNDED</option>
            </select>
          </div>
          <div className="overflow-x-auto border border-[var(--border)] bg-[var(--white)]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border)] bg-[var(--bg)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price / Offer</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-[var(--text-muted)]"
                    >
                      Loading products...
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-[var(--text-muted)]"
                    >
                      No products found.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => {
                    const totalStock = product.stockMap.reduce(
                      (sum, s) => sum + s.quantity,
                      0
                    );
                    const offerPrice = getEffectivePrice(product);
                    const hasOffer =
                      product.discount > 0 && offerPrice < product.basePrice;

                    return (
                      <tr key={product.id} className="hover:bg-[var(--bg)]/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative h-12 w-10 shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
                              {product.images[0] && (
                                <Image
                                  src={product.images[0]}
                                  alt={product.name}
                                  fill
                                  sizes="40px"
                                  className="object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-[var(--text)] line-clamp-1">
                                {product.name}
                              </p>
                              <p className="text-xs text-[var(--text-muted)]">
                                {product.sizes.length} sizes
                                {product.badge ? ` • ${product.badge}` : ""}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[var(--text-muted)]">
                          {product.category}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium">
                            {formatINR(offerPrice)}
                          </div>
                          {hasOffer && (
                            <div className="text-xs text-[var(--olive)]">
                              <span className="line-through text-[var(--text-muted)] mr-1.5">
                                {formatINR(product.basePrice)}
                              </span>
                              (
                              {product.discountType === "fixed"
                                ? `₹${product.discount} OFF`
                                : `${product.discount}% OFF`}
                              )
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-[var(--olive)]">
                          <div>{totalStock} units</div>
                          <button
                            type="button"
                            onClick={() => handleToggleProductActive(product)}
                            className={cn(
                              "mt-1 inline-block px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                              product.isActive
                                ? "bg-[var(--olive)]/12 text-[var(--olive)]"
                                : "bg-stone-200 text-stone-700"
                            )}
                          >
                            {product.isActive ? "Active" : "Hidden"}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEdit(product)}
                              aria-label={`Edit ${product.name}`}
                              className="p-2 text-[var(--text)]/75 hover:text-[var(--olive)]"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product)}
                              aria-label={`Delete ${product.name}`}
                              className="p-2 text-[var(--text)]/65 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* TAB 2: ORDERS & TRACKING */}
      {tab === "orders" && (
        <div className="space-y-4">
          {orders.some((o) => o.orderStatus === "MANUAL_REFUND_REQUIRED") && (
            <div className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
              <strong>Action Required:</strong>{" "}
              {
                orders.filter(
                  (o) => o.orderStatus === "MANUAL_REFUND_REQUIRED"
                ).length
              }{" "}
              paid order(s) could not be fulfilled because stock ran out during
              checkout. Issue a manual refund in Razorpay and update the status
              to <code>REFUNDED</code>.
            </div>
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                placeholder="Search by order #, customer, email, or tracking..."
                className="h-10 w-full border border-[var(--border)] bg-[var(--white)] pl-10 pr-4 text-sm focus:border-[var(--olive)] focus:outline-none"
              />
            </div>
            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              aria-label="Filter orders by status"
              className="h-10 border border-[var(--border)] bg-[var(--white)] px-3 text-xs uppercase tracking-wider focus:border-[var(--olive)] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="PLACED">PLACED</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="PACKED">PACKED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
              <option value="MANUAL_REFUND_REQUIRED">MANUAL_REFUND_REQUIRED</option>
              <option value="REFUNDED">REFUNDED</option>
            </select>
          </div>
          <div className="overflow-x-auto border border-[var(--border)] bg-[var(--white)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border)] bg-[var(--bg)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Tracking ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-[var(--text-muted)]"
                  >
                    No matching orders found.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[var(--bg)]/50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[var(--olive)]">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {order.paymentMethod.toUpperCase()} • {order.country}
                      </p>
                      {order.orderStatus === "MANUAL_REFUND_REQUIRED" && (
                        <span className="mt-1 inline-block bg-red-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-red-800">
                          Manual Refund Required
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{order.customerName}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {formatINR(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleUpdateOrder(order.id, {
                            orderStatus: e.target.value,
                          })
                        }
                        className="h-9 border border-[var(--border)] bg-[var(--bg)] px-2.5 text-xs"
                      >
                        <option value="PLACED">PLACED</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="PACKED">PACKED</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                        <option value="MANUAL_REFUND_REQUIRED">
                          MANUAL_REFUND_REQUIRED
                        </option>
                        <option value="REFUNDED">REFUNDED</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        defaultValue={order.trackingNumber}
                        placeholder="Add tracking code"
                        onBlur={(e) => {
                          if (e.target.value !== order.trackingNumber) {
                            void handleUpdateOrder(order.id, {
                              trackingNumber: e.target.value,
                            });
                          }
                        }}
                        className="h-9 w-40 border border-[var(--border)] bg-[var(--bg)] px-2.5 text-xs"
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {/* TAB 3: REGISTERED USERS */}
      {tab === "users" && (
        <div className="overflow-x-auto border border-[var(--border)] bg-[var(--white)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border)] bg-[var(--bg)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[var(--bg)]/50">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">
                    {u.email}
                  </td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">
                    {u.phone || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-block px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                        u.role === "ADMIN"
                          ? "bg-[var(--olive)] text-[var(--white)]"
                          : "border border-[var(--border)] text-[var(--text)]"
                      )}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--text-muted)]">
                    {u._count.orders} orders • {u._count.addresses} addresses •{" "}
                    {u._count.reviews} reviews
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editing ? "Edit Product" : "Add Product"}
        >
          <div
            className="fixed inset-0 bg-[var(--text)]/40"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg border border-[var(--border)] bg-[var(--bg)] p-6 shadow-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4">
              <h2 className="font-serif text-xl text-[var(--text)]">
                {editing ? "Edit Product & Offer" : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 hover:text-[var(--olive)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-[var(--text)]">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Fabric / Subcategory
                  </label>
                  <input
                    type="text"
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Base Price (INR)
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={basePrice}
                    onChange={(e) => setBasePrice(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Offer Discount
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Discount Type
                  </label>
                  <select
                    value={discountType}
                    onChange={(e) =>
                      setDiscountType(e.target.value as "percent" | "fixed")
                    }
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  >
                    <option value="percent">% Off</option>
                    <option value="fixed">₹ Flat Off</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Stock Per Size
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={stockPerSize}
                    onChange={(e) => setStockPerSize(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Badge (optional)
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="Best Seller / Festive Offer"
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-[var(--text)]">
                  Product Image (Browse from PC/Mobile or paste URL)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="/images/collection/... or https://..."
                    className="h-10 flex-1 border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    disabled={uploadingImage}
                    onClick={() => fileInputRef.current?.click()}
                    className="h-10 gap-1.5 px-3 shrink-0"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingImage ? "Uploading..." : "Browse"}
                  </Button>
                </div>
                {imageUrl && (
                  <div className="relative h-24 w-20 overflow-hidden border border-[var(--border)] bg-[var(--white)]">
                    <Image
                      src={imageUrl}
                      alt="Product preview"
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[var(--text)]">
                  Sizes (comma separated)
                </label>
                <input
                  type="text"
                  value={sizesText}
                  onChange={(e) => setSizesText(e.target.value)}
                  className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Colour Name
                  </label>
                  <input
                    type="text"
                    value={colorName}
                    onChange={(e) => setColorName(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[var(--text)]">
                    Colour Hex
                  </label>
                  <input
                    type="text"
                    value={colorHex}
                    onChange={(e) => setColorHex(e.target.value)}
                    className="h-10 w-full border border-[var(--border)] bg-[var(--white)] px-3 text-sm"
                  />
                </div>
              </div>

              {error && (
                <p className="border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editing
                      ? "Save Changes"
                      : "Create Product"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

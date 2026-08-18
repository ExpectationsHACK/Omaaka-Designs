import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/data";
import RevenueTrendChart from "@/components/admin/RevenueTrendChart";
import HorizontalBarList from "@/components/admin/HorizontalBarList";
import {
  BoxIcon,
  ReceiptIcon,
  DocumentIcon,
  UsersIcon,
  TrendingUpIcon,
  AlertTriangleIcon,
} from "@/components/icons";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  fulfilled: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  // eslint-disable-next-line react-hooks/purity -- a rolling 30-day analytics window needs the real current time
  const now = Date.now();
  const since = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString();

  const [
    { count: productCount },
    { count: orderCount },
    { count: postCount },
    { count: userCount },
    recentOrdersRes,
    lowStockRes,
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("blog_posts").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("id, status, total, created_at").gte("created_at", since),
    supabase.from("product_sizes").select("size, stock, product_id, products(name)").lte("stock", 3),
  ]);

  const recentOrders = recentOrdersRes.data ?? [];
  const orderIds = recentOrders.map((o) => o.id);
  const { data: recentItems } =
    orderIds.length > 0
      ? await supabase.from("order_items").select("product_name, qty").in("order_id", orderIds)
      : { data: [] as { product_name: string; qty: number }[] };

  const revenue30d = recentOrders.reduce((sum, o) => sum + Number(o.total), 0);
  const avgOrderValue = recentOrders.length > 0 ? revenue30d / recentOrders.length : 0;

  const stats = [
    { label: "Products", value: productCount ?? 0, href: "/admin/products", icon: BoxIcon },
    { label: "Orders", value: orderCount ?? 0, href: "/admin/orders", icon: ReceiptIcon },
    { label: "Blog Posts", value: postCount ?? 0, href: "/admin/blog", icon: DocumentIcon },
    { label: "Accounts", value: userCount ?? 0, href: "/admin/users", icon: UsersIcon },
  ];

  const lowStock = (lowStockRes.data ?? []) as unknown as {
    size: string;
    stock: number;
    product_id: string;
    products: { name: string } | null;
  }[];

  // Revenue trend — last 14 days
  const trendDays = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (13 - i));
    const dayKey = d.toISOString().slice(0, 10);
    const revenue = recentOrders
      .filter((o) => o.created_at.slice(0, 10) === dayKey)
      .reduce((sum, o) => sum + Number(o.total), 0);
    return { label: d.toLocaleDateString("en-US", { day: "numeric", month: "short" }), revenue };
  });

  // Order status breakdown
  const statusCounts = recentOrders.reduce<Record<string, number>>((acc, o) => {
    acc[o.status] = (acc[o.status] ?? 0) + 1;
    return acc;
  }, {});

  // Top products by units sold
  const productTotals = (recentItems ?? []).reduce<Record<string, number>>((acc, item) => {
    acc[item.product_name] = (acc[item.product_name] ?? 0) + item.qty;
    return acc;
  }, {});
  const topProducts = Object.entries(productTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([label, value]) => ({ label, value, display: `${value} sold` }));

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className="border border-line bg-white p-5 hover:border-ink transition-colors"
            >
              <Icon className="w-5 h-5 text-blush mb-3" />
              <p className="text-3xl font-display mb-1">{s.value}</p>
              <p className="text-xs tracking-[0.15em] uppercase text-ink/50">{s.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium text-ink/50 mb-1">
            Revenue (30 days)
          </p>
          <p className="text-2xl font-display flex items-center gap-2">
            <TrendingUpIcon className="w-5 h-5 text-blush" />
            {formatPrice(revenue30d)}
          </p>
        </div>
        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium text-ink/50 mb-1">
            Orders (30 days)
          </p>
          <p className="text-2xl font-display">{recentOrders.length}</p>
        </div>
        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium text-ink/50 mb-1">
            Avg. Order Value
          </p>
          <p className="text-2xl font-display">{formatPrice(avgOrderValue)}</p>
        </div>
      </div>

      <div className="border border-line bg-white p-6 mb-6">
        <p className="text-xs tracking-[0.15em] uppercase font-medium mb-6">
          Revenue — Last 14 Days
        </p>
        <RevenueTrendChart days={trendDays} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-4">
            Top Products (30 days)
          </p>
          <HorizontalBarList items={topProducts} emptyLabel="No sales in this period yet." />
        </div>

        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-4">Order Status</p>
          {Object.keys(statusCounts).length === 0 ? (
            <p className="text-sm text-ink/50">No orders in this period yet.</p>
          ) : (
            <ul className="space-y-3">
              {Object.entries(statusCounts).map(([status, count]) => (
                <li key={status} className="flex items-center justify-between">
                  <span
                    className={`text-[10px] tracking-[0.15em] uppercase font-medium px-2 py-1 ${
                      statusStyles[status] ?? "bg-cream-soft text-ink/50"
                    }`}
                  >
                    {status}
                  </span>
                  <span className="text-sm font-medium">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border border-line bg-white p-6">
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-4 flex items-center gap-2">
            <AlertTriangleIcon className="w-4 h-4 text-amber-600" />
            Low Stock ({lowStock.length})
          </p>
          {lowStock.length === 0 ? (
            <p className="text-sm text-ink/50">Nothing is running low.</p>
          ) : (
            <ul className="space-y-2 max-h-48 overflow-y-auto">
              {lowStock.map((s, i) => (
                <li key={i} className="flex justify-between text-sm">
                  <Link href={`/admin/products/${s.product_id}/edit`} className="hover:underline truncate pr-2">
                    {s.products?.name ?? "Unknown"} — {s.size}
                  </Link>
                  <span className={`shrink-0 ${s.stock === 0 ? "text-red-600" : "text-amber-600"}`}>
                    {s.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

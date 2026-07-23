import { Boxes, IndianRupee, PackageCheck, TriangleAlert } from "lucide-react";
import { formatCurrency } from "../utils/validation";

export default function DashboardStats({ products }) {
  const totalStock = products.reduce(
    (total, product) => total + Number(product.qty || 0),
    0,
  );
  const lowStock = products.filter(
    (product) => Number(product.qty) > 0 && Number(product.qty) <= 5,
  ).length;
  const inventoryValue = products.reduce(
    (total, product) =>
      total +
      Number(product.offerPrice ?? product.price ?? 0) * Number(product.qty || 0),
    0,
  );

  const cards = [
    {
      label: "Products",
      value: products.length,
      note: "Active catalogue",
      icon: Boxes,
      tone: "violet",
    },
    {
      label: "Units in stock",
      value: totalStock,
      note: "Across all products",
      icon: PackageCheck,
      tone: "green",
    },
    {
      label: "Low stock",
      value: lowStock,
      note: "Five units or fewer",
      icon: TriangleAlert,
      tone: "orange",
    },
    {
      label: "Inventory value",
      value: formatCurrency(inventoryValue),
      note: "At current offer price",
      icon: IndianRupee,
      tone: "blue",
    },
  ];

  return (
    <section className="stats-grid" aria-label="Inventory summary">
      {cards.map(({ label, value, note, icon: Icon, tone }) => (
        <article className="stat-card" key={label}>
          <div className={`stat-card__icon stat-card__icon--${tone}`}>
            <Icon size={20} />
          </div>
          <div>
            <p>{label}</p>
            <strong>{value}</strong>
            <small>{note}</small>
          </div>
        </article>
      ))}
    </section>
  );
}

import { initials, avatarColor } from "@/lib/helpers";

export default function Avatar({ customer, size = "md" }) {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-16 w-16 text-lg",
  };

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-white ${
        sizes[size]
      } ${avatarColor(customer.customerNo || customer.id)}`}
    >
      {initials(customer)}
    </span>
  );
}

export function fullName(customer) {
  return `${customer.firstName} ${customer.lastName}`;
}

export function initials(customer) {
  return `${customer.firstName?.[0] || ""}${customer.lastName?.[0] || ""}`.toUpperCase();
}

const AVATAR_PALETTE = [
  "bg-brand-700",
  "bg-navy-800",
  "bg-brand-900",
  "bg-navy-700",
  "bg-brand-600",
];

export function avatarColor(seed) {
  const code = String(seed)
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return AVATAR_PALETTE[code % AVATAR_PALETTE.length];
}

/** Attach the branch object onto a customer record. */
export function enrichCustomer(customer, { branches }) {
  return {
    ...customer,
    branch: branches.find((b) => b.id === customer.branchId) || null,
  };
}
export function enrichCustomerList(customers, refs) {
  return customers.map((c) => enrichCustomer(c, refs));
}

/** Attach customer + branch objects onto an account record. */
export function enrichAccount(account, { customers, branches }) {
  return {
    ...account,
    customer: customers.find((c) => c.id === account.customerId) || null,
    branch: branches.find((b) => b.id === account.branchId) || null,
  };
}
export function enrichAccountList(accounts, refs) {
  return accounts.map((a) => enrichAccount(a, refs));
}

/** Attach the account (and its owning customer) onto a transaction record. */
export function enrichTransaction(txn, { accounts, customers }) {
  const account = accounts.find((a) => a.id === txn.accountId) || null;
  return {
    ...txn,
    account,
    customer: account ? customers.find((c) => c.id === account.customerId) || null : null,
  };
}
export function enrichTransactionList(records, refs) {
  return records.map((t) => enrichTransaction(t, refs));
}

/** Attach customer + account objects onto a loan record. */
export function enrichLoan(loan, { customers, accounts }) {
  return {
    ...loan,
    customer: customers.find((c) => c.id === loan.customerId) || null,
    account: accounts.find((a) => a.id === loan.accountId) || null,
  };
}
export function enrichLoanList(loans, refs) {
  return loans.map((l) => enrichLoan(l, refs));
}

export function formatCurrency(amount) {
  if (amount === null || amount === undefined) return "—";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString) {
  if (!dateString) return "—";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-NG", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function yearsSince(dateString) {
  if (!dateString) return null;
  const start = new Date(dateString);
  if (Number.isNaN(start.getTime())) return null;
  return Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
}

export function customerStatusStyles(status) {
  switch (status) {
    case "Active":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "Dormant":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    case "Suspended":
      return "bg-red-50 text-red-700 ring-red-600/20";
    default:
      return "bg-slate-100 text-slate-600 ring-slate-500/20";
  }
}

export function accountStatusStyles(status) {
  switch (status) {
    case "Active":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "Dormant":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    case "Suspended":
      return "bg-red-50 text-red-700 ring-red-600/20";
    case "Closed":
      return "bg-slate-100 text-slate-600 ring-slate-500/20";
    default:
      return "bg-slate-100 text-slate-600 ring-slate-500/20";
  }
}

export function loanStatusStyles(status) {
  switch (status) {
    case "Disbursed":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "Approved":
      return "bg-brand-50 text-brand-700 ring-brand-600/20";
    case "Pending":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    case "Repaid":
      return "bg-slate-100 text-slate-600 ring-slate-500/20";
    case "Rejected":
      return "bg-red-50 text-red-700 ring-red-600/20";
    default:
      return "bg-slate-100 text-slate-600 ring-slate-500/20";
  }
}

export function transactionTypeStyles(type) {
  return type === "Deposit"
    ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
    : "bg-red-50 text-red-700 ring-red-600/20";
}

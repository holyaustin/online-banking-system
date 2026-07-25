import { readCollection } from "@/lib/db";
import PageHeader from "@/components/PageHeader";
import BranchCard from "@/components/BranchCard";

export const metadata = { title: "Branches | Poly Unwana Microfinance Bank" };

export default async function BranchesPage() {
  const [branches, customers] = await Promise.all([
    readCollection("branches"),
    readCollection("customers"),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Network"
        title="Branches"
        description="Every branch of Poly Unwana Microfinance Bank, with a live count of registered customers."
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <BranchCard
              key={b.id}
              branch={b}
              customerCount={customers.filter((c) => c.branchId === b.id).length}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

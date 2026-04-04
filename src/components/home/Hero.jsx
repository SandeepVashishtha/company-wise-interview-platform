import companies from "@/data/companies.json";
import CompanyCard from "@/components/CompanyCard";
export default function Hero() {

    const sortedCompanies = [...companies].sort((a, b) =>
        a.name.localeCompare(b.name)
      );

    return (
        <section className="min-h-screen p-10">
            <h1 className="text-xl font-bold mb-4">
                This is Website for Company wise Interview Questions
            </h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sortedCompanies.map((company) => (
                <CompanyCard key={company.slug} company={company} />
                ))}
            </div>
        </section>
    );
};

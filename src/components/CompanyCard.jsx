import Link from "next/link";

export default function CompanyCard({company}){
    return(
      <Link href={`/company/${company.slug}`}>
      <div className="p-6 rounded-2xl border shadow hover:shadow-lg transition cursor-pointer">
          <h2 className="text-xl font-bold">{company.name}</h2>
          <p className="text-sm text-gray-500">{company.count} Questions</p>
      </div>
      </Link>
    );
}

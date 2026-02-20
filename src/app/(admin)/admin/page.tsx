import Link from "next/link";
export default function Page() {
  return (
    <div>
      <p className="text-4xl">ini /admin</p>
      <div>
        <Link href="/admin/dashboard" className="text-yellow-500">
          dashboard
        </Link>
      </div>
      <div>
        <Link href="/admin/users" className="text-yellow-500">
          users
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function Page() {
  return (
    <main>
      <div>ini dashboard users</div>

      <Link href="/admin" className="text-blue-400">
        back
      </Link>
    </main>
  );
}

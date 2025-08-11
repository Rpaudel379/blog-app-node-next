import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Blog Not Found</h2>
      <Link href="/">Return to all blogs</Link>
    </div>
  );
}

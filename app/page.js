import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <main className="flex w-full max-w-3xl flex-col items-center gap-10 py-24 px-10 bg-slate-50 rounded-lg shadow-lg">
        <Image
          src="/images/book1.png"
          alt="The Cozy Corner"
          width={120}
          height={160}
          priority
        />

        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight" style={{ color: '#1e293b' }}>
            Welcome to The Cozy Corner
          </h1>
          <p className="mt-4" style={{ color: '#1e293b' }}>
            A cozy online bookstore with hand-picked recommendations for every
            reader.
          </p>
        </div>

        <div className="flex gap-4">
          <Link
            href="/books"
            className="flex h-12 items-center justify-center rounded-full bg-slate-700 px-6 text-white hover:bg-slate-800"
          >
            Browse Books
          </Link>

          <Link
            href="/about"
            className="flex h-12 items-center justify-center rounded-full border-2 border-slate-700 px-6 text-slate-700 hover:bg-slate-100"
          >
            Learn More
          </Link>
        </div>
      </main>
    </div>
  );
}

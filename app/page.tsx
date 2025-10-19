import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center items-center min-h-screen ">
        <Link
          href="/dashboard"
          className="text-3xl text-center transition ease-in duration-700 hover:scale-125 
             hover:bg-gradient-to-r hover:from-red-500 hover:via-purple-800 hover:to-pink-600 
             hover:text-transparent hover:bg-clip-text"
        >
          Dashboard
        </Link>
      </div>
    </>
  );
}

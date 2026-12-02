import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen flex flex-col items-center bg-blue-100 p-4">
      <h1 className="text-4xl font-bold text-blue-800 mb-3">
        OAuth App
      </h1>

      {session?.user ? (
        <div className="bg-white rounded-xl p-4">
          
          <h2 className="text-2xl font-bold text-blue-800">
            Hello, {session.user.name}
          </h2>
          <p className="text-black">
            Email: {session.user.email}
          </p>

        </div>
      ) : (

        <a
          href="/api/auth/signin"
          className="bg-blue-800 text-white rounded-lg p-3"
        >
          Sign in with GitHub
        </a>
      )}
    </main>
  );
}
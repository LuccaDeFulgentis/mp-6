import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen flex flex-col items-center bg-blue-100 p-4">
      <h1 className="text-4xl font-bold text-blue-800 mb-3">
        OAuth App
      </h1>

      

      {session?.user ? (
          <div className="bg-white rounded-xl p-4 flex flex-col items-center">
            {session.user.image && (
          <img src={session.user.image} alt="Profile picture" className="w-24 h-24 rounded-full mb-3 items-center"/>
          )}
        
          <h2 className="text-2xl font-bold text-blue-800">
            Name: {session.user.name}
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
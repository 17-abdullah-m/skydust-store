import Link from "next/link";
import { AuthDivider, GoogleSignInButton } from "../components/GoogleSignInButton";

export function LoginForm() {
  return (
    <div className="mt-8 space-y-5">
      <GoogleSignInButton label="Sign in with Google" />
      <AuthDivider />
      <div className="space-y-5">
      <div>
        <label htmlFor="email" className="text-sm text-neutral-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          disabled
          autoComplete="email"
          className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
        />
      </div>
      <div>
        <label htmlFor="password" className="text-sm text-neutral-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          disabled
          autoComplete="current-password"
          className="mt-2 w-full border border-neutral-300 px-3 py-3 text-sm outline-none focus:border-black"
        />
      </div>
      <button
        type="button"
        disabled
        className="w-full bg-black py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        Log in
      </button>
      <p className="text-center text-sm text-neutral-500">
        New to SKYDUST?{" "}
        <Link href="/signup" className="font-medium text-black underline underline-offset-4">
          Create a company account
        </Link>
      </p>
      </div>
    </div>
  );
}

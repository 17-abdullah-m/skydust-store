import Image from "next/image";
import { SiteHeader } from "../components/SiteChrome";
import { SignUpForm } from "./SignUpForm";

export default function SignUpPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-white text-neutral-900">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-5 py-16">
        <Image
          src="/skydust-wordmark.png"
          alt="SKYDUST"
          width={411}
          height={70}
          unoptimized
          className="mx-auto h-8 w-auto"
          style={{ width: "auto", height: 32 }}
        />
        <h1 className="mt-8 text-center text-2xl font-medium">
          Create your company
        </h1>
        <p className="mt-2 text-center text-sm text-neutral-500">
          Account creation is unavailable in this storefront preview.
        </p>
        <SignUpForm />
      </main>
    </div>
  );
}

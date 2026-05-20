"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=960&h=720&fit=crop&q=80";

function SendIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export default function NewsletterCta() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmail("");
  }

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative flex min-h-[300px] flex-col lg:min-h-[340px] lg:flex-row">
        <div className="relative h-64 w-full lg:absolute lg:left-0 lg:top-0 lg:h-full lg:w-[42%]">
          <Image
            src={CTA_IMAGE}
            alt="Woman in black coat against concrete wall"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center"
          />
        </div>

        <div
          className="relative flex flex-1 items-center bg-black px-8 py-12 sm:px-12 lg:ml-[38%] lg:px-14 lg:py-16 lg:[clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]"
        >
          <div className="w-full max-w-lg lg:pl-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Sign up now &amp; get 10% off
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex max-w-md flex-col gap-0 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-white px-4 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#5c5346] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
              >
                <SendIcon />
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

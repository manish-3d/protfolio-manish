import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <p className="label">404</p>
      <div className="prose">
        <p>
          That page isn&apos;t here. Return <Link href="/">home</Link>.
        </p>
      </div>
    </section>
  );
}

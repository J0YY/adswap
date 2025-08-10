import Head from "next/head";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import FloatingChipDemo from "@/components/FloatingChipDemo";

export default function Demo() {
  return (
    <>
      <Head>
        <title>Live Demo — AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="text-white">
          <section className="max-w-4xl mx-auto px-6 md:px-8 py-10">
            <h1 className="text-2xl font-semibold mb-2">Partner article (demo)</h1>
            <p className="text-white/70 mb-6">
              Click the chip in the bottom-right to remove ads for this domain. This demo simulates the flow with a fake
              balance.
            </p>
          </section>
          {/* Demo article with ad slots */}
          <article className="relative max-w-4xl mx-auto px-6 md:px-8 pb-24">
            <div className="prose prose-invert">
              <h2>How to ship faster with fewer meetings</h2>
              <p>
                High-output teams bias toward async collaboration, well-defined interfaces, and tight feedback loops.
                The following practices have helped us maintain momentum without sacrificing quality.
              </p>
            </div>
            <div data-demo-ad className="my-6 h-40 rounded-xl border border-white/10 grid place-items-center text-white/60">
              AD SLOT — 728×90
            </div>
            <div className="prose prose-invert">
              <h3>1. Align on outcomes, not tasks</h3>
              <p>
                Replace status meetings with crisp written goals, success metrics, and short daily updates. This reduces
                coordination overhead while keeping accountability high.
              </p>
            </div>
            <div data-demo-ad className="my-6 h-64 rounded-xl border border-white/10 grid place-items-center text-white/60">
              AD SLOT — 300×250
            </div>
            <div className="prose prose-invert">
              <h3>2. Ship thin slices</h3>
              <p>
                Prioritize vertical slices that deliver end-to-end value. Smaller PRs, fewer hidden dependencies, and
                faster review cycles.
              </p>
            </div>
          </article>
        </main>
        <FloatingChipDemo />
      </Layout>
    </>
  );
}



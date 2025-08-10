import Head from "next/head";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";

export default function PaymentSuccess() {
  return (
    <>
      <Head>
        <title>Payment successful - AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-16 text-white">
          <h1 className="text-3xl font-semibold mb-2">Payment successful</h1>
          <p className="text-white/70">Your premium access is active. Enjoy the features!</p>
          <Link href="/dashboard" className="inline-block mt-6">
            <Button>Go to dashboard</Button>
          </Link>
        </main>
      </Layout>
    </>
  );
}



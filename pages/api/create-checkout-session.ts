import type { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";
import supabaseAdmin from "@/lib/supabaseAdmin";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { userId } = req.body as { userId?: string };
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  const paymentsEnabled = process.env.ENABLE_PAYMENTS === "true";
  if (!paymentsEnabled) {
    await supabaseAdmin
      .from("profiles")
      .upsert({ id: userId, is_premium: true }, { onConflict: "id" });
    return res.status(200).json({ demo: true });
  }

  const priceId = process.env.STRIPE_PRICE_ID_PREMIUM;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (!priceId || !appUrl) {
    return res.status(500).json({ error: "Missing STRIPE_PRICE_ID_PREMIUM or NEXT_PUBLIC_APP_URL" });
  }

  try {
    // Look up existing customer id on profile
    const { data: profile, error: profileErr } = await supabaseAdmin
      .from("profiles")
      .select("id, stripe_customer_id")
      .eq("id", userId)
      .maybeSingle();
    if (profileErr) throw profileErr;

    let customerId = profile?.stripe_customer_id as string | null;
    if (!customerId) {
      // Get user email from Supabase Auth
      const { data: userRes, error: userErr } = await supabaseAdmin.auth.admin.getUserById(userId);
      if (userErr || !userRes?.user) {
        throw new Error("Unable to fetch user for Stripe customer creation");
      }
      const email = userRes.user.email || undefined;
      const customer = await stripe.customers.create({
        email,
        metadata: { supabase_user_id: userId },
      });
      customerId = customer.id;
      await supabaseAdmin
        .from("profiles")
        .upsert({ id: userId, stripe_customer_id: customerId }, { onConflict: "id" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${appUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/upgrade`,
    });

    return res.status(200).json({ id: session.id, url: session.url });
  } catch (err: unknown) {
    console.error("Failed to create checkout session", err);
    return res.status(500).json({ error: "Failed to create Stripe session" });
  }
}



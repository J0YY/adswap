import type { NextApiRequest, NextApiResponse } from "next";
import getRawBody from "raw-body";
import Stripe from "stripe";
import supabaseAdmin from "@/lib/supabaseAdmin";

export const config = {
  api: { bodyParser: false },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end("Method not allowed");

  const paymentsEnabled = process.env.ENABLE_PAYMENTS === "true";
  if (!paymentsEnabled) {
    return res.status(200).json({ received: true, demo: true });
  }

  const sig = req.headers["stripe-signature"] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string;

  if (!sig || !webhookSecret) {
    return res.status(400).send("Missing stripe signature or webhook secret");
  }

  let event: Stripe.Event;
  try {
    const buf = await getRawBody(req);
    event = stripe.webhooks.constructEvent(buf, sig, webhookSecret);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("Webhook signature verification failed.", message);
    return res.status(400).send(`Webhook Error: ${message}`);
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const customerId = session.customer as string | null;
        if (customerId) {
          await supabaseAdmin
            .from("profiles")
            .update({ is_premium: true })
            .eq("stripe_customer_id", customerId);
        }
        break;
      }
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string | null;
        if (customerId) {
          await supabaseAdmin
            .from("profiles")
            .update({ is_premium: false })
            .eq("stripe_customer_id", customerId);
        }
        break;
      }
      default: {
        // ignore other events for now
      }
    }
  } catch (err: unknown) {
    console.error("Error handling webhook event", event?.type, err);
    return res.status(500).end("Webhook handler failed");
  }

  return res.status(200).json({ received: true });
}



"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  CalendarDays,
  CreditCard,
  House,
  MapPin,
  Phone,
  ReceiptText,
  ShoppingCart,
} from "lucide-react";
import { getUserOrders } from "@/actions/cart.actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { OrderI } from "@/types/order.type";

async function requestUserOrders(): Promise<OrderI[]> {
  const response = await getUserOrders();
  if (!Array.isArray(response)) {
    throw new Error("Unable to load your orders. Please try again.");
  }
  return response;
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load your orders. Please try again.";
}

export default function AllOrdersPage() {
  const [orders, setOrders] = useState<OrderI[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadOrders() {
      try {
        const response = await requestUserOrders();
        if (isActive) setOrders(response);
      } catch (caughtError) {
        console.error(caughtError);
        if (isActive) setError(getErrorMessage(caughtError));
      } finally {
        if (isActive) setIsLoading(false);
      }
    }

    void loadOrders();
    return () => {
      isActive = false;
    };
  }, []);

  async function retryOrders() {
    setIsLoading(true);
    setError(null);

    try {
      setOrders(await requestUserOrders());
    } catch (caughtError) {
      console.error(caughtError);
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-5xl font-black">Loading ........</h2>
        <Spinner className="size-7" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-3xl font-black">Unable to load orders</h2>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={retryOrders}>Try again</Button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <Button variant="link" className="text-6xl">
          <Link
            href="/products"
            className="flex flex-col items-center justify-center gap-4"
          >
            Go Shopping <ShoppingCart className="size-9" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto my-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Orders</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ReceiptText className="size-6" />
          </span>
          <h1 className="font-heading text-3xl font-bold">My Orders</h1>
        </div>
        <p className="mt-2 text-muted-foreground">
          You have{" "}
          <span className="font-semibold text-primary">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 space-y-4">
          {orders.map((order) => {
            const paymentLabel =
              order.paymentMethodType === "cash"
                ? "Cash on Delivery"
                : order.paymentMethodType === "card"
                  ? "Card"
                  : order.paymentMethodType;
            const PaymentIcon =
              order.paymentMethodType === "cash" ? Banknote : CreditCard;
            const date = new Date(order.createdAt);

            return (
              <Card
                key={order._id}
                className="rounded-2xl py-0 shadow-sm"
              >
                <CardContent className="space-y-5 p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="space-y-1">
                      <h2 className="text-lg font-semibold">
                        Order #{order._id}
                      </h2>
                      <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="size-4" />
                        {Number.isNaN(date.getTime())
                          ? order.createdAt
                          : date.toLocaleDateString(undefined, {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="h-7 gap-1">
                        <PaymentIcon />
                        {paymentLabel}
                      </Badge>
                      <Badge
                        variant={order.isPaid ? "default" : "secondary"}
                        className="h-7"
                      >
                        {order.isPaid ? "Paid" : "Payment pending"}
                      </Badge>
                      <Badge
                        variant={order.isDelivered ? "default" : "secondary"}
                        className="h-7"
                      >
                        {order.isDelivered ? "Delivered" : "In transit"}
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    {order.cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted text-muted-foreground">
                          <Image
                            src={item.product.imageCover}
                            alt={item.product.title}
                            width={160}
                            height={160}
                            className="size-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold">{item.product.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.price} EGP per unit
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className="text-sm text-muted-foreground">
                            Qty: {item.count}
                          </span>
                          <p className="text-right font-bold">
                            {item.count * item.price}{" "}
                            <span className="text-sm font-normal text-muted-foreground">
                              EGP
                            </span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <h3 className="flex items-center gap-2 font-semibold">
                        <House className="size-4 text-primary" />
                        Shipping Address
                      </h3>
                      <p className="flex items-start gap-2 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 size-4 shrink-0" />
                        <span>
                          {order.shippingAddress.details},{" "}
                          {order.shippingAddress.city}
                        </span>
                      </p>
                      <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="size-4 shrink-0" />
                        {order.shippingAddress.phone}
                      </p>
                    </div>

                    <div className="flex items-end justify-between border-t pt-4 md:justify-end md:gap-6 md:border-t-0 md:pt-0">
                      <span className="font-semibold">Order Total</span>
                      <span className="text-2xl font-bold">
                        {order.totalOrderPrice}{" "}
                        <span className="text-sm font-normal text-muted-foreground">
                          EGP
                        </span>
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          <Separator />

          <Link
            href="/products"
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, FileCheck2, PawPrint } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState, PageSkeleton } from '../components/ui/Feedback';
import { formatCurrency } from '../lib/format';
import { orderService } from '../services/orderService';
import { OrderRecord } from '../types';

export default function OrderConfirmationPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!orderNumber) return;
    orderService.getOrderByNumber(orderNumber).then((found) => {
      if (active) {
        setOrder(found || null);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [orderNumber]);

  if (loading) return <PageSkeleton />;

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          title="Order record not found"
          description="Check your order history from your profile page or continue exploring Happy Tails."
          actionLabel="Go Home"
          onAction={() => {
            window.location.href = '/';
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] p-8 sm:p-10 space-y-6 text-center">
        <div className="w-16 h-16 rounded-full bg-[#2F7D4F]/15 text-[#2F7D4F] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10]">
            Thank You From Happy Tails
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
            Order #{order.orderNumber} Confirmed
          </h1>
          <p className="text-sm text-[#6B5F59]">
            A confirmation summary has been prepared for <strong>{order.shippingAddress.email}</strong>.
          </p>
        </div>

        {order.prescription ? (
          <div className="rounded-[20px] bg-white border border-[#C98A1B]/40 p-4 text-left flex items-center gap-3.5">
            <FileCheck2 className="w-6 h-6 text-[#C98A1B] shrink-0" />
            <div>
              <p className="text-sm font-bold text-[#1E1512]">
                Prescription Attached: {order.prescription.fileName}
              </p>
              <p className="text-xs text-[#6B5F59]">
                Status: <strong className="text-[#C98A1B]">{order.prescription.status}</strong> — Our licensed veterinary pharmacist will verify before dispatch.
              </p>
            </div>
          </div>
        ) : null}

        <div className="rounded-[22px] bg-white border border-[#E7DDD3] p-6 text-left space-y-3">
          <h2 className="text-base font-bold text-[#1E1512]">Items Ordered</h2>
          <div className="divide-y divide-[#E7DDD3]/70">
            {order.items.map((item) => (
              <div key={item.id} className="py-2.5 flex justify-between text-sm">
                <span className="text-[#1E1512]">
                  {item.quantity}× {item.name}
                </span>
                <span className="font-bold tabular-nums text-[#1E1512]">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E7DDD3] flex justify-between text-base font-extrabold text-[#1E1512] tabular-nums">
            <span>Total Paid (Demo)</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/profile">
            <Button variant="primary">View Orders in Profile</Button>
          </Link>
          <Link to="/">
            <Button variant="secondary">
              <PawPrint className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

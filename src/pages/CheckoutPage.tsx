import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, FileUp, Lock, ShieldAlert, Truck } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/Feedback';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../lib/format';
import { orderService } from '../services/orderService';
import { PrescriptionUpload } from '../types';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  street: z.string().min(4, 'Enter your street address'),
  city: z.string().min(2, 'Enter your city'),
  postalCode: z.string().min(3, 'Enter your postal code'),
  deliveryMethod: z.enum(['Standard', 'Express', 'Clinic Pickup']),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { user } = useAuth();
  const {
    items,
    subtotal,
    discountAmount,
    shippingEstimate,
    hasRxItems,
    clearCart,
  } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [prescription, setPrescription] = useState<PrescriptionUpload | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      street: '',
      city: '',
      postalCode: '',
      deliveryMethod: 'Standard',
    },
  });

  const deliveryMethod = watch('deliveryMethod');
  const deliveryCost =
    deliveryMethod === 'Express'
      ? 14.95
      : deliveryMethod === 'Clinic Pickup'
        ? 0
        : shippingEstimate;
  const finalTotal = Number(Math.max(0, subtotal - discountAmount + deliveryCost).toFixed(2));

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          title="No items in checkout"
          description="Add accessories, medicines, or starter combos before checking out."
          actionLabel="Browse Store"
          onAction={() => navigate('/accessories')}
        />
      </div>
    );
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const reader = new FileReader();
    reader.onload = () => {
      setPrescription({
        fileName: file.name,
        fileSizeLabel: `${sizeKb} KB`,
        previewDataUrl: file.type.startsWith('image/') ? String(reader.result) : undefined,
        uploadedAt: new Date().toISOString(),
        status: 'Pending verification',
      });
      showToast('Prescription attached for pharmacy review.', 'success');
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    if (hasRxItems && !prescription) {
      showToast('Please upload a prescription file for Rx items in your cart.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const order = await orderService.createOrder({
        items,
        subtotal,
        discount: discountAmount,
        shipping: deliveryCost,
        total: finalTotal,
        deliveryMethod: values.deliveryMethod,
        shippingAddress: {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          street: values.street,
          city: values.city,
          postalCode: values.postalCode,
        },
        prescription: prescription || undefined,
        status: hasRxItems ? 'Pending Rx Verification' : 'Confirmed',
      });
      clearCart();
      showToast(`Order ${order.orderNumber} placed!`, 'success');
      navigate(`/order-confirmation/${order.orderNumber}`);
    } catch {
      showToast('Unable to submit order. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <Link to="/cart" className="text-sm font-semibold text-[#6B1F10] hover:underline">
          ← Back to Cart
        </Link>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512] mt-2">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Shipping Info */}
          <section className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#1E1512]">1. Contact &amp; Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Full Name</label>
                <input
                  {...register('fullName')}
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.fullName ? <p className="text-xs text-[#C23B2E] mt-1">{errors.fullName.message}</p> : null}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Email</label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.email ? <p className="text-xs text-[#C23B2E] mt-1">{errors.email.message}</p> : null}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Phone</label>
                <input
                  {...register('phone')}
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.phone ? <p className="text-xs text-[#C23B2E] mt-1">{errors.phone.message}</p> : null}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Street Address</label>
                <input
                  {...register('street')}
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.street ? <p className="text-xs text-[#C23B2E] mt-1">{errors.street.message}</p> : null}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">City</label>
                <input
                  {...register('city')}
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.city ? <p className="text-xs text-[#C23B2E] mt-1">{errors.city.message}</p> : null}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Postal Code</label>
                <input
                  {...register('postalCode')}
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.postalCode ? <p className="text-xs text-[#C23B2E] mt-1">{errors.postalCode.message}</p> : null}
              </div>
            </div>
          </section>

          {/* Delivery Option */}
          <section className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#1E1512] flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#6B1F10]" />
              2. Delivery Option
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  val: 'Standard' as const,
                  title: 'Standard Delivery',
                  desc: '2–4 business days',
                  price: shippingEstimate === 0 ? 'Free' : formatCurrency(shippingEstimate),
                },
                {
                  val: 'Express' as const,
                  title: 'Express Courier',
                  desc: 'Next business day',
                  price: '$14.95',
                },
                {
                  val: 'Clinic Pickup' as const,
                  title: 'Clinic Pickup',
                  desc: 'Ready in 2 hours',
                  price: 'Free',
                },
              ].map((opt) => (
                <label
                  key={opt.val}
                  className={`rounded-[18px] border p-4 cursor-pointer transition-colors ${
                    deliveryMethod === opt.val
                      ? 'border-[#6B1F10] bg-[#FBF7F2]'
                      : 'border-[#E7DDD3] bg-white hover:bg-[#FBF7F2]'
                  }`}
                >
                  <input
                    type="radio"
                    value={opt.val}
                    {...register('deliveryMethod')}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#1E1512]">{opt.title}</span>
                    <span className="text-xs font-extrabold text-[#6B1F10] tabular-nums">{opt.price}</span>
                  </div>
                  <p className="text-xs text-[#6B5F59]">{opt.desc}</p>
                </label>
              ))}
            </div>
          </section>

          {/* Prescription Upload when needed */}
          {hasRxItems ? (
            <section className="rounded-[24px] bg-[#FBF7F2] border border-[#C23B2E]/35 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#C23B2E] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xl font-bold text-[#1E1512]">
                    3. Veterinary Prescription Upload (Required)
                  </h2>
                  <p className="text-sm text-[#6B5F59] mt-1">
                    Upload a clear photo or PDF of your veterinarian’s signed prescription. Status starts as <strong>Pending verification</strong> while our pharmacist checks dosage.
                  </p>
                </div>
              </div>

              <label className="flex flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-[#E7DDD3] bg-white p-6 cursor-pointer hover:border-[#6B1F10] transition-colors">
                <FileUp className="w-7 h-7 text-[#6B1F10] mb-2" />
                <span className="text-sm font-bold text-[#1E1512]">
                  {prescription ? 'Replace prescription file' : 'Choose prescription photo or PDF'}
                </span>
                <span className="text-xs text-[#6B5F59] mt-1">PNG, JPG, or PDF up to 10MB</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>

              {prescription ? (
                <div className="rounded-[18px] bg-white border border-[#E7DDD3] p-4 flex items-center gap-4">
                  {prescription.previewDataUrl ? (
                    <img
                      src={prescription.previewDataUrl}
                      alt="Prescription preview"
                      className="w-16 h-16 rounded-xl object-cover border border-[#E7DDD3]"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-[#EDE8DE] flex items-center justify-center text-xs font-bold text-[#6B1F10]">
                      PDF
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#1E1512] truncate">{prescription.fileName}</p>
                    <p className="text-xs text-[#6B5F59]">{prescription.fileSizeLabel}</p>
                    <span className="inline-flex items-center gap-1 mt-1 rounded-full bg-[#C98A1B]/15 text-[#C98A1B] px-2.5 py-0.5 text-[11px] font-bold">
                      {prescription.status}
                    </span>
                  </div>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Demo Payment Notice */}
          <section className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#1E1512]">
                {hasRxItems ? '4.' : '3.'} Payment (Demo Mode)
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EDE8DE] px-3 py-1 text-xs font-bold text-[#6B1F10]">
                <Lock className="w-3 h-3" /> Demo Checkout
              </span>
            </div>
            <p className="text-sm text-[#6B5F59]">
              This checkout is a functional demonstration—no real payment card details are collected or charged. Connect Stripe or a local gateway in production.
            </p>
            <div className="rounded-2xl bg-[#FBF7F2] border border-[#E7DDD3] px-4 py-3 text-sm font-semibold text-[#1E1512] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2F7D4F]" />
              Demo Payment Authorized · Test Order Simulation
            </div>
          </section>
        </div>

        {/* Order Review */}
        <aside className="lg:col-span-4 rounded-[26px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-5 sticky top-28">
          <h2 className="text-xl font-extrabold text-[#1E1512]">Order Review</h2>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="font-semibold text-[#1E1512] truncate">
                    {item.quantity}× {item.name}
                  </p>
                </div>
                <span className="font-bold tabular-nums text-[#1E1512] shrink-0">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4 border-t border-[#E7DDD3] text-sm tabular-nums">
            <div className="flex justify-between">
              <span className="text-[#6B5F59]">Subtotal</span>
              <span className="font-semibold text-[#1E1512]">{formatCurrency(subtotal)}</span>
            </div>
            {discountAmount > 0 ? (
              <div className="flex justify-between text-[#2F7D4F]">
                <span>Discount</span>
                <span>-{formatCurrency(discountAmount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-[#6B5F59]">Delivery ({deliveryMethod})</span>
              <span className="font-semibold text-[#1E1512]">
                {deliveryCost === 0 ? 'Free' : formatCurrency(deliveryCost)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E7DDD3] text-lg font-extrabold text-[#1E1512]">
              <span>Total</span>
              <span>{formatCurrency(finalTotal)}</span>
            </div>
          </div>

          <Button type="submit" size="lg" loading={submitting} className="w-full">
            Place Demo Order
          </Button>
        </aside>
      </form>
    </div>
  );
}

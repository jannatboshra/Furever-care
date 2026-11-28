import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PawPrint } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signupSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export function LoginPage() {
  const { login, loginDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    setErrorMsg('');
    try {
      await login(data.email, data.password);
      showToast('Welcome back to Happy Tails!', 'success');
      navigate('/tools');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to sign in');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] p-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="w-12 h-12 rounded-full bg-[#6B1F10] text-white flex items-center justify-center mx-auto">
            <PawPrint className="w-5 h-5" />
          </span>
          <h1 className="text-2xl font-extrabold text-[#1E1512]">Welcome Back</h1>
          <p className="text-sm text-[#6B5F59]">
            Sign in to access your pets’ vaccination calendars, vet visits, and orders.
          </p>
        </div>

        {errorMsg ? (
          <div className="rounded-2xl bg-[#C23B2E]/10 border border-[#C23B2E]/30 p-3 text-xs font-semibold text-[#C23B2E]">
            {errorMsg}
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="claire@happytails.vet"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.email ? <p className="text-xs text-[#C23B2E] mt-1">{errors.email.message}</p> : null}
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#1E1512]">Password</label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#6B1F10] hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.password ? <p className="text-xs text-[#C23B2E] mt-1">{errors.password.message}</p> : null}
          </div>
          <Button type="submit" loading={isSubmitting} className="w-full">
            Sign In
          </Button>
        </form>

        <div className="pt-2 border-t border-[#E7DDD3] space-y-3">
          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={async () => {
              await loginDemo();
              showToast('Signed in with demo account.', 'success');
              navigate('/tools');
            }}
          >
            Try Demo Account (Claire Bennett)
          </Button>
          <p className="text-center text-xs text-[#6B5F59]">
            New to Happy Tails?{' '}
            <Link to="/signup" className="font-bold text-[#6B1F10] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function SignupPage() {
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    setErrorMsg('');
    try {
      await signup(data.name, data.email, data.password, data.phone);
      showToast('Account created! Welcome to Happy Tails.', 'success');
      navigate('/tools');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to sign up');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] p-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="w-12 h-12 rounded-full bg-[#6B1F10] text-white flex items-center justify-center mx-auto">
            <PawPrint className="w-5 h-5" />
          </span>
          <h1 className="text-2xl font-extrabold text-[#1E1512]">Join Happy Tails</h1>
          <p className="text-sm text-[#6B5F59]">
            Create a pet parent account to unlock reminders, appointments, and fast checkout.
          </p>
        </div>

        {errorMsg ? (
          <div className="rounded-2xl bg-[#C23B2E]/10 border border-[#C23B2E]/30 p-3 text-xs font-semibold text-[#C23B2E]">
            {errorMsg}
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Full Name</label>
            <input
              {...register('name')}
              placeholder="Claire Bennett"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.name ? <p className="text-xs text-[#C23B2E] mt-1">{errors.name.message}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.email ? <p className="text-xs text-[#C23B2E] mt-1">{errors.email.message}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Phone (for SMS reminders)</label>
            <input
              {...register('phone')}
              placeholder="+1 (503) 555-0199"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              placeholder="At least 6 characters"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.password ? <p className="text-xs text-[#C23B2E] mt-1">{errors.password.message}</p> : null}
          </div>
          <Button type="submit" loading={isSubmitting} className="w-full">
            Create Account
          </Button>
        </form>

        <p className="text-center text-xs text-[#6B5F59]">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#6B1F10] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [statusMessage, setStatusMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof forgotSchema>>({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (data: z.infer<typeof forgotSchema>) => {
    const msg = await authService.requestPasswordReset(data.email);
    setStatusMessage(msg);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] p-8 space-y-5">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-extrabold text-[#1E1512]">Reset Password</h1>
          <p className="text-sm text-[#6B5F59]">
            Enter the email linked to your Happy Tails profile.
          </p>
        </div>

        {statusMessage ? (
          <div className="rounded-2xl bg-[#2F7D4F]/12 border border-[#2F7D4F]/30 p-4 text-xs font-semibold text-[#2F7D4F]">
            {statusMessage}
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.email ? <p className="text-xs text-[#C23B2E] mt-1">{errors.email.message}</p> : null}
          </div>
          <Button type="submit" loading={isSubmitting} className="w-full">
            Send Reset Instructions
          </Button>
        </form>

        <p className="text-center text-xs text-[#6B5F59]">
          <Link to="/login" className="font-bold text-[#6B1F10] hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

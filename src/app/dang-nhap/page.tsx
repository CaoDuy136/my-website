"use client";

import { ArrowRight, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient } from "@/lib/supabase/client";

const loginSchema = z.object({
  email: z.string().trim().email("Vui lòng nhập địa chỉ email hợp lệ."),
  password: z
    .string()
    .min(6, "Mật khẩu phải có ít nhất 6 ký tự."),
});

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pushToast = useShopStore((s) => s.pushToast);

  const nextParam = searchParams.get("next") ?? "/tai-khoan";
  const safeNext =
    nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/tai-khoan";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(
    searchParams.get("error") === "auth_callback_failed"
      ? "Liên kết xác nhận không hợp lệ hoặc đã hết hạn. Vui lòng thử đăng nhập lại."
      : null
  );
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Thông tin không hợp lệ.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        if (error.message.toLowerCase().includes("invalid login")) {
          setErrorMsg("Email hoặc mật khẩu chưa chính xác.");
        } else if (error.message.toLowerCase().includes("email not confirmed")) {
          setErrorMsg(
            "Tài khoản chưa xác nhận email. Vui lòng kiểm tra hộp thư đến của bạn."
          );
        } else {
          setErrorMsg(error.message);
        }
        setSubmitting(false);
        return;
      }

      pushToast("Đăng nhập thành công!", "success");
      router.push(safeNext);
      router.refresh();
    } catch {
      setErrorMsg("Không thể kết nối tới Supabase Auth. Vui lòng thử lại.");
      setSubmitting(false);
    }
  };

  return (
    <div className="container-shell py-12 sm:py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Aogiaitri.vn Account
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-charcoal">
            Đăng nhập tài khoản
          </h1>
          <p className="mt-1.5 text-sm text-zinc-600">
            Theo dõi lịch sử đơn hàng và truy cập khu vực quản trị.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-charcoal"
            >
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@aogiaitri.vn"
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white pl-10 pr-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-charcoal"
            >
              Mật khẩu
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white pl-10 pr-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
              />
            </div>
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              {errorMsg}
            </div>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={submitting}
          >
            {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          Chưa có tài khoản?{" "}
          <Link
            href="/dang-ky"
            className="font-semibold text-olive hover:underline"
          >
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="container-shell py-16">
          <div className="mx-auto h-96 max-w-md animate-pulse rounded-3xl bg-zinc-200" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}

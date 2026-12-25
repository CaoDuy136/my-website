"use client";

import { ArrowRight, CheckCircle2, Lock, Mail, Phone, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient } from "@/lib/supabase/client";

const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ và tên tối thiểu 2 ký tự."),
  phone: z
    .string()
    .trim()
    .regex(/^0\d{9}$/, "Số điện thoại Việt Nam cần đúng 10 chữ số, bắt đầu bằng 0."),
  email: z.string().trim().email("Vui lòng nhập địa chỉ email hợp lệ."),
  password: z
    .string()
    .min(6, "Mật khẩu phải có ít nhất 6 ký tự."),
});

export default function RegisterPage() {
  const router = useRouter();
  const pushToast = useShopStore((s) => s.pushToast);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const parsed = registerSchema.safeParse({
      fullName,
      phone,
      email,
      password,
    });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Thông tin không hợp lệ.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const emailRedirectTo =
        typeof window !== "undefined"
          ? `${window.location.origin}/auth/callback`
          : undefined;

      const { data, error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          emailRedirectTo,
          data: {
            full_name: parsed.data.fullName,
            phone: parsed.data.phone,
          },
        },
      });

      if (error) {
        if (error.message.toLowerCase().includes("already registered")) {
          setErrorMsg("Email này đã được đăng ký. Hãy chuyển sang trang Đăng nhập.");
        } else {
          setErrorMsg(error.message);
        }
        setSubmitting(false);
        return;
      }

      if (data.session) {
        pushToast("Đăng ký tài khoản thành công!", "success");
        router.push("/tai-khoan");
        router.refresh();
      } else {
        setConfirmationEmail(parsed.data.email);
        setSubmitting(false);
      }
    } catch {
      setErrorMsg("Không thể kết nối Supabase Auth. Vui lòng thử lại.");
      setSubmitting(false);
    }
  };

  if (confirmationEmail) {
    return (
      <div className="container-shell py-12 sm:py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-olive/30 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-olive-light text-olive">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-charcoal">
            Kiểm tra email để xác nhận
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Chúng tôi đã gửi liên kết kích hoạt tài khoản tới{" "}
            <strong className="text-charcoal">{confirmationEmail}</strong>. Hãy
            nhấn vào liên kết trong hộp thư để hoàn tất đăng ký.
          </p>
          <Link href="/dang-nhap" className="mt-6 block">
            <Button variant="primary" fullWidth>
              Về trang đăng nhập
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-12 sm:py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Aogiaitri.vn Member
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-charcoal">
            Tạo tài khoản mới
          </h1>
          <p className="mt-1.5 text-sm text-zinc-600">
            Lưu thông tin giao hàng và theo dõi toàn bộ đơn đặt áo của bạn.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="reg-name"
              className="block text-sm font-medium text-charcoal"
            >
              Họ và tên
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn An"
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white pl-10 pr-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-phone"
              className="block text-sm font-medium text-charcoal"
            >
              Số điện thoại
            </label>
            <div className="relative mt-1.5">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="reg-phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0901234567"
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white pl-10 pr-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-sm font-medium text-charcoal"
            >
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="reg-email"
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
              htmlFor="reg-password"
              className="block text-sm font-medium text-charcoal"
            >
              Mật khẩu
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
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
            {submitting ? "Đang tạo tài khoản..." : "Đăng ký tài khoản"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          Đã có tài khoản?{" "}
          <Link
            href="/dang-nhap"
            className="font-semibold text-olive hover:underline"
          >
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}

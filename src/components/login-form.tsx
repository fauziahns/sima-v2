import { motion } from "framer-motion"
import { Form } from "./ui/form"
import FormInput from "./form/form-input"
import { LoginForm, loginFormSchema } from "@/schemas/login-schemas"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query"
import { apiService } from "@/services/api-services"
import { useLocation, useNavigate } from "react-router-dom"
import { useAppDispatch } from "@/lib/use-app-dispatch"
import { useState } from "react"
import { login as setLogin } from "@/slices/auth-slices";
import { LoginTypes } from "@/types copy/login"
import { Loader2 } from "lucide-react"

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginFormSchema)
  });
  
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (data: LoginForm) => {
      try {
        const response = await apiService.post<LoginTypes, LoginForm>("/login_sima.php", data, {
          'Content-Type' : 'multipart/form-data'
        });
        return response;
      } catch (error: any) {
        console.error("Login error:", error.response?.data || error.message);
        throw error;
      }
    },
    onSuccess: (response) => {
      dispatch(setLogin(response.data));
      navigate(from, { replace: true });
    },
    onError: (error: any) => {
      setErrorMessage(error.response?.data?.message || "Login gagal. Coba lagi.");
    },
  });

  const onSubmit = async (data: LoginForm) => {
    setErrorMessage(null);
    await mutateAsync(data);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200">
      <motion.div
        className="w-full max-w-md p-8 space-y-6 bg-white shadow-xl rounded-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="">
          <h2 className="text-3xl font-bold text-center text-blue-700">SIMA</h2>
          <p className="text-sm text-center text-gray-500 tracking-wide mt-3">
              Sistem Informasi Manajemen dan Aset
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormInput<LoginForm>
              type="text"
              label="Username"
              name="username"
              placeholder="Masukkan username anda"
              className="text-sm"
              form={form}
            />
            <FormInput<LoginForm>
              type="password"
              label="Password"
              name="password"
              placeholder="Masukkan password anda"
              className="my-5 text-sm"
              form={form}
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 mt-5 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-all duration-200"
            >
              {isPending && <Loader2 className="animate-spin w-4 h-4" />}
              {isPending ? "Logging in..." : "Login"}
            </motion.button>
          </form>
        </Form>
      </motion.div>
    </div>
  )
}

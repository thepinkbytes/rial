import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "Login",
  description: "Faça login na sua conta da Rizzieri Alberti.",
}

export default function Login() {
  return <LoginTemplate />
}

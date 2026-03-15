"use client"

import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div
      className="max-w-sm w-full flex flex-col items-center ml-5" // shift tudo pra direita
      data-testid="login-page"
    >
      <h1 className="text-3xl font-semibold uppercase mb-6 text-[#b89377]">
        Bem vindo!
      </h1>
      <p className="text-center text-base-regular text-ui-fg-base mb-8">
        Faça login para acessar uma experiência de compra aprimorada.
      </p>
      <form className="w-full flex flex-col gap-y-4" action={formAction}>
        <div className="flex flex-col w-full gap-y-4">
          <Input
            label="E-mail"
            name="email"
            type="email"
            title="Coloque um e-mail válido."
            autoComplete="email"
            required
            data-testid="email-input"
            className="w-full bg-white border border-[#b89377] focus:border-[#b89377] rounded-md h-12 px-5"
          />
          <Input
            label="Senha"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
            className="w-full bg-white border border-[#b89377] focus:border-[#b89377] rounded-md h-12 px-5"
            showToggle={true} // mantém o botão de esconder senha
            toggleClassName="h-30 w-30 p-500" // menor, mas sem mudar posição
          />
        </div>

        <ErrorMessage error={message} data-testid="login-error-message" />

        <SubmitButton
          data-testid="sign-in-button"
          className="w-full mt-6 bg-[#b89377] border border-[#b89377] text-white shadow-none outline-none hover:bg-[#a77d5e] hover:border-[#b89377] transition-colors duration-200"
        >
          Login
        </SubmitButton>
      </form>

      <span className="text-center text-ui-fg-base text-small-regular mt-6">
        Não tem cadastro?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="underline"
          data-testid="register-button"
        >
          Crie sua conta
        </button>
        .
      </span>
    </div>
  )
}

export default Login

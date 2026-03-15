import { Heading, Text } from "@medusajs/ui"
import InteractiveLink from "@modules/common/components/interactive-link"
import Image from "next/image"

const EmptyCartMessage = () => {
  return (
    <div className="relative w-full h-[500px] small:h-[600px] flex flex-col justify-center items-start px-4 py-12 overflow-hidden" data-testid="empty-cart-message">
      
      {/* Imagem de fundo */}
      <div className="absolute inset-0">
        <Image
          src="/empty-cart-illustration.png" // coloque aqui a sua imagem
          alt="Empty cart illustration"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      {/* Fade branco → transparente da esquerda para direita sobre a imagem */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 to-white/0"></div>

      {/* Conteúdo em cima */}
      <div className="relative z-10 max-w-[32rem]">
        <Heading
          level="h1"
          className="text-3xl-regular font-bold mb-4"
        >
          Carrinho
        </Heading>

        <Text className="text-base-regular mb-6">
          Você não tem nada no seu carrinho. Vamos mudar isso, use o link abaixo para começar a navegar em nossos produtos.
        </Text>

        <InteractiveLink href="/store" className="text-[#b89377] hover:opacity-80 transition">
          Veja mais
        </InteractiveLink>
      </div>
    </div>
  )
}

export default EmptyCartMessage

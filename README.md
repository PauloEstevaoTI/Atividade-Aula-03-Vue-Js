# ecommerce

# 🚀 Atividade Prática: Evoluindo a UI com PrimeVue & Tailwind

## 📂 Etapa 1: Configuração do Ambiente

Antes de mexer no código, precisamos preparar o terreno. Certifiquem-se de instalar as dependências necessárias:

- **Instalar PrimeVue:** Siga o guia oficial para configurar o plugin no seu `main.ts`.
- **Instalar Tailwind CSS:** Configure o arquivo `tailwind.config.js` e importe as diretivas do Tailwind no seu CSS global.
- **Preset do PrimeVue:** Escolha um tema (como o Aura ou Lara) para que os componentes já venham com uma aparência polida.

---

## 🖼️ Etapa 2: Refatorando o ProductCard.vue

Substitua o HTML puro por componentes do PrimeVue e utilize classes do Tailwind para o layout.

- **Componente Card:** Utilize o `<Card>` do PrimeVue para envolver o produto.
- **Botão:** Substitua o `<button>` comum pelo `<Button>`.
- **Estilização:** Use Tailwind para definir espaçamentos (`p-4`), sombras (`shadow-lg`) e arredondamento de bordas.

---

## 🏗️ Etapa 3: Layout Principal (App.vue)

Vamos organizar a vitrine de produtos e o carrinho utilizando o sistema de grid do Tailwind.

- **Grid de Produtos:** Utilize classes como  
  `grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6`  
  para exibir seus ProductCard de forma responsiva.

---

## 🛒 Etapa 4: Carrinho com PrimeVue

Em vez de uma lista simples, vamos usar componentes de dados avançados:

- **DataView ou ListBox:** Utilize esses componentes para listar os CartItem. Exiba a imagem (se houver), nome, quantidade e o subtotal.
- **InputNumber:** No carrinho, use o `<inputnumber>` com botões de incremento/decremento para alterar a quantidade de forma elegante.

---

## 🔥 Seção Desafio: Experiência Premium

Se você já concluiu a migração básica, tente estas melhorias:

- **Empty State:** Use o componente `<Card>` para mostrar um aviso amigável quando o carrinho estiver vazio.
- **Confirmação:** Implemente o `<ConfirmDialog>` para perguntar se o usuário realmente deseja remover todos os itens do carrinho.
- **DarkMode:** Tente implementar a troca de tema (claro/escuro) utilizando as classes `dark:` do Tailwind integradas ao PrimeVue.

---

## ✅ Critérios para a Entrega:

- **Integração PrimeVue:** Uso obrigatório de pelo menos 2 componentes diferentes (ex: Card, Button).
- **Design com Tailwind:** A página não deve ter CSS customizado "na mão"; use as classes utilitárias para margens, cores e responsividade.
- **Reatividade Mantida:** A lógica de `addToCart` deve continuar funcionando perfeitamente dentro da Options API.
- **Tipagem (TypeScript):** Mantenha as interfaces `Product` e `CartItem` protegendo seu código.

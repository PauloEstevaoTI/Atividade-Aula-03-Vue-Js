# ecommerce

# 🚀 Atividade Prática: Autenticação Segura com Pinia, Vuelidate e PrimeVue

## Gerenciamento de Estado (Pinia)

Crie uma `authStore` para centralizar a lógica de autenticação da aplicação. A store deve gerenciar o estado do usuário (`user`, `token` e `isAuthenticated`).

Implemente as actions simuladas para:

- Login
- Register
- Logout

Substitua qualquer estado local de autenticação pelos componentes para consumir reativamente os dados providos pela sua store.

---

## Formulários de Login e Registro (UI com PrimeVue)

Construa duas visualizações distintas (ou componentes alternáveis em abas) para:

- Login
- Criação de Conta

Utilize a composição do PrimeVue combinada com o Tailwind CSS para o layout.

Aplique componentes como:

- `<Card>` para o contêiner central
- `<InputText>` para e-mail/nome
- `<Password>` com `toggleMask` para as senhas
- `<Button>` para a submissão

---

## Validação de Dados Estrita (Vuelidate)

Implemente o Vuelidate para proteger as entradas de dados antes de disparar as actions do Pinia.

### No Login

Exija que:

- O e-mail seja válido
- A senha esteja preenchida

### No Registro

Valide:

- Nome (obrigatório)
- E-mail (formato correto)
- Senha (mínimo de 6 caracteres)

Crie uma validação customizada ou baseada no Vuelidate para o campo **Confirmar Senha**, garantindo que ambos os campos de senha coincidam.

Exiba as mensagens de erro em vermelho logo abaixo de cada input inválido.

---

## 🔥 Seção Desafio: Experiência de Usuário (UX) e Integração

### Feedback Visual e Loading

Utilize o componente `<Toast>` do PrimeVue para exibir mensagens de:

- Sucesso (`"Login realizado!"`)
- Erro (`"Credenciais inválidas"`)

Adicione a propriedade `loading` nos botões de submit do PrimeVue enquanto a action do Pinia estiver processando.

> Simule um delay utilizando `setTimeout`.

### Amarração com o Router (Guards)

Conecte esta atividade com a anterior.

Após um login bem-sucedido:

- Redirecione o usuário automaticamente para a Home
- Ou para a rota de Checkout de onde ele veio

Se o usuário fizer logout:

- Redirecione-o para a tela de Login
- Limpe completamente o estado de autenticação

---

# ✅ Critérios para a Entrega

## Estado Centralizado

A `authStore` deve ser a única fonte da verdade para o status de autenticação do usuário em toda a aplicação.

## Validação Reativa

Não deve ser possível submeter o formulário:

- O botão deve permanecer bloqueado **ou**
- A action deve ser abortada

caso as regras do Vuelidate não sejam integralmente atendidas.

## Feedback de Erro Claro

O usuário deve saber exatamente qual campo falhou na validação.

Exemplos:

- `"As senhas não coincidem"`
- `"E-mail inválido"`

Utilize classes utilitárias do Tailwind para destacar:

- Bordas vermelhas
- Textos vermelhos

## Integração UI

Utilize de forma coesa os componentes de formulário do PrimeVue, garantindo:

- Acessibilidade
- Design limpo
- Boa experiência de uso

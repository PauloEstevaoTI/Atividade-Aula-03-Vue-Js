# ecommerce

# 🚀 Atividade Prática: Arquitetura de Rotas e Segurança com PrimeVue

## Configuração do Roteador

Transforme a aplicação em múltiplas visualizações. Defina os caminhos para a Home (vitrine), Detalhes do Produto (rota dinâmica com ID) e o Carrinho/Checkout. Substitua cliques manuais por <router-link> ou pelo componente <Menubar> do PrimeVue para navegação.

## Layouts Diferenciados (Consumidor vs. Admin)

Separe visualmente as áreas da aplicação. O Layout do Consumidor deve manter o Header e o carrinho visíveis entre as trocas de página. Já o Layout de Admin deve apresentar uma estrutura de Dashboard, preferencialmente com um menu lateral para gestão.

## Guards e Proteção de Acesso

Implemente a lógica de segurança para validar a navegação. Use o beforeEach para criar um Guard de Checkout, impedindo o acesso à finalização de compra se o usuário não estiver autenticado. Adicione também um Guard de Role para a rota administrativa, garantindo que apenas usuários com permissão ADMIN acessem a área.

## 🔥 Seção Desafio: Experiência Administrativa

Gestão de Dados: No layout de Admin, utilize o componente <DataTable> do PrimeVue para listar os produtos.
Breadcrumbs Dinâmicos: Utilize o componente de "Caminho de Rato" para indicar a posição do usuário na hierarquia de rotas.
Nested Routes: Organize o Admin com rotas filhas, separando a lista de produtos dos relatórios de vendas.

## ✅ Critérios para a Entrega

Navegação Funcional: Transição fluida entre Home e Detalhes sem recarregar a página.
Proteção de Rota (Mínimo): A rota de "Detalhes de Compra/Checkout" deve possuir um guard ativo.
Layouts Distintos: A área administrativa deve ter um visual claramente diferente da área do consumidor.
Integração PrimeVue & Tailwind: Uso de componentes como <Card>, <Button> e <Menu> estilizados via classes utilitárias.

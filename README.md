# Consulta Tabela FIPE

Um projeto simples e interativo para consultar preços de veículos usando a API FIPE v2.

## Sobre o Projeto

Este projeto permite consultar os preços de veículos (carros, motos e caminhões) conforme a Tabela FIPE oficial. A interface é intuitiva e responsiva, permitindo selecionar o tipo de veículo, marca, modelo e ano para obter o preço atualizado.

## Funcionalidades

- Consulta de preços para carros, motos e caminhões
- Seleção em cascata (tipo → marca → modelo → ano)
- Interface responsiva e moderna
- Feedback visual durante o carregamento
- Exibição detalhada das informações do veículo
- Tratamento de erros

## Tecnologias Utilizadas

- HTML5
- CSS3 (com gradientes e animações)
- JavaScript (Vanilla - sem frameworks)
- API FIPE v2

## Como Usar

1. Clone ou faça download deste repositório
2. Abra o arquivo `index.html` em seu navegador
3. Siga os passos na interface:
   - Selecione o tipo de veículo
   - Escolha a marca
   - Selecione o modelo
   - Escolha o ano
   - Clique em "Consultar Preço"

## Estrutura do Projeto

```
poc-fipe/
├── index.html      # Estrutura HTML da aplicação
├── styles.css      # Estilos e design da interface
├── script.js       # Lógica e integração com a API
└── README.md       # Documentação do projeto
```

## API Utilizada

Este projeto utiliza a [API FIPE v2](https://deividfortuna.github.io/fipe/v2/), uma API pública e gratuita que fornece dados atualizados da Tabela FIPE.

**Limitações da API:**
- 500 requisições diárias sem autenticação
- 1.000 requisições diárias com token gratuito
- Planos premium disponíveis para uso ilimitado

## Informações Exibidas

Após a consulta, o sistema exibe:
- Marca do veículo
- Modelo
- Ano de fabricação
- Tipo de combustível
- Preço FIPE
- Código FIPE
- Mês de referência da tabela

## Capturas de Tela

A interface possui:
- Design moderno com gradiente roxo/azul
- Cards com informações organizadas
- Destaque especial para o preço do veículo
- Indicadores de carregamento
- Mensagens de erro amigáveis

## Melhorias Futuras

Possíveis expansões do projeto:
- Histórico de preços do veículo
- Comparação entre diferentes modelos
- Exportação de dados em PDF
- Salvamento de veículos favoritos
- Integração com sistema de autenticação para mais requisições

## Licença

Este projeto é de código aberto e está disponível para uso educacional e pessoal.

## Créditos

- API FIPE v2 por [Deivid Fortuna](https://github.com/deividfortuna/fipe)
- Dados oficiais da Tabela FIPE

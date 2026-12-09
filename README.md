# AP Norte Web Studio

Website institucional criado por Felipe Gabriel Andrade Peixoto, estudante de Análise e Desenvolvimento de Sistemas na UNINOVE.

[Acessar o site publicado](https://apnorteweb.netlify.app/)

## Projetos demonstrativos

| Projeto | Descrição | Demonstração |
| --- | --- | --- |
| AP Norte | Serviços, portfólio e contato comercial | [Site](https://apnorteweb.netlify.app/) |
| Linha Norte | Barbearia com simulação de agendamento | [Testar](https://apnorteweb.netlify.app/demos/barbearia/) |
| Brasa 011 | Hamburgueria com cardápio e carrinho digital | [Testar](https://apnorteweb.netlify.app/demos/hamburgueria/) |

Os dois negócios demonstrativos são fictícios. Nenhum agendamento, pedido ou pagamento real é processado.

## Tecnologias

HTML5, CSS3, JavaScript e hospedagem estática na Netlify. Não há backend, banco de dados ou dependências externas de execução.

## Executar localmente

```bash
git clone https://github.com/felipe110606/ap-norte-web-studio.git
cd ap-norte-web-studio
python -m http.server 8000
```

Abra http://localhost:8000/ no navegador.

## Estrutura

- index.html e style.css: website institucional
- img/: logo, imagens do portfólio e imagem de compartilhamento (og.jpg)
- robots.txt e sitemap.xml: orientações para buscadores (as demonstrações usam noindex)
- demos/barbearia/: demonstração de agendamento
- demos/hamburgueria/: demonstração de cardápio e carrinho

## Contato

- [Instagram comercial](https://www.instagram.com/ap_norteweb/)
- [E-mail](mailto:apnorteweb@gmail.com)
- [Perfil do fundador](https://github.com/felipe110606)

Projeto independente em evolução.

## Testes de regressão

Com Node.js instalado, execute:

```bash
node tests/regression.cjs
```

Os testes validam a lógica dos scripts em um DOM simulado, sem instalar pacotes.
A conferência de layout, teclado, toque e acessibilidade deve ser feita em navegador.

Consulte o [histórico de versões](CHANGELOG.md).

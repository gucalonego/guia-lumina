/*
  Conteúdo do Guia do Lumina ERP.
  Para atualizar o site, edite só este arquivo e publique (git push).

  Cada seção vira uma aba. Tipos de bloco:
    { p: "texto" }                      parágrafo (aceita **negrito** e `CÓDIGO`)
    { h: "subtítulo" }                  subtítulo dentro da aba
    { lista: ["item", ...] }            lista com marcadores
    { passos: ["passo", ...] }          lista numerada
    { tabela: { cols: [...], linhas: [[...], ...] } }
    { nota: "texto" }                   aviso em destaque
*/
window.GUIA = {
  atualizado: "03/12/2026, 16h",
  secoes: [
    {
      id: "inicio",
      aba: "Início",
      titulo: "Guia do Lumina ERP",
      resumo:
        "Onde fica cada tela do Lumina, o que ela faz e como chegar nela. Feito para as obras Lyon (OBR001 Itupeva e OBR002 Cabreúva), com o usuário da gerenciadora.",
      blocos: [
        { p: "Use a busca no topo para achar uma tela pelo nome, pelo código (ex.: `PEDLST`) ou pelo assunto (ex.: distrato, aprovação, fornecimento direto). As abas seguem os menus do Lumina, da esquerda para a direita." },
        {
          tabela: {
            cols: ["Preciso de…", "Vá em"],
            linhas: [
              ["Achar um pedido", "Suprimentos > Pedidos > Listar (`PEDLST`)"],
              ["Aprovar um pedido", "Suprimentos > Pedidos > Liberações > Aprovações Workflow (`PEDWF`)"],
              ["Ver ou mudar quem aprova em cada obra", "Principal > Coletor de Custo (`CCO`) > aba Aprovações"],
              ["Trocar de obra", "Clique no nome da obra na barra inferior"],
              ["Ver requisições", "Custos > Requisições > Listar (`REQLST`)"],
              ["Fornecimento direto de um pedido", "Pedido > Detalhes > Fornecimento Direto; lançamento em Projeto/CC > Sub Fornecimento Direto (`FRNDIR`)"],
              ["Revisar ou reduzir um pedido", "Custos > Pedidos > Revisar/Reajustar P. Unit (`PEDREV`)"],
              ["Avaliar fornecedores", "Qualidade > Avaliação de Fornecedores (`FRNAVA`)"]
            ]
          }
        },
        { nota: "Mapeamento feito em 03/12/2026 só consultando as telas: nada foi salvo nem alterado no Lumina. Telas marcadas como \"a confirmar\" ainda dependem do suporte da Lumina." }
      ]
    },
    {
      id: "primeiros-passos",
      aba: "Primeiros passos",
      titulo: "Primeiros passos",
      resumo: "O Lumina (versão Lumina 26) é um aplicativo de Windows. Cada menu abre uma tela com um código curto, mostrado entre parênteses neste guia.",
      blocos: [
        {
          lista: [
            "**Abrir:** ícone \"i\" azul na barra de tarefas. Se a janela não aparecer, ela está minimizada: clique no ícone de novo.",
            "**Obra ativa (coletor de custo):** aparece na barra inferior (ex.: OBR002-CABREUVA). Clique nela, escolha a obra e clique em Ok. Trocar de obra fecha as abas abertas, e as listas passam a mostrar só a obra escolhida.",
            "**Barra inferior:** site da Lumina, base (LYON), empresa (00004 - Lyon Capital Holding), obra ativa, usuário logado e Pendências(n).",
            "**Abrir tela pelo código:** o campo branco ao lado do ✓ verde, no topo, parece aceitar o código da tela (`PEDLST`, `PEDWF`…).",
            "**Abas:** cada tela abre como uma aba abaixo do menu. O x da aba fecha a tela.",
            "**Lentidão:** cada tela leva de 10 a 30 segundos para abrir. Se o Windows disser \"não está respondendo\", espere e não clique de novo.",
            "**Filtros nas grades:** a linha logo abaixo dos títulos das colunas é um filtro. Digite ali (ex.: 000024 na coluna Ordem) e tecle Enter. O filtro ativo aparece no rodapé, com um x para limpar.",
            "**Botão direito na grade:** Imprimir, Copiar Texto/Coluna, Exportar para XLS, Tabela Dinâmica, Excel Report, Auto Filtro, Agrupamento, Congelar Painel, Lay Out, Colunas Customizadas, Histórico, Forçar Integração."
          ]
        },
        { h: "Página inicial (aba Principal)" },
        { p: "A aba Principal mostra o **Briefing do dia** e um menu lateral de atalhos. O briefing diz quantos documentos esperam por você e tem os botões Novidades, Conversar (assistente de IA), Atualizar e **Ir para aprovações**. Abaixo ficam as Novidades do Lumina." },
        {
          tabela: {
            cols: ["Grupo do menu lateral", "Atalhos"],
            linhas: [
              ["Reforma Tributária", "Vídeo: o Lumina para o IBS e a CBS"],
              ["Projeto", "Proj. Visão Meta, Visão Executiva, Visão Atual, Visão Receita"],
              ["Suprimentos", "Lista de Requisições, Lista de Cotações, Lista de Pedidos, Lista de Fornecedor"],
              ["Requisição", "Montar Requisição, Transmitir Requisição"],
              ["Cotação", "Montar Mapa, Cotação"],
              ["Aprovações", "Lib. Requisição Ger. Obra, Lib. Requisição Ger. Custos, Lib. Cotação Ger. Obra, Lib. Cotação Ger. Suprimentos, Lib. Cotação Cliente, Lib. da Medição, Aprovações Unificadas"],
              ["Medição e Contas", "Medição de Pedido, Adiantamentos, Devolução de Retenção, Faturamento Direto, Reembolso"],
              ["Financeiro", "Liberação Financeira, Negociação, Liberação Tesouraria, Pagamento, Transmissão de Arquivos, Gráfico Financeiro"]
            ]
          }
        },
        { nota: "Um clique simples no menu lateral às vezes não responde. Use o menu do topo, que abre a mesma tela." }
      ]
    },
    {
      id: "principal",
      aba: "Principal",
      titulo: "Menu Principal",
      resumo: "Cadastros-base (obras, fornecedores, materiais), usuários e permissões, e algumas ações do sistema.",
      blocos: [
        {
          tabela: {
            cols: ["Submenu", "Telas (código)"],
            linhas: [
              ["Coletor de Custo", "Coletor de Custo (`CCO`), Modelo de Contrato (`CTRMOD`), Segmento (`CCOSEG`), Parâmetros de Contrato (`CTRPAR`), Coletor de Custo-Cliente Detalhes (`CCODET`)"],
              ["Divisão", "Divisão (`DIV`)"],
              ["Empresa", "Empresa (`EMP`), Status (`EMPSTA`)"],
              ["Cliente", "Cliente (`CLI`)"],
              ["Fornecedor", "Fornecedor (`FRN`), Comprador (`COMP`), Grupo Empresarial (`GRPEMP`), Tipo (`SUPTYP`), Categoria (`SUPCAT`), Sub Categoria (`SUPSCT`)"],
              ["Contato", "Contato (`CNT`)"],
              ["Cotação", "Tipo de Cotação (`QUOTYP`), Status da Cotação (`QUOSTA`), Status do Item (`QITSTA`), Status do Fornecedor (`QSUPST`), Observações Padrão (`OBSPAD`), Condições de Pagamento (`PAYCON`)"],
              ["Pedidos", "Categoria (`POCAT`)"],
              ["Mat/Serv/Equip", "Material (`MAT`), Status (`MATSTA`), Categoria (`MATCAT`), Tipo (`MATTIP`), Material x Tipo (`MMTIP`), Serviços/Composições (`SERV`), Grupo de Materiais (`MATGRP`), Grupo de Materiais/Fornecedores (`MATFOR`), Grupo de Material x Material (`GRPREL`)"],
              ["Plano de Ação", "Rótulo (`ACTPLB`), Gerenciar Planos de Ação (`ACTPLM`), Minhas Tarefas Pendentes (`PENTAS`)"],
              ["Infraestrutura", "Unidade (`UNT`), Localização, Acentos Ortográficos (`SPEL`), Anexos (`ATTC`), Sistema (`SYS`), Tipo de Permissão (`PERTYP`), Permissão (`PER`), Restrição de Formulários (`FRMRES`), Funções (`USRFUN`), Cargos (`POS`), Tipos (`USRTYP`), Títulos (`TIT`), Pré Textos (`PRETXT`), Pré Textos Tipos (`TXTTYP`), Navegador (`WEBBRO`)"],
              ["Infraestrutura de Usuário", "Usuários (`USR`), Usuário-Coletor de Custo (`USRCCO`), Coletor de Custo-Usuário (`CCOUSR`), Perfil (`PFL`), Perfil-Permissão (`PFLPER`), Permissão-Perfil (`PERPFL`), Usuário-Perfil (`USRPFL`), Perfil-Usuário (`PFLUSR`), Usuário-Permissão (`USRPER`), Permissão-Usuário (`PER_USR`), Acesso de telas por usuário (`FRMLOG`), Créditos IA OpenAI (`IACOAI`), Créditos IA Anthropic (`IACANT`)"],
              ["Índices de Reajuste", "Tipos de Índices (`IDXTYP`), Valores dos Índices (`IDXVAL`)"],
              ["Preferências do Usuário", "Usuário-Permissão (`USRPER`), Email (`EMAIL`), Tema"],
              ["Integração", "Aplicação (`APPINT`), Tipos de registro de aplicativo (`RECTYP`)"],
              ["Ações", "Fechar todos os Formulários (`FECTAB`), Forçar Atualização (`UPDATE`), ClickOnce, Sair"]
            ]
          }
        },
        { h: "Coletor de Custo (CCO): o cadastro da obra" },
        { p: "A tela `CCO` é o cadastro de cada obra e é **onde se configura o fluxo de aprovação**. Selecione a obra na grade de baixo (expanda \"Tipo: Obra\" e role) para carregar os dados. Barra: Novo, Excluir, Limpar, Salvar, Atualizar, Copiar, Tutor IA, Fechar, Info." },
        { nota: "Seu usuário consegue editar esta tela. Ao trocar de aba o botão Salvar acende: se for só consulta, feche sem salvar." },
        { p: "Abas: Coletor de Custo, Logo, Clientes, Contatos, Aprovações, Cotação, Carta Convite Padrão, Notificação de Perda Padrão, Observações do Pedido Padrão, Memo, Geral 01, Geral 02, Projeto." },
        {
          tabela: {
            cols: ["Cabreúva (OBR002)", "Cadastro hoje"],
            linhas: [
              ["Empresa / Tipo / Contrato", "Lyon Capital Holding / Obra / Preço Alvo"],
              ["Status / Categoria", "Em andamento / Construção"],
              ["Gerente / Diretor", "Afonso Rocha / Tiago da Silva Batista Sousa"],
              ["Gerenciadora", "Precisa Engenharia e Consultoria (responsável: Afonso Rocha)"],
              ["Endereço de entrega", "Estrada Joaquim Bueno Neto, Rio Abaixo; município cadastrado como Itupeva (conferir)"],
              ["Clientes de faturamento", "Lyon G400 Itupeva S.A. e PNL Cabreúva SPE S.A. (padrão)"],
              ["Contatos", "nenhum cadastrado"]
            ]
          }
        },
        { p: "A OBR001 (Lyon Itupeva) usa contrato Empreitada Global." },
        { h: "Aba Aprovações" },
        {
          tabela: {
            cols: ["Sub-aba", "O que define", "Cabreúva hoje"],
            linhas: [
              ["Requisição", "Apr. via Gerente CC (com valor máximo), Gerente CC e backup, Gerente de Custos e backup, Pular Aprovação de Requisição, lista de e-mails", "Gerente de Custos: Eduardo Barros Garcia (Libercon), backup Jhenyfer Merielen Bueno"],
              ["Cotação", "Gerente de Obra, Gerente de Suprimentos, aprovação do Cliente, valores mínimo e máximo, e-mails", "vazio"],
              ["Pedido", "Grade de níveis (Novo, Excluir, Editar, Acima, Abaixo, Copiar para, Níveis de Aprovação) para cada tipo: Pedido Cotação, Regularização/Consumo, Faturamento, Caixinha/Reembolso", "Nos 4 tipos: nível 1, Empresa, Gerente de Custos = Gustavo Calonego; backups Elisangela M. P. dos Santos Ramos, Afonso Rocha, Tiago da S. B. Sousa, Fabio Matheus; limite 0,00"],
              ["Financeiro", "Faturas fora do prazo, Departamento Fiscal, Guia de Remessa nível 01 e 02, Verificação de Impostos", "Tatiana Leite (backup Afonso Rocha); Guia N01 Tatiana Leite, N02 Douglas Melo; Impostos Vinicius Luiz (backup Jessica Freire)"],
              ["Planejamento", "Relatório Semanal, aprovações 01 e 02", "vazio"],
              ["Custos", "Espelho de NF (01 e 02), Rateio, Autorização de Faturamento do Cliente (01 e 02)", "vazio"],
              ["Fluxo de Caixa", "Níveis 01 a 04", "vazio"],
              ["Contrato", "Aprovador, backup e e-mails", "vazio"]
            ]
          }
        },
        { p: "Em Cabreúva os pedidos já são aprovados só pela gerenciadora. A requisição é aprovada pela Libercon." },
        { h: "Outras abas do CCO" },
        {
          lista: [
            "**Cotação:** Bloquear Cotação, Liberar Automaticamente Cotações, Mostrar Assinatura do Gerente/Diretor/Cliente, Comprador e Comprador BAK.",
            "**Geral 01:** prazos para lançar NF (empresa 15 dias, cliente 15 dias), dias úteis para bloquear fatura, e chaves como Bloquear Requisições/Pedidos/Faturas, Pular Aprovação de Rateio, Pular aprovação de pedidos em fatura direta, Pular aprovação de pedidos em Regularização/Pedido, Pular aprovação de requisições de faturamento, Permitir Mudar Faturamento do Pedido, preços contratual/orçado/meta, BDI e bônus. Marcado hoje: Descontar NF faturadas contra o cliente pelo total.",
            "**Geral 02:** datas de início e término, Ocultar Aviso Fora da Meta, Ocultar Dados do Fornecedor no Rateio, Exigir Data de Entrega no Item de Pedido, índices de reajuste de incorporação, Centro de Custos.",
            "**Projeto:** a WBS (estrutura do orçamento) da obra. Vazia em Cabreúva."
          ]
        },
        { h: "Usuários novos" },
        { p: "O acesso de um usuário a uma obra deve ser liberado em Infraestrutura de Usuário > Usuário-Coletor de Custo (`USRCCO`), e o que ele pode fazer em Usuário-Perfil (`USRPFL`). Essas telas não foram abertas: confirme com o suporte antes de mexer." }
      ]
    },
    {
      id: "custos",
      aba: "Custos",
      titulo: "Menu Custos",
      resumo: "Orçamento da obra, requisições, alocação e revisão de pedidos e medição de serviços.",
      blocos: [
        {
          tabela: {
            cols: ["Submenu", "Telas (código)"],
            linhas: [
              ["Projeto", "Sincronizar (`PRJSIN`), Meta (`PRJGOA`), Executivo (`PRJEXE`), Atual (`PRJATU`), Receita (`PRJREC`), Async ProjectTask > Reload, Adicionais CC (`ADTCCO`) e Todos CCs (`ADTALL`), Documentos (`DOCCCO`) e Gerenciamento (`DOCALL`), Resumo (`RES`), Consolidação Mensal: Snapshots (`SNAPCO`) e Fluxo de Caixa (`SNAPCSH`)"],
              ["Requisições", "Montar (`RQI`), Transmitir (`REQTRA`), Gerente Obra > Liberar (`RGOLIB`), Gerente de Custos > Liberar (`REQLIB`), Listar (`REQLST`), Listar Todos CCs, Relatórios > Tempo de Aprovação Requisição-Pedido (`REQR01`)"],
              ["Pedidos", "Alocação (`PEDALO`), Revisar/Reajustar P. Unit (`PEDREV`), Vencimentos (`POVCT`), Rateio (`PEDRAT`; Aprovação `APRRAT`; Aguardando Aprovação `AGRRAT`), Medição de Serviços (Parâmetros, Criar Medição, Liberar Inconsistências, Liberar, Enviar Medição Fornecedor, Lançar NF, Listar)"],
              ["Aprovações Pendentes", "Lista do que espera sua aprovação"],
              ["Infra Estrutura", "Tipos de Itens (`CSHITM`)"],
              ["Relatórios", "Relatório de Amostragem"]
            ]
          }
        },
        { p: "**Visões do projeto:** Meta = orçamento-meta; Executivo = orçamento executivo; Atual = custo realizado e comprometido; Receita = visão de receita. As mesmas visões têm atalho no menu lateral." },
        { h: "Lista de requisições (REQLST)" },
        { p: "Ao abrir, pergunta Consulta Rápida ou Consulta completa. Barra: Cancelar (cancela a requisição selecionada, cuidado), Filtrar, Atualizar, Detalhes, Editor de Relatórios, Exportar Requisições, Plano de Ação, (+)Financeiro, Análise da Meta, Encerrar Requisição, Tutor IA, Fechar, Info. Abas: Requisições e Busca por Itens." },
        { p: "Colunas: Número, Tipo, Status, Nome do Cliente, Nome do Fornecedor, Breve Descrição, Cotação, Comprador, PED, Valor, Criado por, Data, Liberado Por, Data de Liberação, Entrega Inicial e Final." },
        { h: "Caminho de uma requisição" },
        {
          passos: [
            "Montar (`RQI`): a obra monta a requisição a partir da WBS e dos insumos.",
            "Transmitir (`REQTRA`).",
            "Liberação do Gerente de Obra (`RGOLIB`), se estiver configurada no CCO.",
            "Liberação do Gerente de Custos (`REQLIB`). Em Cabreúva: Eduardo Barros Garcia.",
            "Suprimentos cota (mapa de cotação) e gera o pedido.",
            "Aprovação do pedido (`PEDWF`). Em Cabreúva: a gerenciadora."
          ]
        }
      ]
    },
    {
      id: "projeto-cc",
      aba: "Projeto/CC",
      titulo: "Menu Projeto/CC",
      resumo: "O lado financeiro dos pedidos da obra: medições, adiantamentos, retenções, fornecimento direto e consultas de faturas e pagamentos.",
      blocos: [
        {
          tabela: {
            cols: ["Tela", "Código"],
            linhas: [
              ["Medição de Pedido", "`FATPO`"],
              ["Adiantamento", "`FATADV`"],
              ["Devolução de Retenção", "`RETRET`"],
              ["Devolução de Garantia Contratual", "`GARDEV`"],
              ["Sub Fornecimento Direto", "`FRNDIR`"],
              ["Baixa Financeira", "`BXFIN`"],
              ["Débitos e Créditos > Deletar Débitos e Créditos", "—"],
              ["Listar Prestação de Contas (seu usuário)", "`EXPCUR`"],
              ["Controle de Adiantamento", "`ADTCTR`"],
              ["Controle de Retenção", "`RETCTR`"],
              ["Guia de Envio de Documentos EC: Criar / Aprovação Nível 01 / Nível 02", "`FATGUI` / `FATGUI01` / `FATGUI02`"],
              ["Consulta de Faturas", "`FATLST`"],
              ["Consulta de Parcelas", "`PARCCC`"],
              ["Consulta de Pagamentos", "`PAGLST`"],
              ["Créditos e Débitos", "`CREDEB`"],
              ["Resumo de Resultados", "`SUMRES`"]
            ]
          }
        },
        { h: "Sub Fornecimento Direto (FRNDIR)" },
        { p: "Abre um lançamento de fatura do tipo \"060 - Sub-Fornecimento Direto\". Barra: Novo, Limpar, Salvar, Pesquisar, Estornar, Medir 100%, Tutor IA. Abas: Fatura, Pedidos, Anexos, Memo. Campos: tipo, categoria, subcategoria, fornecedor, número e série da NF, cliente, conta débito, parcelas, impostos, emissão, lançamento, vencimento, montante, materiais, serviços, ICMS e balanço." },
        { nota: "A confirmar com o suporte: é provavelmente aqui que se lança a NF da distribuidora para \"descontar\" o fornecimento direto de um pedido, o que destrava o distrato." }
      ]
    },
    {
      id: "suprimentos",
      aba: "Suprimentos",
      titulo: "Menu Suprimentos",
      resumo: "Cotação, pedidos, contratos, insumos e fornecedores.",
      blocos: [
        {
          tabela: {
            cols: ["Submenu", "Telas (código)"],
            linhas: [
              ["Cotação", "Delegar Requisição (`REQDEL`), Agrupar Itens (`COTGRP`), Cotar (`COT`), Gerente de Obra >, Gerente de Suprimentos >, Cliente >, Reabrir Cotações Finalizadas (`COTREA`), Pesquisar (`COTPES`), Listar (`COTLST`), Listar Todos CCs (`QUOTOD`)"],
              ["Pedidos", "Liberações > Aprovações Workflow (`PEDWF`) e Parceiro (`PACLIB`); Voltar Pedidos Liberados (`PEDRET`); Pesquisar (`PEDPES`); Listar (`PEDLST`); Listar Todos CCs; Análise de Revisões (`POREV`); Análise de Seguro Garantia (`PEDSEG`)"],
              ["Contratos", "Tipos de Contratos (`CTRTYP`), Prompts de Análise IA (`CTRPIA`), Aprovar Contratos (`CTRAPR`), Reprovar Contratos Liberados (`REPCTR`), Lista de Contratos (`POCTR`)"],
              ["Insumos", "Associar (`INSREL`), Grupos e Prazos (`INSPRA`), Liberar Material (`MATREL`), Cadastrar Insumo (`MAT`)"],
              ["Fornecedores", "Criar (`FRN`), Listar (`FRNLST`), Bloquear/Reprovar (`FRNREP`), Bloqueio Financeiro (`FINBLQ`), Liberar (`FRNREL`), Análise Fiscal (`ANLFIS`), Jurídica (`ANLJUR`), Financeira (`ANLFIN`), Análise Aprovação 1 (`FRNAN1`) e 2 (`FRNAN2`)"],
              ["Outros", "Propostas/Contratos (`CCOCTR`), Observações Padrão (`OBSPAD`), Grupo de Material x Fornecedor (`MATSUP`), Consulta de Requisições Delegadas (`REQDEL`)"],
              ["Cronograma de Suprimentos", "Coletor de Custo Atual (`CROSUP`), Todos os Coletores (`SPSCLL`), Categoria (`SPSCAT`)"]
            ]
          }
        },
        { p: "**Voltar Pedidos Liberados (`PEDRET`)** devolve um pedido já aprovado para o fluxo. **Análise de Revisões (`POREV`)** compara as revisões (-00, -01…) de um pedido." }
      ]
    },
    {
      id: "pedidos",
      aba: "Pedidos em detalhe",
      titulo: "Telas de pedido em detalhe",
      resumo: "Lista de pedidos, o botão Detalhes e a tela de aprovação. Vistas na obra de Itupeva; são iguais nas duas obras.",
      blocos: [
        { h: "Lista de pedidos (PEDLST)" },
        { p: "Suprimentos > Pedidos > Listar. Primeiro abre um filtro: fornecedor (opcional), Consulta Rápida ou Completa, Incluir Pedidos de Faturamento, Pré-filtro. Clique em Ok." },
        {
          lista: [
            "**Barra:** Filtrar, Atualizar, Detalhes, Editor de Relatórios, Exportar Pedidos, Plano de Ação, Análise da Meta, Histórico/Questionamento, Email, Tutor IA, Fechar, Info.",
            "**Abas:** Pedidos, Pesquisa por Itens, Medições.",
            "**Caixas que mostram colunas extras:** Adiantamento, Retenção/Garantia, Fornecimento Direto, Glosa Técnica/Valor Bloqueado, Total NFs/Pagamentos, Aprovações.",
            "**Colunas:** ícones de status, Provisão, Ordem (número-revisão, ex.: 000024-01), Tipo, CNPJ, Razão Social, Nome Fantasia, RET, Status, Emissão, Data de aprovação, Entrega, Cliente, Valor Pedido, Balanço (saldo).",
            "**Achar um pedido:** digite o número na linha de filtro da coluna Ordem e tecle Enter."
          ]
        },
        { h: "Botão Detalhes" },
        { p: "Com um pedido selecionado, Detalhes abre um menu em círculo: Item de pedido, Requisições, Alocação, Arquivos, Observação, Parceiros, Fornecimento Direto, Diversos, Revisões, Faturas, Medições, Vencimentos, Histórico, Faturamento, Condição de pagamento, Contrato, cDOC, Relatórios." },
        {
          lista: [
            "**Fornecimento Direto:** lista os sub-fornecedores (Novo, Deletar, Editar, Desativada) com Limite, Total Pago, Total Descontado, Balanço e Ativo.",
            "**Diversos:** formulário editável (Salvar, Valor Bloqueado) com limite e uso de fornecimento direto, seguro garantia e validade, retenção contratual %, valor bloqueado, observação da retenção, histórico de provisão e chaves (fornecimento direto com faturamento diferente, NFs contra a filial, NFs de parceiros contra qualquer CNPJ, garantia para outro cliente, Forçar Aprovação do Cliente, Tem Medição, Ignorar Arredondamento).",
            "**Revisões:** todas as versões do pedido (-00, -01…), com status e datas."
          ]
        },
        { h: "Aprovações Workflow (PEDWF)" },
        { p: "Suprimentos > Pedidos > Liberações > Aprovações Workflow. Mostra os pedidos que esperam a sua aprovação." },
        {
          lista: [
            "**Barra:** Imprimir, Atualizar, Aprovar, Plano de Ação, Retornar p/ Cotação, Retornar p/ Requisição, Análise da Meta, Histórico/Questionamento, Fechar, Info.",
            "**Abas do pedido:** Detalhes, Alocação/Saldo Itens, Arquivos, Observações Contratuais, Observações da Liberação, Sub Fornecimento Direto, Revisões, Requisições de Origem, Observações/Histórico. Ao lado: Histórico, Observações e Responsáveis."
          ]
        }
      ]
    },
    {
      id: "outros-menus",
      aba: "Demais menus",
      titulo: "Fiscal, Financeiro, Qualidade e outros",
      resumo: "Os menus menos usados no dia a dia da gerenciadora.",
      blocos: [
        {
          tabela: {
            cols: ["Menu", "Telas (código)"],
            linhas: [
              ["Fiscal", "Liberar Inconsistências Medição (`MEDDAT`), Liberar (`INVREL`), Impostos >, CFOP >, NCM >"],
              ["Financeiro > Contas a Pagar", "Negociar (`FATNEG`), Consulta de Faturas (`FATLLL`), Parcelas (`PARLST`), Pagamentos (`PAGLLL`), Reprogramar (Fluxo de Caixa), Pagamentos-Lote Arquivamento (`LOTARC`), Prestação de Contas Cliente (`ACCLI`)"],
              ["Financeiro > Contas a Receber", "Requisições >, Medição de Pedido (`REVPUR`), Adiantamento (`REVADV`), Devolução de Retenção (`REVRET`), Criar Lote RPS (`RPSCRE`), Transmitir RPS (`RPSTRA`), Consulta de Faturas (`REVLST`), Parcelas (`RECALL`), Reajuste de Contrato (`CTRRJT`)"],
              ["Financeiro > Tesouraria", "Lote de Pagamento >, Pagar (`PAG`), Arquivos Eletrônicos (`ARQELT`), Cheque (`CHECK`)"],
              ["Financeiro > Extrato", "Extrato Bancário (`EXTBCO`), Conciliação (`CONC`), Reclassificar (`RECEXT`), Baixa Contábil Contas a Receber (`ACCAR`)"],
              ["Financeiro > Relatórios", "por Data de Vencimento (`FINDUE`), Volume de Faturas (`INVR01`), Créditos e Débitos (`FCREDDEB`)"],
              ["Financeiro > Infra Estrutura", "Condições de Pagamento (`CONPAG`), Tipos/Status/Categoria de Faturas (`INVTYP`/`INVSTA`/`INVCAT`), Movimento (`INVDIR`), Operação (`INVOPR`), Banco >, Feriados (`FER`), Períodos (`PERCON`), Plano Financeiro (`FINPLA`), Alíquotas IBS/CBS"],
              ["Qualidade", "Diretório Virtual (`VIRDIR`); Avaliação de Fornecedores: Avaliação (`FRNAVA`), Liberação (`LIBAVA`), Tipo de Qualificação (`CLATIP`), Parâmetro (`QSPPAR`)"],
              ["cDOC", "cDOCS Modelos >, cDOCS >"],
              ["Relatórios", "Custom Queries (`CSTQRY`)"],
              ["EC", "Cartões de Visita >, Planilha, Documentos, FlowChart, DashBoard"],
              ["Projeto", "Permissões (`PRJPER`)"],
              ["Topo", "Questionamento, Sobre"]
            ]
          }
        },
        { p: "**Qualidade > Avaliação de Fornecedores** é novidade de 06/10/2026: nota de 0 a 5 por obra, todo mês, com laudo gerado por IA." }
      ]
    },
    {
      id: "como-fazer",
      aba: "Como fazer",
      titulo: "Como fazer",
      resumo: "Tarefas comuns, passo a passo.",
      blocos: [
        { h: "Trocar de obra" },
        { passos: ["Clique no nome da obra na barra inferior.", "Escolha OBR001 (Itupeva) ou OBR002 (Cabreúva) e clique em Ok. As abas abertas se fecham."] },
        { h: "Achar um pedido" },
        { passos: ["Suprimentos > Pedidos > Listar, e clique em Ok no filtro.", "Na linha de filtro da coluna Ordem, digite o número (ex.: 000024) e tecle Enter.", "Selecione a linha e use Detalhes para ver itens, revisões, fornecimento direto, faturas e medições."] },
        { h: "Aprovar um pedido" },
        { passos: ["Página inicial > Ir para aprovações, ou Suprimentos > Pedidos > Liberações > Aprovações Workflow (`PEDWF`).", "Confira as abas (Alocação/Saldo, Arquivos, Revisões…) e clique em Aprovar, ou devolva com Retornar p/ Cotação ou p/ Requisição."] },
        { h: "Ver ou mudar quem aprova em cada obra" },
        { passos: ["Principal > Coletor de Custo > Coletor de Custo (`CCO`).", "Selecione a obra na grade de baixo.", "Aba Aprovações > sub-aba Requisição, Cotação ou Pedido (esta tem uma grade de níveis por tipo de pedido).", "Para só consultar, feche sem clicar em Salvar. Antes de mudar, combine com o suporte e com a Libercon."] },
        { h: "Distrato de pedido com fornecimento direto (a confirmar)" },
        { passos: ["Em Detalhes > Fornecimento Direto, veja se há valor pago e não descontado. Se houver, o Lumina só aceita revisão manual (mensagem \"sub-fornecimento direto para ser descontado\").", "O desconto do fornecimento direto deve ser lançado em Projeto/CC > Sub Fornecimento Direto (`FRNDIR`), com a NF da distribuidora vinculada ao pedido.", "A revisão manual que reduz o pedido deve ser feita em Custos > Pedidos > Revisar/Reajustar P. Unit (`PEDREV`)."] },
        { nota: "Os passos do distrato ainda dependem da confirmação do suporte da Lumina." }
      ]
    },
    {
      id: "duvidas",
      aba: "Dúvidas resolvidas",
      titulo: "Dúvidas resolvidas",
      resumo: "Problemas que já apareceram nas obras Lyon e como foram resolvidos (ou o que falta confirmar). As mais recentes primeiro.",
      blocos: [
        { h: "A WBS muda de número quando sincronizo o projeto pelo Excel (03/12/2026)" },
        { p: "**Causa:** na tela Sincronização Ativ. Projeto (Custos > Projeto > Sincronizar > **Sync via Excel**), o Lumina não lê a hierarquia pelo código da coluna WBS. Ele lê pelo **recuo do Nome da Tarefa**. Se todas as linhas entram sem recuo, o Verificar trata tudo como nível 1, renumera a WBS em sequência (01, 02, 03…) e avisa: \"Algumas tarefas não têm tarefas pai\"." },
        { p: "**Solução:** cada linha precisa ter o recuo do seu nível: nível 1 sem recuo, nível 2 com 1, nível 3 com 2, nível 4 com 3." },
        {
          passos: [
            "Prepare a planilha com as 12 colunas na ordem da tela: WBS, Nome da Tarefa, Unidade, Código do Cliente, Cód Cliente Descrição, Qt Meta, Preço Meta, Total Meta, QT Executivo, Preço Executivo, Total Executivo, ProjectTask.",
            "No Excel, aplique o recuo no Nome da Tarefa conforme o nível (botão Aumentar Recuo). Guarde o código original da construtora também em Código do Cliente, porque a WBS do Lumina pode ser renumerada.",
            "Copie de A2 até a última linha (sem o cabeçalho) e cole com Ctrl+V na célula A2 da tela de sincronização.",
            "Se algum nível ficar errado, selecione as linhas (clique e Shift+clique) e use os botões **Direita** e **Esquerda** para ajustar o recuo. Funciona em várias linhas de uma vez.",
            "Clique em **Verificar**. Só sincronize quando não houver aviso de \"tarefas sem pai\" e o Total Meta bater com o orçamento.",
            "Para desistir sem gravar nada, feche a janela pelo x e responda **Sim** em \"Todas as mudanças serão perdidas\"."
          ]
        },
        { p: "**Ver o contrato total e o que já foi abatido:** coloque uma linha-mãe no topo, sem recuo (ex.: \"CONTRATO LIBERCON R8 - CABREÚVA (TOTAL)\"), e todos os capítulos com um recuo a mais embaixo dela. Assim o Lumina soma tudo numa linha só: o Total (meta) mostra o contrato e o Total Atual mostra o que já foi comprometido em pedidos; a diferença é o saldo. A mesma linha aparece nas visões Meta, Executiva e Atual (Custos > Projeto)." },
        { nota: "Cabreúva (R8 da Libercon): o orçamento completo, com BDI, soma R$ 465.444.246,86 (custo direto R$ 413.559.342,22 + despesas indiretas R$ 18.757.200,24 + taxa de administração R$ 30.262.157,97 + impostos R$ 2.865.546,43). Versão final (03/12/2026): só as linhas com valor (295 serviços, 456 linhas, de A2 até L457), tudo abaixo da linha 00 CONTRATO LYON CABREÚVA; BDI como capítulo 21 (8 itens) e taxa de administração (22) e impostos (23) como linhas próprias; linhas de totais da planilha ficam de fora porque o Lumina soma sozinho. Envie quantidades e preços com todas as casas decimais: arredondar para 2 casas pode mudar o total." },
        { p: "**Tela do projeto (aba com o nome da obra):** botões Salvar, Atualizar Custos, Exportar MSProject, **Sync via Excel** (abre a grade de sincronização), Sync Orçamento, e filtros Adicionados, Alterados, Excluídos, Meta, Executivo, Atual. Colunas: WBS, Nome, Un, Qtd, Preço Unit., Total, Duração, Início, Finalizar, Qtd Exec, PU Exec, Total Atual." },

        { h: "Apagar o projeto já sincronizado e começar a revisão R000 (03/12/2026)" },
        { p: "**Tela:** Custos > Projeto > Meta (`PRJGOA`). Mostra a árvore da WBS (01, 01.01, 01.01.01…) com Qtd, Preço Unit. e Total Meta. Barra: Atualizar, Relatórios, Editor de Relatórios, Plano de Ação, visões Meta/Executivo/Atual/Receita, Inserir Comp. (Massa), **Baseline**, Exibir Orçamento, Histórico/Questionamento, Tipo Item, (+)WBS Resumo, (+)WBS Atividade, Alterar, **(-) Remover**, Data Base, (+)Detalhes, (+)Códigos de cliente, Pronto para Composição, Pronto para Atual." },
        { p: "**A WBS do Lumina usa 2 dígitos por nível:** o item 01.001 da Libercon vira 01.01 no Lumina. Por isso o número \"muda\" ao sincronizar. O código original fica guardado em Código do Cliente (botão (+)Códigos de cliente)." },
        { p: "**Baseline:** o Lumina compara a meta com \"a última meta digitada\" ou com \"a primeira importação\". Ou seja, a primeira importação funciona como a revisão R000. Em Cabreúva, a primeira importação já foi feita (sem BDI e sem a linha de contrato total)." },
        { p: "**Limites de exclusão (testado em 03/12/2026):** na tela Meta, o (-) Remover só apaga uma linha sem filhos (\"O item selecionado tem um ou mais filhos, você precisa deletá-los antes!\"), então apagar um projeto inteiro é de baixo para cima, linha por linha. Na grade do Sync via Excel, o Apagar Linha também só apaga uma linha por vez, e a grade vem preenchida com o projeto atual (a coluna ProjectTask liga cada linha a uma tarefa já existente). Colar por cima de um projeto existente deixa as linhas antigas embaixo e o total fica errado." },
        { nota: "Pendente com o suporte: (-) Remover apaga a WBS selecionada, mas não se sabe se isso zera a \"primeira importação\". Para que a nova planilha vire a R000, o mais seguro é pedir ao suporte que limpe o projeto de Cabreúva antes de sincronizar de novo." },

        { h: "Distrato de pedido com fornecimento direto (02/12/2026)" },
        { p: "**Problema:** o Eduardo (Libercon) não consegue criar a requisição de distrato do pedido 000024-01 (Aços Urano, Itupeva). Aparece: \"O pedido atual tem sub-fornecimento direto para ser descontado, apenas revisões manuais para reduzir o pedido serão permitidas!\"" },
        { p: "**Causa encontrada:** em Detalhes > Fornecimento Direto, o pedido tem limite de R$ 90.260,17 pago à Aços Urano Distribuidora, com total descontado 0,00. Enquanto esse valor não for descontado, o Lumina bloqueia o distrato automático." },
        { p: "**Caminho provável (a confirmar com o suporte):** lançar o desconto em Projeto/CC > Sub Fornecimento Direto (`FRNDIR`) ou fazer a revisão manual em Custos > Pedidos > Revisar/Reajustar P. Unit (`PEDREV`). Pergunta enviada à Ana, do suporte da Lumina." },

        { h: "Aprovação do reenvio de pedidos só pela gerenciadora (02/12/2026)" },
        { p: "**Pergunta:** como fazer para que o reenvio de pedidos do centro de custo seja aprovado só pela gerenciadora, e não pela construtora." },
        { p: "**O que foi achado:** o fluxo de cada obra fica em Principal > Coletor de Custo (`CCO`) > aba Aprovações > sub-aba Pedido. Em Cabreúva, os 4 tipos de pedido já têm só um nível, com o Gerente de Custos da gerenciadora. A aba Geral 01 tem ainda \"Pular aprovação de pedidos em Regularização/Pedido\". Falta confirmar com o suporte qual destas regras vale para o reenvio (revisão) e se há outra configuração para Itupeva." },

        { h: "Instalar a nova versão para usuários novos da Libercon (02/12/2026)" },
        { p: "Os usuários já foram cadastrados. O Lumina é instalado por um link do tipo ClickOnce, que depois se atualiza sozinho (Principal > ClickOnce / Forçar Atualização). **Pendente:** o link oficial de instalação e o passo a passo foram pedidos à Ana, do suporte. O acesso de cada usuário à obra deve estar em Infraestrutura de Usuário > Usuário-Coletor de Custo (`USRCCO`)." }
      ]
    },
    {
      id: "codigos",
      aba: "Códigos",
      titulo: "Índice de códigos de tela",
      resumo: "Os códigos mais usados. Os demais estão nas tabelas de cada menu.",
      blocos: [
        {
          tabela: {
            cols: ["Código", "Tela", "Onde"],
            linhas: [
              ["`ACCAR`", "Baixa Contábil Contas a Receber", "Financeiro > Extrato"],
              ["`ADTCTR`", "Controle de Adiantamento", "Projeto/CC"],
              ["`CCO`", "Coletor de Custo (cadastro da obra e aprovações)", "Principal > Coletor de Custo"],
              ["`CCOCTR`", "Propostas / Contratos", "Suprimentos"],
              ["`COT`", "Cotar", "Suprimentos > Cotação"],
              ["`COTLST`", "Listar cotações", "Suprimentos > Cotação"],
              ["`COTREA`", "Reabrir Cotações Finalizadas", "Suprimentos > Cotação"],
              ["`CROSUP`", "Cronograma de Suprimentos (obra atual)", "Suprimentos"],
              ["`CSTQRY`", "Custom Queries", "Relatórios"],
              ["`CTRAPR`", "Aprovar Contratos", "Suprimentos > Contratos"],
              ["`FATADV`", "Adiantamento", "Projeto/CC"],
              ["`FATGUI`", "Guia de Envio de Documentos EC", "Projeto/CC"],
              ["`FATLST`", "Consulta de Faturas", "Projeto/CC"],
              ["`FATPO`", "Medição de Pedido", "Projeto/CC"],
              ["`FECTAB`", "Fechar todos os Formulários", "Principal"],
              ["`FRN`", "Fornecedor (criar)", "Principal / Suprimentos"],
              ["`FRNAVA`", "Avaliação de Fornecedores", "Qualidade"],
              ["`FRNDIR`", "Sub Fornecimento Direto", "Projeto/CC"],
              ["`FRNLST`", "Listar fornecedores", "Suprimentos > Fornecedores"],
              ["`MAT`", "Material / Cadastrar Insumo", "Principal / Suprimentos"],
              ["`PAGLST`", "Consulta de Pagamentos", "Projeto/CC"],
              ["`PARCCC`", "Consulta de Parcelas", "Projeto/CC"],
              ["`PEDALO`", "Alocação de pedido", "Custos > Pedidos"],
              ["`PEDLST`", "Listar pedidos", "Suprimentos > Pedidos"],
              ["`PEDPES`", "Pesquisar pedidos", "Suprimentos > Pedidos"],
              ["`PEDRAT`", "Rateio", "Custos > Pedidos"],
              ["`PEDRET`", "Voltar Pedidos Liberados", "Suprimentos > Pedidos"],
              ["`PEDREV`", "Revisar/Reajustar Preço Unitário", "Custos > Pedidos"],
              ["`PEDSEG`", "Análise de Seguro Garantia", "Suprimentos > Pedidos"],
              ["`PEDWF`", "Aprovações Workflow (aprovar pedidos)", "Suprimentos > Pedidos > Liberações"],
              ["`PENTAS`", "Minhas Tarefas Pendentes", "Principal > Plano de Ação"],
              ["`POCTR`", "Lista de Contratos", "Suprimentos > Contratos"],
              ["`POREV`", "Análise de Revisões", "Suprimentos > Pedidos"],
              ["`POVCT`", "Vencimentos", "Custos > Pedidos"],
              ["`PRJATU`", "Projeto: visão Atual", "Custos > Projeto"],
              ["`PRJEXE`", "Projeto: visão Executiva", "Custos > Projeto"],
              ["`PRJGOA`", "Projeto: visão Meta", "Custos > Projeto"],
              ["`PRJREC`", "Projeto: visão Receita", "Custos > Projeto"],
              ["`REQLIB`", "Liberar requisição (Gerente de Custos)", "Custos > Requisições"],
              ["`REQLST`", "Listar requisições", "Custos > Requisições"],
              ["`REQTRA`", "Transmitir requisição", "Custos > Requisições"],
              ["`RES`", "Resumo do projeto", "Custos > Projeto"],
              ["`RETCTR`", "Controle de Retenção", "Projeto/CC"],
              ["`RGOLIB`", "Liberar requisição (Gerente de Obra)", "Custos > Requisições"],
              ["`RQI`", "Montar requisição", "Custos > Requisições"],
              ["`SUMRES`", "Resumo de Resultados", "Projeto/CC"],
              ["`UPDATE`", "Forçar Atualização", "Principal"],
              ["`USR`", "Usuários", "Principal > Infraestrutura de Usuário"],
              ["`USRCCO`", "Usuário-Coletor de Custo", "Principal > Infraestrutura de Usuário"],
              ["`USRPFL`", "Usuário-Perfil", "Principal > Infraestrutura de Usuário"],
              ["`VIRDIR`", "Diretório Virtual", "Qualidade"]
            ]
          }
        }
      ]
    }
  ]
};

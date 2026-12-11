const departamentos = [
  { id: 'administracao', nome: 'Administração', sigla: 'ADM', cor: 'violet', orcamento: 22000000, empenhado: 20400000, liquidado: 19800000, pago: 19100000, receita: 4000000, livre: -1240000, fila: 79000, lancamentos: 2 },
  { id: 'financas', nome: 'Finanças', sigla: 'FIN', cor: 'sky', orcamento: 12000000, empenhado: 10920000, liquidado: 10100000, pago: 9960000, receita: 209740000, livre: -920000, fila: 51000, lancamentos: 4 },
  { id: 'educacao', nome: 'Educação', sigla: 'EDU', cor: 'sky', orcamento: 86500000, empenhado: 70930000, liquidado: 69700000, pago: 66800000, receita: 23000000, livre: -830000, fila: 44000, lancamentos: 7 },
  { id: 'saude', nome: 'Saúde', sigla: 'SAÚ', cor: 'mint', orcamento: 83800000, empenhado: 67878000, liquidado: 66500000, pago: 64400000, receita: 26500000, livre: -1960000, fila: 35000, lancamentos: 6 },
  { id: 'urbano', nome: 'Desenvolvimento Urbano', sigla: 'URB', cor: 'sand', orcamento: 100000000, empenhado: 68950000, liquidado: 63000000, pago: 61700000, receita: 16000000, livre: -630000, fila: 0, lancamentos: 0 },
  { id: 'social', nome: 'Assistência Social', sigla: 'SOC', cor: 'pink', orcamento: 50900000, empenhado: 24762000, liquidado: 24400000, pago: 22900000, receita: 8900000, livre: -70000, fila: 5000, lancamentos: 2 },
];

const dotacoes = [
  { id: '8086', nome: 'Implantação de obras de infraestrutura urbana', sec: 'urbano', meta: 'Convênio estadual · Pavimentação', orcamento: 9520000, empenhado: 0, liquidado: 0, pago: 0 },
  { id: '7777', nome: 'Implantação de redes de galerias pluviais', sec: 'urbano', meta: 'Convênio estadual · Drenagem', orcamento: 6100000, empenhado: 6100000, liquidado: 4900000, pago: 4800000 },
  { id: '6062', nome: 'Extensão da rede de iluminação pública', sec: 'urbano', meta: 'Royalties e compensações financeiras', orcamento: 200000, empenhado: 170000, liquidado: 140000, pago: 122000 },
  { id: '4102', nome: 'Manutenção da atenção básica', sec: 'saude', meta: 'Recursos vinculados à Saúde', orcamento: 6200000, empenhado: 4830000, liquidado: 4110000, pago: 3880000 },
  { id: '4010', nome: 'Ampliação de unidade básica de saúde', sec: 'saude', meta: 'Recursos livres da prefeitura', orcamento: 420000, empenhado: 240000, liquidado: 96000, pago: 0 },
  { id: '3501', nome: 'Transporte escolar da rede municipal', sec: 'educacao', meta: 'Recursos vinculados à Educação', orcamento: 1840000, empenhado: 1610000, liquidado: 1490000, pago: 1410000 },
  { id: '1020', nome: 'Serviços administrativos e manutenção', sec: 'administracao', meta: 'Recursos livres da prefeitura', orcamento: 1490000, empenhado: 1410000, liquidado: 1280000, pago: 1100000 },
  { id: '4200', nome: 'Ações de vigilância em saúde', sec: 'saude', meta: 'Recursos vinculados à Saúde', orcamento: 255000, empenhado: 0, liquidado: 0, pago: 0 },
  { id: '5611', nome: 'Proteção social básica', sec: 'social', meta: 'Recursos vinculados à Assistência Social', orcamento: 870000, empenhado: 460000, liquidado: 431000, pago: 400000 },
  { id: '6124', nome: 'Modernização da gestão tributária', sec: 'financas', meta: 'Recursos livres da prefeitura', orcamento: 280000, empenhado: 195000, liquidado: 170000, pago: 162000 },
  { id: '4135', nome: 'Serviços de média e alta complexidade', sec: 'saude', meta: 'Recursos vinculados à Saúde', orcamento: 280000, empenhado: 280000, liquidado: 280000, pago: 280000 },
  { id: '3540', nome: 'Aquisição de materiais para escolas', sec: 'educacao', meta: 'Recursos vinculados à Educação', orcamento: 180000, empenhado: 125000, liquidado: 84000, pago: 73000 },
  { id: '4110', nome: 'Equipamentos para unidades de saúde', sec: 'saude', ano: 2025, meta: 'Recursos vinculados à Saúde', orcamento: 205000, empenhado: 160000, liquidado: 126000, pago: 115000 },
];

const emendas = [
  { id: '01', nome: 'Ampliação de unidade básica de saúde', sec: 'saude', tipo: 'Individual', ano: 2026, acao: '4010', orcamento: 420000, empenhado: 240000, liquidado: 96000, pago: 0 },
  { id: '02', nome: 'Serviços de média e alta complexidade', sec: 'saude', tipo: 'Bancada', ano: 2026, acao: '4135', orcamento: 280000, empenhado: 280000, liquidado: 280000, pago: 280000 },
  { id: '03', nome: 'Aquisição de materiais para escolas', sec: 'educacao', tipo: 'Bancada', ano: 2026, acao: '3540', orcamento: 180000, empenhado: 125000, liquidado: 84000, pago: 73000 },
  { id: '04', nome: 'Ações de vigilância em saúde', sec: 'saude', tipo: 'Individual', ano: 2026, acao: '4200', orcamento: 255000, empenhado: 0, liquidado: 0, pago: 0 },
  { id: '05', nome: 'Equipamentos para unidades de saúde', sec: 'saude', tipo: 'Individual', ano: 2025, acao: '4110', orcamento: 205000, empenhado: 160000, liquidado: 126000, pago: 115000 },
];

const fornecedores = [
  { id: 'F-18', nome: 'Construtora Horizonte Ltda.', sec: 'urbano', meta: '4 pagamentos · Último em 09/12', valor: 442000 },
  { id: 'F-24', nome: 'Instituto Regional de Saúde', sec: 'saude', meta: '3 pagamentos · Último em 08/12', valor: 238000 },
  { id: 'F-39', nome: 'Transporte Escolar Vale Ltda.', sec: 'educacao', meta: '2 pagamentos · Último em 08/12', valor: 126000 },
  { id: 'F-52', nome: 'Soluções Administrativas Ltda.', sec: 'administracao', meta: '2 pagamentos · Último em 07/12', valor: 83000 },
  { id: 'F-64', nome: 'Rede de Apoio Comunitário', sec: 'social', meta: '1 pagamento · Último em 07/12', valor: 33000 },
  { id: 'F-70', nome: 'Serviços Tributários Integrados', sec: 'financas', meta: '1 pagamento · Último em 07/12', valor: 22000 },
];

const recortes = {
  nov: { nome: 'Até nov/2026', data: '30 nov 2026', fator: .94, caixa: .8 },
  dez: { nome: 'Até dez/2026', data: '09 dez 2026', fator: 1, caixa: 1 },
};

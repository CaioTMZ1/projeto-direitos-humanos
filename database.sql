-- ============================================
-- DIREITOS HUMANOS APP - Schema do Banco de Dados
-- ============================================

CREATE DATABASE IF NOT EXISTS direitos_humanos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE direitos_humanos;

-- Artigos da DUDH
CREATE TABLE IF NOT EXISTS artigos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero INT NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    texto TEXT NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    icone VARCHAR(50) DEFAULT 'shield',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notícias
CREATE TABLE IF NOT EXISTS noticias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    resumo TEXT NOT NULL,
    conteudo LONGTEXT NOT NULL,
    fonte VARCHAR(255),
    url_fonte VARCHAR(500),
    imagem_url VARCHAR(500),
    categoria VARCHAR(100) NOT NULL,
    destaque TINYINT(1) DEFAULT 0,
    publicado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Comentários
CREATE TABLE IF NOT EXISTS comentarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    pais VARCHAR(100),
    email VARCHAR(255),
    texto TEXT NOT NULL,
    artigo_id INT DEFAULT NULL,
    noticia_id INT DEFAULT NULL,
    aprovado TINYINT(1) DEFAULT 1,
    likes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artigo_id) REFERENCES artigos(id) ON DELETE SET NULL,
    FOREIGN KEY (noticia_id) REFERENCES noticias(id) ON DELETE SET NULL
);

-- Mapa de violações (dados por país)
CREATE TABLE IF NOT EXISTS mapa_dados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pais VARCHAR(100) NOT NULL,
    codigo_iso VARCHAR(3) NOT NULL,
    indice_liberdade DECIMAL(4,2) DEFAULT 0,
    indice_democracia DECIMAL(4,2) DEFAULT 0,
    categorias_violacao JSON,
    atualizacao DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Petições / Comprometimentos
CREATE TABLE IF NOT EXISTS peticoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    pais VARCHAR(100),
    mensagem TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- DADOS INICIAIS - 30 Artigos da DUDH
-- ============================================
INSERT INTO artigos (numero, titulo, texto, categoria, icone) VALUES
(1, 'Igualdade e Liberdade', 'Todos os seres humanos nascem livres e iguais em dignidade e em direitos. Dotados de razão e de consciência, devem agir uns para com os outros em espírito de fraternidade.', 'Dignidade', 'balance'),
(2, 'Não Discriminação', 'Todo ser humano tem capacidade para gozar os direitos e as liberdades estabelecidos nesta Declaração, sem distinção de qualquer espécie, seja de raça, cor, sexo, idioma, religião, opinião política ou de outra natureza, origem nacional ou social, riqueza, nascimento, ou qualquer outra condição.', 'Igualdade', 'people'),
(3, 'Direito à Vida', 'Todo indivíduo tem direito à vida, à liberdade e à segurança pessoal.', 'Vida', 'heart'),
(4, 'Abolição da Escravatura', 'Ninguém será mantido em escravidão ou servidão; a escravidão e o tráfico de escravos serão proibidos em todas as suas formas.', 'Liberdade', 'chain'),
(5, 'Proibição da Tortura', 'Ninguém será submetido à tortura, nem a tratamento ou castigo cruel, desumano ou degradante.', 'Integridade', 'shield'),
(6, 'Reconhecimento Jurídico', 'Todo ser humano tem o direito de ser, em todos os lugares, reconhecido como pessoa perante a lei.', 'Justiça', 'gavel'),
(7, 'Igualdade perante a Lei', 'Todos são iguais perante a lei e têm direito, sem qualquer distinção, a igual proteção da lei.', 'Justiça', 'balance'),
(8, 'Proteção Judicial', 'Todo ser humano tem direito a receber dos tribunais nacionais competentes remédio efetivo para os atos que violem os direitos fundamentais que lhe sejam reconhecidos pela constituição ou pela lei.', 'Justiça', 'court'),
(9, 'Proibição de Detenção Arbitrária', 'Ninguém será arbitrariamente preso, detido ou exilado.', 'Liberdade', 'lock'),
(10, 'Tribunal Imparcial', 'Todo ser humano tem direito, em plena igualdade, a uma justa e pública audiência por parte de um tribunal independente e imparcial.', 'Justiça', 'gavel'),
(12, 'Privacidade', 'Ninguém será sujeito a interferências na sua vida privada, na sua família, no seu lar ou na sua correspondência, nem a ataques à sua honra e reputação.', 'Privacidade', 'eye'),
(13, 'Liberdade de Movimento', 'Todo ser humano tem direito à liberdade de locomoção e residência dentro das fronteiras de cada Estado.', 'Liberdade', 'compass'),
(14, 'Direito ao Asilo', 'Todo ser humano, vítima de perseguição, tem o direito de procurar e de gozar asilo em outros países.', 'Proteção', 'home'),
(15, 'Direito à Nacionalidade', 'Todo ser humano tem direito a uma nacionalidade. A ninguém será arbitrariamente privado de sua nacionalidade nem do direito de mudar de nacionalidade.', 'Identidade', 'flag'),
(18, 'Liberdade de Pensamento', 'Todo ser humano tem direito à liberdade de pensamento, consciência e religião.', 'Liberdade', 'brain'),
(19, 'Liberdade de Opinião e Expressão', 'Todo ser humano tem direito à liberdade de opinião e expressão; este direito inclui a liberdade de ter opiniões sem interferência e de procurar, receber e transmitir informações e ideias por quaisquer meios e independentemente de fronteiras.', 'Liberdade', 'speech'),
(20, 'Liberdade de Reunião', 'Todo ser humano tem direito à liberdade de reunião e associação pacíficas.', 'Liberdade', 'group'),
(21, 'Participação Política', 'Todo ser humano tem o direito de participar do governo de seu país, diretamente ou por intermédio de representantes livremente escolhidos.', 'Democracia', 'vote'),
(22, 'Seguridade Social', 'Todo ser humano tem direito à seguridade social e à realização, pelo esforço nacional, pela cooperação internacional, dos direitos econômicos, sociais e culturais indispensáveis à sua dignidade.', 'Social', 'shield'),
(23, 'Direito ao Trabalho', 'Todo ser humano tem direito ao trabalho, à livre escolha de emprego, a condições justas e favoráveis de trabalho e à proteção contra o desemprego.', 'Trabalho', 'work'),
(24, 'Descanso e Lazer', 'Todo ser humano tem direito a repouso e lazer, inclusive à limitação razoável das horas de trabalho e a férias remuneradas periódicas.', 'Social', 'rest'),
(25, 'Padrão de Vida Adequado', 'Todo ser humano tem direito a um padrão de vida capaz de assegurar a si e a sua família saúde e bem estar, inclusive alimentação, vestuário, habitação, cuidados médicos.', 'Bem-Estar', 'house'),
(26, 'Direito à Educação', 'Todo ser humano tem direito à instrução. A instrução será gratuita, pelo menos nos graus elementares e fundamentais.', 'Educação', 'book'),
(27, 'Participação Cultural', 'Todo ser humano tem o direito de participar livremente da vida cultural da comunidade, de fruir das artes e de participar do progresso científico e de seus benefícios.', 'Cultura', 'music'),
(28, 'Ordem Social Justa', 'Todo ser humano tem direito a uma ordem social e internacional em que os direitos e liberdades estabelecidos na presente Declaração possam ser plenamente realizados.', 'Ordem', 'globe'),
(30, 'Proteção dos Direitos', 'Nenhuma disposição da presente Declaração pode ser interpretada como o reconhecimento a qualquer Estado, grupo ou pessoa, do direito de exercer qualquer atividade ou praticar qualquer ato destinado à destruição de quaisquer dos direitos e liberdades aqui estabelecidos.', 'Proteção', 'shield');

-- ============================================
-- NOTÍCIAS INICIAIS
-- ============================================
INSERT INTO noticias (titulo, resumo, conteudo, fonte, categoria, destaque) VALUES
('ONU lança relatório sobre liberdade de imprensa em 2024', 'Novo relatório da ONU aponta avanços e retrocessos na liberdade de imprensa ao redor do mundo, com destaque para países da América Latina.', 'O relatório anual das Nações Unidas sobre liberdade de imprensa revelou que mais de 50 jornalistas foram presos em 2024, enquanto 12 países avançaram em legislações protetivas. A América Latina continua sendo uma região de alto risco para profissionais da comunicação, especialmente em zonas de conflito e áreas dominadas por crime organizado. O documento destaca a importância de mecanismos internacionais de proteção e pede maior cooperação entre estados membros para garantir a segurança de comunicadores.', 'ONU', 'Liberdade de Expressão', 1),
('Tribunal Internacional condena país por violações de direitos trabalhistas', 'Corte Internacional de Justiça emite sentença histórica sobre exploração laboral, estabelecendo precedente para casos futuros.', 'Em uma decisão histórica, a Corte Internacional de Justiça condenou um estado-membro por permitir condições de trabalho análogas à escravidão em zonas econômicas especiais. A sentença determina indenizações às vítimas e exige reformas legislativas no prazo de 18 meses. Especialistas em direito internacional consideram a decisão um marco para a proteção dos direitos trabalhistas globalmente, especialmente em contextos de industrialização acelerada.', 'CIJ', 'Direitos Trabalhistas', 1),
('Campanha global por educação inclusiva atinge 100 países', 'Iniciativa da UNESCO para garantir educação de qualidade a crianças com deficiência expande alcance para todos os continentes.', 'A campanha "Educação Para Todos" da UNESCO ultrapassou a marca de 100 países participantes, comprometendo-se a implementar políticas de educação inclusiva até 2030. O programa prevê treinamento de 500 mil professores, adequação de infraestrutura escolar e desenvolvimento de materiais pedagógicos acessíveis. A iniciativa é parte dos Objetivos de Desenvolvimento Sustentável e conta com financiamento conjunto de governos e organizações da sociedade civil.', 'UNESCO', 'Educação', 0),
('Novos dados apontam redução da pobreza extrema em regiões em desenvolvimento', 'Banco Mundial divulga relatório mostrando queda histórica na pobreza extrema, mas alerta para desigualdades persistentes.', 'Segundo o mais recente relatório do Banco Mundial, o número de pessoas vivendo em extrema pobreza caiu 8% em relação ao ano anterior, atingindo o menor nível histórico. No entanto, o documento alerta que as desigualdades entre regiões e grupos populacionais continuam sendo um desafio central. Regiões da África Subsaariana e do Sul da Ásia ainda concentram a maior parcela da população em situação de vulnerabilidade econômica severa.', 'Banco Mundial', 'Direitos Econômicos', 0),
('Alto Comissariado denuncia condições em centros de detenção migratória', 'ACNUR publica relatório sobre condições desumanas em instalações de detenção de migrantes em múltiplos países.', 'O Alto Comissariado da ONU para Refugiados publicou um relatório contundente denunciando as condições de centros de detenção migratória em 15 países. O documento descreve superlotação, falta de acesso a cuidados médicos, ausência de representação jurídica e casos de violência. O ACNUR pede urgentemente a implementação de alternativas à detenção e o respeito às normas internacionais de proteção a migrantes e refugiados.', 'ACNUR', 'Direito ao Asilo', 1);

-- ============================================
-- COMENTÁRIOS INICIAIS
-- ============================================
INSERT INTO comentarios (nome, pais, texto, artigo_id) VALUES
('Amara Diallo', 'Senegal', 'Este artigo me toca profundamente. Na minha comunidade, ainda lutamos para que todas as crianças tenham acesso à educação básica. A DUDH é um guia essencial.', 26),
('Carlos Mendoza', 'México', 'É fundamental que os jovens conheçam seus direitos. A educação em direitos humanos deve começar nas escolas desde cedo.', 1),
('Priya Sharma', 'Índia', 'A igualdade de gênero ainda é um sonho em muitos lugares. Precisamos de ações concretas, não apenas declarações.', 2),
('Emma Johansson', 'Suécia', 'A liberdade de expressão é o pilar de todas as outras liberdades. Defender esse direito é defender a democracia.', 19),
('Mohammed Al-Rashid', 'Jordânia', 'O direito ao asilo salvou minha família. Nunca devemos fechar as portas para quem foge de perseguição.', 14),
('Ana Paula Costa', 'Brasil', 'O Brasil tem muito a avançar em termos de direitos humanos. Mas iniciativas como esta nos dão esperança.', 21);

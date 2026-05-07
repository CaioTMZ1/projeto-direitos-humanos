<?php
require_once __DIR__ . '/../includes/config.php';

$action = $_GET['action'] ?? 'list';

try {
    $db = getDB();

    if ($action === 'list') {
        $categoria = $_GET['categoria'] ?? '';
        $destaque  = $_GET['destaque']  ?? '';
        $limit     = min((int)($_GET['limit'] ?? 10), 50);
        $offset    = max((int)($_GET['offset'] ?? 0), 0);

        $sql    = "SELECT id, titulo, resumo, fonte, categoria, destaque, imagem_url, publicado_em FROM noticias WHERE 1=1";
        $params = [];

        if ($categoria) {
            $sql .= " AND categoria = :cat";
            $params[':cat'] = $categoria;
        }
        if ($destaque !== '') {
            $sql .= " AND destaque = :dest";
            $params[':dest'] = (int)$destaque;
        }
        $sql .= " ORDER BY publicado_em DESC LIMIT :limit OFFSET :offset";

        $stmt = $db->prepare($sql);
        foreach ($params as $k => $v) $stmt->bindValue($k, $v);
        $stmt->bindValue(':limit',  $limit,  PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();
        $noticias = $stmt->fetchAll();

        $stmtTotal = $db->prepare(str_replace(" ORDER BY publicado_em DESC LIMIT :limit OFFSET :offset", '', $sql));
        $stmtTotal->execute($params);
        $total = $stmtTotal->rowCount();

        jsonResponse(['success' => true, 'data' => $noticias, 'total' => $total]);
    }

    if ($action === 'get' && isset($_GET['id'])) {
        $stmt = $db->prepare("SELECT * FROM noticias WHERE id = :id");
        $stmt->execute([':id' => (int)$_GET['id']]);
        $noticia = $stmt->fetch();
        if (!$noticia) jsonResponse(['success' => false, 'message' => 'Notícia não encontrada'], 404);

        $stmt2 = $db->prepare("SELECT id, nome, pais, texto, likes, created_at FROM comentarios WHERE noticia_id = :id AND aprovado = 1 ORDER BY created_at DESC LIMIT 20");
        $stmt2->execute([':id' => $noticia['id']]);
        $noticia['comentarios'] = $stmt2->fetchAll();

        jsonResponse(['success' => true, 'data' => $noticia]);
    }

    if ($action === 'categorias') {
        $stmt = $db->query("SELECT DISTINCT categoria FROM noticias ORDER BY categoria");
        jsonResponse(['success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_COLUMN)]);
    }

    jsonResponse(['success' => false, 'message' => 'Ação desconhecida'], 400);

} catch (Throwable $e) {
    $msg = APP_ENV === 'development' ? $e->getMessage() : 'Erro interno do servidor';
    jsonResponse(['success' => false, 'message' => $msg], 500);
}

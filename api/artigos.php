<?php
require_once __DIR__ . '/../includes/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'list';

try {
    $db = getDB();

    if ($action === 'list') {
        $categoria = $_GET['categoria'] ?? '';
        $busca = $_GET['busca'] ?? '';
        $sql = "SELECT id, numero, titulo, texto, categoria, icone FROM artigos WHERE 1=1";
        $params = [];
        if ($categoria) {
            $sql .= " AND categoria = :cat";
            $params[':cat'] = $categoria;
        }
        if ($busca) {
            $sql .= " AND (titulo LIKE :busca OR texto LIKE :busca2)";
            $params[':busca']  = "%$busca%";
            $params[':busca2'] = "%$busca%";
        }
        $sql .= " ORDER BY numero ASC";
        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $artigos = $stmt->fetchAll();
        jsonResponse(['success' => true, 'data' => $artigos]);
    }

    if ($action === 'get' && isset($_GET['id'])) {
        $stmt = $db->prepare("SELECT * FROM artigos WHERE id = :id");
        $stmt->execute([':id' => (int)$_GET['id']]);
        $artigo = $stmt->fetch();
        if (!$artigo) jsonResponse(['success' => false, 'message' => 'Artigo não encontrado'], 404);

        // busca comentários do artigo
        $stmt2 = $db->prepare("SELECT id, nome, pais, texto, likes, created_at FROM comentarios WHERE artigo_id = :id AND aprovado = 1 ORDER BY created_at DESC LIMIT 20");
        $stmt2->execute([':id' => $artigo['id']]);
        $artigo['comentarios'] = $stmt2->fetchAll();

        jsonResponse(['success' => true, 'data' => $artigo]);
    }

    if ($action === 'categorias') {
        $stmt = $db->query("SELECT DISTINCT categoria FROM artigos ORDER BY categoria");
        $cats = $stmt->fetchAll(PDO::FETCH_COLUMN);
        jsonResponse(['success' => true, 'data' => $cats]);
    }

    jsonResponse(['success' => false, 'message' => 'Ação desconhecida'], 400);

} catch (Throwable $e) {
    $msg = APP_ENV === 'development' ? $e->getMessage() : 'Erro interno do servidor';
    jsonResponse(['success' => false, 'message' => $msg], 500);
}

<?php
require_once __DIR__ . '/../includes/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'list';

try {
    $db = getDB();

    // --- LISTAR ---
    if ($method === 'GET' && $action === 'list') {
        $artigo_id  = isset($_GET['artigo_id'])  ? (int)$_GET['artigo_id']  : null;
        $noticia_id = isset($_GET['noticia_id']) ? (int)$_GET['noticia_id'] : null;
        $limit  = min((int)($_GET['limit']  ?? 10), 50);
        $offset = max((int)($_GET['offset'] ?? 0),  0);

        $sql    = "SELECT id, nome, pais, texto, likes, created_at FROM comentarios WHERE aprovado = 1";
        $params = [];

        if ($artigo_id) {
            $sql .= " AND artigo_id = :artigo_id";
            $params[':artigo_id'] = $artigo_id;
        } elseif ($noticia_id) {
            $sql .= " AND noticia_id = :noticia_id";
            $params[':noticia_id'] = $noticia_id;
        }

        $sql .= " ORDER BY created_at DESC LIMIT :limit OFFSET :offset";
        $stmt = $db->prepare($sql);
        foreach ($params as $k => $v) $stmt->bindValue($k, $v, PDO::PARAM_INT);
        $stmt->bindValue(':limit',  $limit,  PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();
        jsonResponse(['success' => true, 'data' => $stmt->fetchAll()]);
    }

    // --- CRIAR ---
    if ($method === 'POST' && $action === 'criar') {
        $input = json_decode(file_get_contents('php://input'), true) ?? [];

        $errors = validateInput([
            'nome'  => ['required', 'max' => 150],
            'texto' => ['required', 'max' => 2000],
            'email' => ['email'],
        ], $input);

        if ($errors) jsonResponse(['success' => false, 'errors' => $errors], 422);

        $nome       = sanitize($input['nome']);
        $texto      = sanitize($input['texto']);
        $pais       = sanitize($input['pais'] ?? '');
        $email      = sanitize($input['email'] ?? '');
        $artigo_id  = isset($input['artigo_id'])  ? (int)$input['artigo_id']  : null;
        $noticia_id = isset($input['noticia_id']) ? (int)$input['noticia_id'] : null;

        $stmt = $db->prepare(
            "INSERT INTO comentarios (nome, pais, email, texto, artigo_id, noticia_id, aprovado) VALUES (:nome, :pais, :email, :texto, :artigo_id, :noticia_id, 1)"
        );
        $stmt->execute([
            ':nome'       => $nome,
            ':pais'       => $pais,
            ':email'      => $email,
            ':texto'      => $texto,
            ':artigo_id'  => $artigo_id,
            ':noticia_id' => $noticia_id,
        ]);
        $id = $db->lastInsertId();

        jsonResponse(['success' => true, 'message' => 'Comentário publicado!', 'id' => $id], 201);
    }

    // --- LIKE ---
    if ($method === 'POST' && $action === 'like') {
        $input = json_decode(file_get_contents('php://input'), true) ?? [];
        $id = (int)($input['id'] ?? 0);
        if (!$id) jsonResponse(['success' => false, 'message' => 'ID inválido'], 400);
        $db->prepare("UPDATE comentarios SET likes = likes + 1 WHERE id = :id")->execute([':id' => $id]);
        jsonResponse(['success' => true, 'message' => 'Like registrado']);
    }

    jsonResponse(['success' => false, 'message' => 'Ação desconhecida'], 400);

} catch (Throwable $e) {
    $msg = APP_ENV === 'development' ? $e->getMessage() : 'Erro interno do servidor';
    jsonResponse(['success' => false, 'message' => $msg], 500);
}
